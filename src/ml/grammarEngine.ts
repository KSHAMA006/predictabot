/**
 * Grammar & Syntactic Transition Engine
 * Analyzes parts of speech and enforces grammatical transition rules
 * to ensure next-word predictions are syntactically sound and natural.
 */

export type PartOfSpeech =
  | 'pronoun'
  | 'modal'
  | 'auxiliary'
  | 'base_verb'
  | 'gerund'
  | 'past_verb'
  | 'adjective'
  | 'noun'
  | 'determiner'
  | 'preposition'
  | 'adverb'
  | 'conjunction'
  | 'infinitive_to'
  | 'wh_question'
  | 'negation'
  | 'greeting';

export interface PosEntry {
  word: string;
  pos: PartOfSpeech[];
  priorityScore?: number;
}

export class GrammarEngine {
  private wordToPos: Map<string, PartOfSpeech[]> = new Map();

  // Allowed / favored transitions: context POS -> valid next POS list
  private static readonly POS_TRANSITIONS: Record<PartOfSpeech, PartOfSpeech[]> = {
    pronoun: ['auxiliary', 'modal', 'base_verb', 'past_verb', 'adverb', 'negation'],
    modal: ['base_verb', 'adverb', 'negation'],
    auxiliary: ['gerund', 'adjective', 'preposition', 'base_verb', 'determiner', 'adverb', 'negation', 'noun'],
    infinitive_to: ['base_verb', 'adverb'],
    base_verb: ['determiner', 'preposition', 'pronoun', 'noun', 'adverb', 'adjective', 'infinitive_to'],
    gerund: ['preposition', 'determiner', 'pronoun', 'noun', 'adverb', 'infinitive_to'],
    past_verb: ['preposition', 'determiner', 'pronoun', 'noun', 'adverb', 'infinitive_to'],
    adjective: ['noun', 'preposition', 'conjunction', 'infinitive_to'],
    noun: ['preposition', 'auxiliary', 'modal', 'base_verb', 'past_verb', 'conjunction', 'adverb'],
    determiner: ['noun', 'adjective', 'adverb'],
    preposition: ['determiner', 'pronoun', 'noun', 'gerund', 'adjective'],
    adverb: ['base_verb', 'gerund', 'past_verb', 'adjective', 'preposition'],
    conjunction: ['pronoun', 'determiner', 'noun', 'base_verb', 'auxiliary'],
    wh_question: ['auxiliary', 'modal', 'pronoun', 'noun'],
    negation: ['base_verb', 'adjective', 'determiner', 'adverb'],
    greeting: ['pronoun', 'wh_question', 'noun', 'determiner']
  };

  constructor() {
    this.initLexicon();
  }

