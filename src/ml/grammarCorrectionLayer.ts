/**
 * Lightweight Rule-Based Grammar Correction Layer
 * Post-processes model output candidates to enforce natural English syntax,
 * subject-verb agreement, tense consistency, and phonological rules.
 */

import { WordPrediction } from '../types';

export class GrammarCorrectionLayer {
  /**
   * Applies rule-based corrections and re-ranking to candidate word predictions.
   */
  public postProcess(
    rawCandidates: WordPrediction[],
    contextTokens: string[],
    isSentenceStart: boolean
  ): WordPrediction[] {
    if (rawCandidates.length === 0) return rawCandidates;

    const lowerTokens = contextTokens.map((t) => t.toLowerCase());
    const lastWord = lowerTokens.length > 0 ? lowerTokens[lowerTokens.length - 1] : '';
    const secondLastWord = lowerTokens.length > 1 ? lowerTokens[lowerTokens.length - 2] : '';

    const processed = rawCandidates.map((candidate) => {
      let word = candidate.word;
      let scoreModifier = 1.0;
      let ruleApplied: string | undefined = undefined;

      const lowerCand = word.toLowerCase();

      // Rule 1: Always capitalize standalone pronoun "I"
      if (lowerCand === 'i') {
        word = 'I';
        scoreModifier *= 1.2;
        ruleApplied = 'Capitalize pronoun';
      }

      // Rule 2: Sentence start capitalization
      if (isSentenceStart && word.length > 0) {
        word = word.charAt(0).toUpperCase() + word.slice(1);
      }

      // Rule 3: Subject-Verb Agreement (Singular vs Plural)
      if (['he', 'she', 'it'].includes(lastWord)) {
        if (['is', 'was', 'has', 'does', 'goes', 'wants', 'thinks', 'looks', 'feels'].includes(lowerCand)) {
          scoreModifier *= 2.5;
          ruleApplied = '3rd person singular agreement';
        } else if (['are', 'were', 'have', 'do', 'am'].includes(lowerCand)) {
          scoreModifier *= 0.1; // heavily penalize plural/first-person with singular subject
          ruleApplied = 'Suppressed plural verb for singular subject';
        }
      }

      if (['i'].includes(lastWord)) {
        if (['am', 'was', 'have', 'had', 'will', 'would', 'do', 'think', 'feel', 'want', 'need', 'know'].includes(lowerCand)) {
          scoreModifier *= 2.2;
          ruleApplied = '1st person agreement';
        } else if (['is', 'are', 'were', 'has', 'does'].includes(lowerCand)) {
          scoreModifier *= 0.1;
          ruleApplied = 'Suppressed non-first-person verb';
        }
      }

      if (['they', 'we', 'you'].includes(lastWord)) {
        if (['are', 'were', 'have', 'had', 'will', 'would', 'do', 'can', 'should'].includes(lowerCand)) {
          scoreModifier *= 2.2;
          ruleApplied = 'Plural/second-person agreement';
        } else if (['is', 'was', 'am', 'has', 'does'].includes(lowerCand)) {
          scoreModifier *= 0.1;
          ruleApplied = 'Suppressed singular verb for plural subject';
        }
      }

      // Rule 4: Infinitive "to" requires base verb
      if (lastWord === 'to') {
        if (['be', 'go', 'see', 'meet', 'have', 'do', 'get', 'call', 'send', 'take', 'make', 'hear', 'help', 'know', 'try', 'eat', 'leave', 'check'].includes(lowerCand)) {
          scoreModifier *= 2.8;
          ruleApplied = 'Infinitive base verb match';
        } else if (lowerCand.endsWith('ing') || lowerCand.endsWith('ed') || ['is', 'are', 'was', 'the', 'a'].includes(lowerCand)) {
          scoreModifier *= 0.15; // "to going" / "to was" / "to the" (unless prepositional) penalized
          ruleApplied = 'Infinitive non-base suppression';
        }
      }

      // Rule 5: Modals ("will", "can", "should", "could", "would", "must", "might") require base bare infinitive
      if (['will', 'can', 'should', 'could', 'would', 'must', 'might'].includes(lastWord)) {
        if (['be', 'have', 'do', 'call', 'send', 'meet', 'see', 'go', 'let', 'get', 'take', 'help', 'check'].includes(lowerCand)) {
          scoreModifier *= 2.8;
          ruleApplied = 'Modal bare infinitive';
        } else if (['is', 'are', 'was', 'were', 'am', 'been', 'has'].includes(lowerCand) || lowerCand.endsWith('ing') || lowerCand.endsWith('ed')) {
          scoreModifier *= 0.05; // strictly invalid English syntax
          ruleApplied = 'Modal invalid conjugation suppression';
        }
      }

      // Rule 6: Auxiliaries ("am", "is", "are", "was", "were") favor gerunds (-ing) or adjectives
      if (['am', 'is', 'are', 'was', 'were'].includes(lastWord)) {
        if (lowerCand.endsWith('ing') || ['glad', 'happy', 'ready', 'sure', 'free', 'busy', 'able', 'great', 'fine', 'good', 'sorry'].includes(lowerCand)) {
          scoreModifier *= 2.6;
          ruleApplied = 'Continuous / predicate adjective';
        } else if (['the', 'a', 'an', 'to', 'in', 'at'].includes(lowerCand)) {
          scoreModifier *= 0.5;
        } else if (['eat', 'go', 'see', 'know', 'think', 'want'].includes(lowerCand)) {
          // "I am eat" -> ungrammatical base verb
          scoreModifier *= 0.1;
          ruleApplied = 'Base verb suppressed after auxiliary';
        }
      }

      // Rule 7: Indefinite article phonetics (A vs An)
      if (lastWord === 'a') {
        const isVowelStart = /^[aeiou]/i.test(lowerCand);
        if (isVowelStart) {
          scoreModifier *= 0.15; // "a apple" penalized
          ruleApplied = 'Phonetic mismatch (vowel after a)';
        } else {
          scoreModifier *= 1.2;
        }
      } else if (lastWord === 'an') {
        const isVowelStart = /^[aeiou]/i.test(lowerCand);
        if (isVowelStart) {
          scoreModifier *= 2.5;
          ruleApplied = 'Phonetic match (vowel after an)';
        } else {
          scoreModifier *= 0.1; // "an book" penalized
          ruleApplied = 'Phonetic mismatch (consonant after an)';
        }
      }

      // Rule 8: Plural Quantifier agreement ("few", "many", "several", "ten", "five")
      if (['few', 'many', 'several', 'ten', 'five', 'fifteen', 'twenty'].includes(lastWord) || ['a few', 'several'].includes(`${secondLastWord} ${lastWord}`)) {
        if (lowerCand.endsWith('s') || ['minutes', 'days', 'hours', 'people', 'questions', 'options', 'times'].includes(lowerCand)) {
          scoreModifier *= 2.5;
          ruleApplied = 'Plural noun agreement';
        } else if (['minute', 'day', 'hour', 'person'].includes(lowerCand)) {
          scoreModifier *= 0.2; // "a few minute" penalized
          ruleApplied = 'Singular noun suppressed after plural quantifier';
        }
      }

      // Rule 9: Natural collocation boosts
      if (`${secondLastWord} ${lastWord}` === 'thank you') {
        if (['for', 'so', 'very', 'again'].includes(lowerCand)) {
          scoreModifier *= 2.5;
          ruleApplied = 'Collocation boost';
        }
      }

      const newScore = candidate.probability * scoreModifier;

      return {
        ...candidate,
        word,
        rawProbability: candidate.probability,
        adjustedScore: newScore,
        ruleApplied: ruleApplied || candidate.grammarTip
      };
    });

    // Re-sort candidates based on rule-adjusted scores
    processed.sort((a, b) => b.adjustedScore - a.adjustedScore);

    // Normalize probabilities
    const sumAdjusted = processed.reduce((acc, c) => acc + c.adjustedScore, 0) || 1;

    return processed.map((c, index) => {
      const prob = Number((c.adjustedScore / sumAdjusted).toFixed(3));
      let confidence: 'high' | 'medium' | 'low' = 'low';
      if (prob >= 0.35) confidence = 'high';
      else if (prob >= 0.18) confidence = 'medium';

      return {
        word: c.word,
        probability: prob,
        rank: index + 1,
        confidence,
        partOfSpeech: c.partOfSpeech,
        grammarTip: c.ruleApplied || c.grammarTip
      };
    });
  }
}

export const grammarCorrectionLayer = new GrammarCorrectionLayer();
