/**
 * Tokenizer & Vocabulary Manager for LSTM Next-Word Prediction
 */

export class Tokenizer {
  public word2idx: Map<string, number> = new Map();
  public idx2word: Map<number, string> = new Map();
  public wordFrequencies: Map<string, number> = new Map();
  public biGrams: Map<string, Map<string, number>> = new Map();
  public triGrams: Map<string, Map<string, number>> = new Map();

  public readonly PAD_TOKEN = '<PAD>';
  public readonly UNK_TOKEN = '<UNK>';
  public readonly START_TOKEN = '<START>';

  constructor() {
    this.reset();
  }

  public reset() {
    this.word2idx.clear();
    this.idx2word.clear();
    this.wordFrequencies.clear();
    this.biGrams.clear();
    this.triGrams.clear();

    // Reserved indices
    this.addWord(this.PAD_TOKEN);
    this.addWord(this.UNK_TOKEN);
    this.addWord(this.START_TOKEN);
  }

  public get vocabSize(): number {
    return this.word2idx.size;
  }

  private addWord(word: string): number {
    if (this.word2idx.has(word)) {
      return this.word2idx.get(word)!;
    }
    const idx = this.word2idx.size;
    this.word2idx.set(word, idx);
    this.idx2word.set(idx, word);
    return idx;
  }

  public cleanText(text: string): string[] {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9\s']/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .split(' ')
      .filter((w) => w.length > 0);
  }

  public fitOnTexts(lines: string[]) {
    this.reset();

    for (const rawLine of lines) {
      const tokens = this.cleanText(rawLine);
      if (tokens.length === 0) continue;

      for (let i = 0; i < tokens.length; i++) {
        const word = tokens[i];
        this.addWord(word);
        this.wordFrequencies.set(word, (this.wordFrequencies.get(word) || 0) + 1);

        // Bi-gram tracking
        if (i > 0) {
          const prev = tokens[i - 1];
          if (!this.biGrams.has(prev)) {
            this.biGrams.set(prev, new Map());
          }
          const nextMap = this.biGrams.get(prev)!;
          nextMap.set(word, (nextMap.get(word) || 0) + 1);
        }

        // Tri-gram tracking
        if (i > 1) {
          const context = `${tokens[i - 2]} ${tokens[i - 1]}`;
          if (!this.triGrams.has(context)) {
            this.triGrams.set(context, new Map());
          }
          const nextMap = this.triGrams.get(context)!;
          nextMap.set(word, (nextMap.get(word) || 0) + 1);
        }
      }
    }
  }

  public textToSequence(text: string): number[] {
    const tokens = this.cleanText(text);
    return tokens.map((word) => this.word2idx.get(word) ?? this.word2idx.get(this.UNK_TOKEN)!);
  }

  public padSequence(seq: number[], maxLen: number): number[] {
    const padIdx = this.word2idx.get(this.PAD_TOKEN)!;
    if (seq.length >= maxLen) {
      return seq.slice(seq.length - maxLen);
    }
    const padding = new Array(maxLen - seq.length).fill(padIdx);
    return [...padding, ...seq];
  }

  /**
   * Generates training samples (X sequence -> Y next token index)
   */
  public generateTrainingData(lines: string[], seqLen: number = 3): { xs: number[][]; ys: number[] } {
    const xs: number[][] = [];
    const ys: number[] = [];

    for (const line of lines) {
      const tokens = this.cleanText(line);
      if (tokens.length < 2) continue;

      const indices = tokens.map((w) => this.word2idx.get(w)!);

      for (let i = 1; i < indices.length; i++) {
        const inputTokens = indices.slice(Math.max(0, i - seqLen), i);
        const padded = this.padSequence(inputTokens, seqLen);
        const target = indices[i];
        xs.push(padded);
        ys.push(target);
      }
    }

    return { xs, ys };
  }

  /**
   * High-accuracy statistical n-gram predictions for fast zero-latency blending
   */
  public getNGramPredictions(text: string, topN: number = 5): { word: string; count: number }[] {
    const tokens = this.cleanText(text);
    if (tokens.length === 0) {
      // Return top unigrams
      const sortedUnigrams = Array.from(this.wordFrequencies.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, topN)
        .map(([word, count]) => ({ word, count }));
      return sortedUnigrams;
    }

    // Try Tri-gram first
    if (tokens.length >= 2) {
      const lastTwo = `${tokens[tokens.length - 2]} ${tokens[tokens.length - 1]}`;
      const triMatches = this.triGrams.get(lastTwo);
      if (triMatches && triMatches.size > 0) {
        return Array.from(triMatches.entries())
          .sort((a, b) => b[1] - a[1])
          .slice(0, topN)
          .map(([word, count]) => ({ word, count }));
      }
    }

    // Try Bi-gram
    const lastWord = tokens[tokens.length - 1];
    const biMatches = this.biGrams.get(lastWord);
    if (biMatches && biMatches.size > 0) {
      return Array.from(biMatches.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, topN)
        .map(([word, count]) => ({ word, count }));
    }

    // Fallback to most frequent words
    return Array.from(this.wordFrequencies.entries())
      .filter(([w]) => w !== lastWord)
      .sort((a, b) => b[1] - a[1])
      .slice(0, topN)
      .map(([word, count]) => ({ word, count }));
  }
}