  private initLexicon() {
    const lexicon: PosEntry[] = [
      // Pronouns
      { word: 'i', pos: ['pronoun'] },
      { word: 'you', pos: ['pronoun'] },
      { word: 'we', pos: ['pronoun'] },
      { word: 'they', pos: ['pronoun'] },
      { word: 'he', pos: ['pronoun'] },
      { word: 'she', pos: ['pronoun'] },
      { word: 'it', pos: ['pronoun'] },
      { word: 'me', pos: ['pronoun'] },
      { word: 'us', pos: ['pronoun'] },
      { word: 'them', pos: ['pronoun'] },
      { word: 'him', pos: ['pronoun'] },
      { word: 'her', pos: ['pronoun'] },
      { word: 'this', pos: ['pronoun', 'determiner'] },
      { word: 'that', pos: ['pronoun', 'determiner', 'conjunction'] },
      { word: 'these', pos: ['pronoun', 'determiner'] },
      { word: 'those', pos: ['pronoun', 'determiner'] },

      // Modals
      { word: 'will', pos: ['modal'] },
      { word: 'would', pos: ['modal'] },
      { word: 'can', pos: ['modal'] },
      { word: 'could', pos: ['modal'] },
      { word: 'should', pos: ['modal'] },
      { word: 'might', pos: ['modal'] },
      { word: 'must', pos: ['modal'] },
      { word: 'may', pos: ['modal'] },
      { word: 'shall', pos: ['modal'] },

      // Auxiliaries
      { word: 'am', pos: ['auxiliary'] },
      { word: 'is', pos: ['auxiliary'] },
      { word: 'are', pos: ['auxiliary'] },
      { word: 'was', pos: ['auxiliary'] },
      { word: 'were', pos: ['auxiliary'] },
      { word: 'be', pos: ['auxiliary', 'base_verb'] },
      { word: 'been', pos: ['auxiliary'] },
      { word: 'being', pos: ['auxiliary'] },
      { word: 'have', pos: ['auxiliary', 'base_verb'] },
      { word: 'has', pos: ['auxiliary', 'base_verb'] },
      { word: 'had', pos: ['auxiliary', 'past_verb'] },
      { word: 'do', pos: ['auxiliary', 'base_verb'] },
      { word: 'does', pos: ['auxiliary'] },
      { word: 'did', pos: ['auxiliary', 'past_verb'] },

      // Negation
      { word: 'not', pos: ['negation'] },
      { word: "don't", pos: ['negation'] },
      { word: "didn't", pos: ['negation'] },
      { word: "won't", pos: ['negation'] },
      { word: "can't", pos: ['negation'] },
      { word: "couldn't", pos: ['negation'] },
      { word: "wouldn't", pos: ['negation'] },
      { word: "isn't", pos: ['negation'] },
      { word: "aren't", pos: ['negation'] },
      { word: 'never', pos: ['negation', 'adverb'] },

      // WH-Questions
      { word: 'what', pos: ['wh_question'] },
      { word: 'how', pos: ['wh_question'] },
      { word: 'where', pos: ['wh_question'] },
      { word: 'when', pos: ['wh_question'] },
      { word: 'why', pos: ['wh_question'] },
      { word: 'who', pos: ['wh_question'] },
      { word: 'which', pos: ['wh_question'] },

      // Infinitive 'to'
      { word: 'to', pos: ['infinitive_to', 'preposition'] },

      // Determiners
      { word: 'the', pos: ['determiner'] },
      { word: 'a', pos: ['determiner'] },
      { word: 'an', pos: ['determiner'] },
      { word: 'my', pos: ['determiner'] },
      { word: 'your', pos: ['determiner'] },
      { word: 'our', pos: ['determiner'] },
      { word: 'their', pos: ['determiner'] },
      { word: 'his', pos: ['determiner'] },
      { word: 'its', pos: ['determiner'] },
      { word: 'some', pos: ['determiner'] },
      { word: 'any', pos: ['determiner'] },
      { word: 'all', pos: ['determiner'] },
      { word: 'each', pos: ['determiner'] },
      { word: 'every', pos: ['determiner'] },

      // Prepositions
      { word: 'in', pos: ['preposition'] },
      { word: 'at', pos: ['preposition'] },
      { word: 'on', pos: ['preposition'] },
      { word: 'for', pos: ['preposition'] },
      { word: 'with', pos: ['preposition'] },
      { word: 'about', pos: ['preposition'] },
      { word: 'from', pos: ['preposition'] },
      { word: 'by', pos: ['preposition'] },
      { word: 'into', pos: ['preposition'] },
      { word: 'through', pos: ['preposition'] },
      { word: 'over', pos: ['preposition'] },
      { word: 'after', pos: ['preposition', 'conjunction'] },
      { word: 'before', pos: ['preposition', 'conjunction'] },

      // Conjunctions
      { word: 'and', pos: ['conjunction'] },
      { word: 'but', pos: ['conjunction'] },
      { word: 'or', pos: ['conjunction'] },
      { word: 'so', pos: ['conjunction', 'adverb'] },
      { word: 'because', pos: ['conjunction'] },
      { word: 'if', pos: ['conjunction'] },
      { word: 'while', pos: ['conjunction'] },

      // Common Base Verbs
      { word: 'go', pos: ['base_verb'] },
      { word: 'see', pos: ['base_verb'] },
      { word: 'know', pos: ['base_verb'] },
      { word: 'think', pos: ['base_verb'] },
      { word: 'take', pos: ['base_verb'] },
      { word: 'come', pos: ['base_verb'] },
      { word: 'give', pos: ['base_verb'] },
      { word: 'make', pos: ['base_verb'] },
      { word: 'look', pos: ['base_verb'] },
      { word: 'help', pos: ['base_verb', 'noun'] },
      { word: 'get', pos: ['base_verb'] },
      { word: 'meet', pos: ['base_verb'] },
      { word: 'call', pos: ['base_verb', 'noun'] },
      { word: 'send', pos: ['base_verb'] },
      { word: 'find', pos: ['base_verb'] },
      { word: 'tell', pos: ['base_verb'] },
      { word: 'ask', pos: ['base_verb'] },
      { word: 'work', pos: ['base_verb', 'noun'] },
      { word: 'feel', pos: ['base_verb'] },
      { word: 'try', pos: ['base_verb'] },
      { word: 'leave', pos: ['base_verb'] },
      { word: 'talk', pos: ['base_verb', 'noun'] },
      { word: 'start', pos: ['base_verb', 'noun'] },
      { word: 'keep', pos: ['base_verb'] },
      { word: 'let', pos: ['base_verb'] },
      { word: 'love', pos: ['base_verb', 'noun'] },
      { word: 'like', pos: ['base_verb', 'preposition'] },
      { word: 'need', pos: ['base_verb', 'noun'] },
      { word: 'want', pos: ['base_verb'] },
      { word: 'hope', pos: ['base_verb', 'noun'] },
      { word: 'wish', pos: ['base_verb', 'noun'] },
      { word: 'hear', pos: ['base_verb'] },
      { word: 'reach', pos: ['base_verb'] },
      { word: 'check', pos: ['base_verb', 'noun'] },
      { word: 'confirm', pos: ['base_verb'] },
      { word: 'agree', pos: ['base_verb'] },
      { word: 'appreciate', pos: ['base_verb'] },
      { word: 'enjoy', pos: ['base_verb'] },

      // Common Gerunds (-ing)
      { word: 'going', pos: ['gerund'] },
      { word: 'doing', pos: ['gerund'] },
      { word: 'looking', pos: ['gerund'] },
      { word: 'working', pos: ['gerund'] },
      { word: 'trying', pos: ['gerund'] },
      { word: 'feeling', pos: ['gerund'] },
      { word: 'hoping', pos: ['gerund'] },
      { word: 'coming', pos: ['gerund'] },
      { word: 'taking', pos: ['gerund'] },
      { word: 'making', pos: ['gerund'] },
      { word: 'getting', pos: ['gerund'] },
      { word: 'meeting', pos: ['gerund', 'noun'] },
      { word: 'calling', pos: ['gerund'] },
      { word: 'sending', pos: ['gerund'] },
      { word: 'helping', pos: ['gerund'] },
      { word: 'wondering', pos: ['gerund'] },
      { word: 'thinking', pos: ['gerund'] },
      { word: 'collaborating', pos: ['gerund'] },
      { word: 'reaching', pos: ['gerund'] },

      // Common Past Verbs (-ed / irregular)
      { word: 'went', pos: ['past_verb'] },
      { word: 'saw', pos: ['past_verb'] },
      { word: 'came', pos: ['past_verb'] },
      { word: 'thought', pos: ['past_verb'] },
      { word: 'wanted', pos: ['past_verb'] },
      { word: 'needed', pos: ['past_verb'] },
      { word: 'started', pos: ['past_verb'] },
      { word: 'called', pos: ['past_verb'] },
      { word: 'worked', pos: ['past_verb'] },
      { word: 'finished', pos: ['past_verb'] },
      { word: 'received', pos: ['past_verb'] },
      { word: 'confirmed', pos: ['past_verb'] },
      { word: 'checked', pos: ['past_verb'] },

      // Adjectives
      { word: 'good', pos: ['adjective'] },
      { word: 'great', pos: ['adjective'] },
      { word: 'ready', pos: ['adjective'] },
      { word: 'happy', pos: ['adjective'] },
      { word: 'glad', pos: ['adjective'] },
      { word: 'sure', pos: ['adjective'] },
      { word: 'free', pos: ['adjective'] },
      { word: 'busy', pos: ['adjective'] },
      { word: 'excited', pos: ['adjective'] },
      { word: 'sorry', pos: ['adjective'] },
      { word: 'able', pos: ['adjective'] },
      { word: 'new', pos: ['adjective'] },
      { word: 'first', pos: ['adjective', 'adverb'] },
      { word: 'best', pos: ['adjective'] },
      { word: 'wonderful', pos: ['adjective'] },
      { word: 'fantastic', pos: ['adjective'] },
      { word: 'possible', pos: ['adjective'] },
      { word: 'helpful', pos: ['adjective'] },
      { word: 'fine', pos: ['adjective'] },
      { word: 'nice', pos: ['adjective'] },

      // Adverbs
      { word: 'really', pos: ['adverb'] },
      { word: 'very', pos: ['adverb'] },
      { word: 'always', pos: ['adverb'] },
      { word: 'soon', pos: ['adverb'] },
      { word: 'well', pos: ['adverb', 'adjective'] },
      { word: 'now', pos: ['adverb'] },
      { word: 'today', pos: ['adverb', 'noun'] },
      { word: 'tomorrow', pos: ['adverb', 'noun'] },
      { word: 'tonight', pos: ['adverb', 'noun'] },
      { word: 'later', pos: ['adverb'] },
      { word: 'there', pos: ['adverb'] },
      { word: 'here', pos: ['adverb'] },
      { word: 'already', pos: ['adverb'] },
      { word: 'just', pos: ['adverb'] },
      { word: 'definitely', pos: ['adverb'] },
      { word: 'actually', pos: ['adverb'] },
      { word: 'currently', pos: ['adverb'] },
      { word: 'together', pos: ['adverb'] },

      // Greetings
      { word: 'hey', pos: ['greeting'] },
      { word: 'hello', pos: ['greeting'] },
      { word: 'hi', pos: ['greeting'] },
      { word: 'thanks', pos: ['greeting', 'noun'] },
      { word: 'thank', pos: ['greeting', 'base_verb'] },
      { word: 'please', pos: ['greeting', 'base_verb', 'adverb'] },

      // Common Nouns
      { word: 'time', pos: ['noun'] },
      { word: 'day', pos: ['noun'] },
      { word: 'week', pos: ['noun'] },
      { word: 'weekend', pos: ['noun'] },
      { word: 'morning', pos: ['noun'] },
      { word: 'afternoon', pos: ['noun'] },
      { word: 'evening', pos: ['noun'] },
      { word: 'night', pos: ['noun'] },
      { word: 'meeting', pos: ['noun'] },
      { word: 'update', pos: ['noun', 'base_verb'] },
      { word: 'message', pos: ['noun'] },
      { word: 'email', pos: ['noun'] },
      { word: 'call', pos: ['noun', 'base_verb'] },
      { word: 'plan', pos: ['noun', 'base_verb'] },
      { word: 'idea', pos: ['noun'] },
      { word: 'place', pos: ['noun'] },
      { word: 'restaurant', pos: ['noun'] },
      { word: 'lunch', pos: ['noun'] },
      { word: 'dinner', pos: ['noun'] },
      { word: 'coffee', pos: ['noun'] },
      { word: 'team', pos: ['noun'] },
      { word: 'project', pos: ['noun'] },
      { word: 'schedule', pos: ['noun', 'base_verb'] },
      { word: 'work', pos: ['noun', 'base_verb'] },
      { word: 'friend', pos: ['noun'] },
      { word: 'news', pos: ['noun'] },
      { word: 'question', pos: ['noun'] },
      { word: 'questions', pos: ['noun'] },
      { word: 'feedback', pos: ['noun'] },
      { word: 'help', pos: ['noun', 'base_verb'] },
      { word: 'assistance', pos: ['noun'] },
      { word: 'support', pos: ['noun', 'base_verb'] },
      { word: 'details', pos: ['noun'] },
      { word: 'information', pos: ['noun'] }
    ];

    for (const entry of lexicon) {
      this.wordToPos.set(entry.word.toLowerCase(), entry.pos);
    }
  }

  public getPos(word: string): PartOfSpeech[] {
    const clean = word.toLowerCase().trim();
    if (this.wordToPos.has(clean)) {
      return this.wordToPos.get(clean)!;
    }

    // Heuristics for unseen words
    if (clean.endsWith('ing')) return ['gerund'];
    if (clean.endsWith('ed')) return ['past_verb'];
    if (clean.endsWith('ly')) return ['adverb'];
    if (clean.endsWith('tion') || clean.endsWith('ment') || clean.endsWith('ness') || clean.endsWith('ity')) {
      return ['noun'];
    }
    if (clean.endsWith('able') || clean.endsWith('ful') || clean.endsWith('ous') || clean.endsWith('ive')) {
      return ['adjective'];
    }

    return ['noun']; // fallback
  }

  /**
   * Evaluates grammatical compatibility score between context and candidate next word.
   * Multiplier from 0.2 (ungrammatical) to 2.5 (highly natural syntactic continuation).
   */
  public getGrammarScore(contextTokens: string[], candidateWord: string): number {
    if (contextTokens.length === 0) {
      // Natural sentence openers
      const openers = new Set(['i', 'how', 'thank', 'thanks', 'what', 'can', 'could', 'would', 'let', 'please', 'we', 'are', 'is', 'do', 'have', 'good', 'hope', 'see']);
      if (openers.has(candidateWord.toLowerCase())) {
        return 2.4;
      }
      return 1.0;
    }

    const lastToken = contextTokens[contextTokens.length - 1].toLowerCase();
    const candidateClean = candidateWord.toLowerCase();

    // Specific strong idiomatic collocations
    const bigramContext = contextTokens.slice(-2).map((t) => t.toLowerCase()).join(' ');

    // 1. High-frequency idiomatic multi-word phrases
    if (bigramContext === 'i am' || bigramContext === "i'm") {
      if (['going', 'doing', 'glad', 'happy', 'ready', 'sure', 'looking', 'trying', 'excited', 'on', 'in', 'at'].includes(candidateClean)) {
        return 3.0;
      }
      if (['the', 'a', 'to', 'will', 'did'].includes(candidateClean)) return 0.2;
    }

    if (bigramContext === 'going to' || bigramContext === 'want to' || bigramContext === 'need to' || bigramContext === 'like to' || bigramContext === 'have to') {
      if (['be', 'go', 'see', 'meet', 'have', 'do', 'get', 'call', 'send', 'take', 'make', 'hear', 'help', 'know', 'try', 'eat', 'leave'].includes(candidateClean)) {
        return 3.2;
      }
      if (['the', 'to', 'in', 'at', 'is', 'am', 'was'].includes(candidateClean)) return 0.2;
    }

    if (bigramContext === 'thank you' || bigramContext === 'thanks') {
      if (['for', 'so', 'very', 'again', 'and'].includes(candidateClean)) return 3.2;
    }

    if (bigramContext === 'thank you for' || bigramContext === 'thanks for') {
      if (['your', 'the', 'all', 'reaching', 'helping', 'letting', 'sending', 'sharing', 'coming', 'taking'].includes(candidateClean)) {
        return 3.2;
      }
    }

    if (bigramContext === 'how are') {
      if (['you', 'things', 'your'].includes(candidateClean)) return 3.5;
    }

    if (bigramContext === 'how are you') {
      if (['doing', 'feeling', 'today', 'holding'].includes(candidateClean)) return 3.5;
    }

    if (bigramContext === 'let me') {
      if (['know', 'check', 'see', 'call', 'help', 'take', 'tell'].includes(candidateClean)) return 3.5;
    }

    if (bigramContext === 'let us' || bigramContext === "let's") {
      if (['catch', 'meet', 'know', 'make', 'celebrate', 'schedule', 'talk', 'go', 'align'].includes(candidateClean)) return 3.2;
    }

    if (bigramContext === 'looking forward') {
      if (['to'].includes(candidateClean)) return 4.0;
    }

    if (bigramContext === 'forward to') {
      if (['seeing', 'hearing', 'meeting', 'our', 'the', 'working', 'collaborating'].includes(candidateClean)) return 3.5;
    }

    if (bigramContext === 'what time') {
      if (['are', 'is', 'does', 'will', 'should', 'can'].includes(candidateClean)) return 3.2;
    }

    if (bigramContext === 'sounds like' || bigramContext === 'that sounds') {
      if (['a', 'great', 'good', 'wonderful', 'fun', 'like'].includes(candidateClean)) return 3.2;
    }

    if (bigramContext === 'will be') {
      if (['there', 'able', 'happy', 'ready', 'great', 'in', 'at'].includes(candidateClean)) return 3.2;
    }

    if (bigramContext === 'can we' || bigramContext === 'could we') {
      if (['meet', 'catch', 'talk', 'reschedule', 'have', 'discuss'].includes(candidateClean)) return 3.2;
    }

    // 2. Syntactic POS transition rules
    const prevPosList = this.getPos(lastToken);
    const candidatePosList = this.getPos(candidateClean);

    let maxMatchScore = 0.6; // default neutral-slight-penalty for unknown transitions

    for (const pPos of prevPosList) {
      const allowedNextPos = GrammarEngine.POS_TRANSITIONS[pPos] || [];
      for (const cPos of candidatePosList) {
        if (allowedNextPos.includes(cPos)) {
          maxMatchScore = Math.max(maxMatchScore, 1.8);
        }
      }
    }

    // Direct penalization for obvious grammar violations
    if (['am', 'is', 'are', 'was', 'were'].includes(lastToken) && ['the', 'a', 'an'].includes(candidateClean)) {
      maxMatchScore = 0.5; // "I am the" is much rarer than "I am going"
    }

    if (['to'].includes(lastToken) && ['going', 'doing', 'working', 'looked'].includes(candidateClean)) {
      maxMatchScore = 0.3; // "to going" is ungrammatical (infinitive requires base verb)
    }

    if (['i', 'we', 'they', 'you'].includes(lastToken) && ['the', 'a', 'in', 'at', 'on'].includes(candidateClean)) {
      maxMatchScore = 0.3; // "I the" is ungrammatical
    }

    if (['will', 'can', 'should', 'could', 'would'].includes(lastToken) && ['is', 'are', 'am', 'was', 'were'].includes(candidateClean)) {
      maxMatchScore = 0.1; // "will is" is strictly ungrammatical
    }

    return maxMatchScore;
  }
}

export const grammarEngine = new GrammarEngine();
