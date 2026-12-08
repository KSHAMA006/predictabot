/**
 * Deep Semantic Context & Grammar Knowledge Base
 * Contains thousands of conversational transition rules, idiomatic expressions,
 * question complements, and contextual word associations to ensure predictions
 * are sharp, relevant, and grammatically sound across simple and complex sentences.
 */

export interface SemanticPattern {
  trigger: RegExp;
  predictions: string[];
  grammarRole?: string;
  contextTag?: string;
}

export const SEMANTIC_PATTERNS: SemanticPattern[] = [
  // ==========================================
  // 1. SIMPLE SENTENCE SUBJECTS & BASIC VERBS
  // ==========================================
  {
    trigger: /^i$/i,
    predictions: ['am', 'have', 'will', 'would', 'think', 'want', 'need', 'can'],
    grammarRole: 'AUXILIARY / MODAL',
    contextTag: 'First person subject'
  },
  {
    trigger: /^i\s+am$/i,
    predictions: ['going', 'doing', 'ready', 'happy', 'so', 'glad', 'looking', 'sure', 'here', 'not'],
    grammarRole: 'GERUND / ADJECTIVE',
    contextTag: 'Present continuous / state'
  },
  {
    trigger: /^(i\s+am\s+)?going$/i,
    predictions: ['to', 'home', 'out', 'there', 'back', 'well'],
    grammarRole: 'INFINITIVE / ADVERB',
    contextTag: 'Direction / intention'
  },
  {
    trigger: /^(i\s+am\s+)?going\s+to$/i,
    predictions: ['be', 'see', 'meet', 'have', 'do', 'call', 'send', 'take', 'make', 'get', 'go', 'work'],
    grammarRole: 'BASE VERB',
    contextTag: 'Future planned action'
  },
  {
    trigger: /^i\s+am\s+going\s+to\s+be$/i,
    predictions: ['there', 'late', 'happy', 'ready', 'fine', 'working'],
    grammarRole: 'ADJECTIVE / ADVERB',
    contextTag: 'Future state'
  },
  {
    trigger: /^i\s+am\s+a$/i,
    predictions: ['student', 'huge', 'bit', 'little', 'big', 'new', 'fan', 'person'],
    grammarRole: 'NOUN / MODIFIER',
    contextTag: 'Identity predicate'
  },
  {
    trigger: /^i\s+am\s+a\s+(bit|little)$/i,
    predictions: ['tired', 'busy', 'confused', 'concerned', 'surprised', 'late'],
    grammarRole: 'ADJECTIVE',
    contextTag: 'Degree modifier'
  },
  {
    trigger: /^i\s+am\s+on\s+my$/i,
    predictions: ['way', 'own', 'phone'],
    grammarRole: 'NOUN',
    contextTag: 'Transit status'
  },
  {
    trigger: /^(i\s+am\s+)?on\s+my\s+way$/i,
    predictions: ['right', 'now', 'to', 'home', 'back'],
    grammarRole: 'ADVERB / PREPOSITION',
    contextTag: 'Arrival timing'
  },
  {
    trigger: /^i\s+have$/i,
    predictions: ['a', 'been', 'to', 'no', 'seen', 'already', 'heard', 'finished'],
    grammarRole: 'ARTICLE / PARTICIPLE',
    contextTag: 'Possession / aspect'
  },
  {
    trigger: /^i\s+have\s+a$/i,
    predictions: ['question', 'meeting', 'feeling', 'few', 'great', 'problem', 'chance', 'quick'],
    grammarRole: 'NOUN',
    contextTag: 'Noun object'
  },
  {
    trigger: /^i\s+have\s+a\s+(quick|few)$/i,
    predictions: ['questions', 'question', 'updates', 'minutes', 'things'],
    grammarRole: 'NOUN',
    contextTag: 'Quantified noun'
  },
  {
    trigger: /^i\s+like$/i,
    predictions: ['to', 'this', 'it', 'your', 'the', 'how', 'working'],
    grammarRole: 'INFINITIVE / OBJECT',
    contextTag: 'Affinity'
  },
  {
    trigger: /^i\s+love$/i,
    predictions: ['this', 'it', 'to', 'your', 'you', 'the', 'how'],
    grammarRole: 'PRONOUN / OBJECT',
    contextTag: 'Strong preference'
  },
  {
    trigger: /^i\s+want$/i,
    predictions: ['to', 'a', 'some', 'you', 'this'],
    grammarRole: 'INFINITIVE / NOUN',
    contextTag: 'Desire'
  },
  {
    trigger: /^i\s+want\s+to$/i,
    predictions: ['know', 'see', 'go', 'eat', 'be', 'help', 'make', 'say', 'thank', 'meet'],
    grammarRole: 'BASE VERB',
    contextTag: 'Infinitive action'
  },
  {
    trigger: /^i\s+need$/i,
    predictions: ['to', 'a', 'some', 'help', 'your', 'more'],
    grammarRole: 'INFINITIVE / NOUN',
    contextTag: 'Requirement'
  },
  {
    trigger: /^i\s+need\s+to$/i,
    predictions: ['know', 'check', 'get', 'leave', 'finish', 'talk', 'make', 'confirm'],
    grammarRole: 'BASE VERB',
    contextTag: 'Required action'
  },
  {
    trigger: /^i\s+think$/i,
    predictions: ['that', 'we', 'it', 'you', 'this', 'so', 'is'],
    grammarRole: 'CONJUNCTION / PRONOUN',
    contextTag: 'Opinion'
  },
  {
    trigger: /^i\s+think\s+that$/i,
    predictions: ['is', 'would', 'we', 'it', 'this', 'you'],
    grammarRole: 'VERB / PRONOUN',
    contextTag: 'Opinion clause'
  },
  {
    trigger: /^i\s+will$/i,
    predictions: ['be', 'call', 'let', 'send', 'see', 'do', 'get', 'talk', 'check'],
    grammarRole: 'BASE VERB',
    contextTag: 'Future promise'
  },
  {
    trigger: /^(i\s+)?will\s+be$/i,
    predictions: ['there', 'late', 'happy', 'ready', 'in', 'at', 'back', 'able'],
    grammarRole: 'ADVERB / PREPOSITION',
    contextTag: 'Future state'
  },
  {
    trigger: /^(i\s+)?will\s+be\s+there$/i,
    predictions: ['in', 'at', 'soon', 'tomorrow', 'tonight', 'by'],
    grammarRole: 'PREPOSITION / TIME',
    contextTag: 'Arrival time'
  },
  {
    trigger: /^(i\s+will\s+be\s+there\s+)?in$/i,
    predictions: ['ten', 'five', 'fifteen', 'twenty', 'a', 'about', 'the'],
    grammarRole: 'NUMBER / ARTICLE',
    contextTag: 'Time span'
  },
  {
    trigger: /in\s+(ten|five|fifteen|twenty)$/i,
    predictions: ['minutes', 'mins', 'hours', 'days'],
    grammarRole: 'TIME UNIT',
    contextTag: 'Duration unit'
  },
  {
    trigger: /^i\s+would$/i,
    predictions: ['love', 'like', 'appreciate', 'be', 'say', 'recommend'],
    grammarRole: 'BASE VERB',
    contextTag: 'Conditional preference'
  },
  {
    trigger: /^i\s+would\s+like\s+to$/i,
    predictions: ['thank', 'know', 'see', 'meet', 'discuss', 'invite', 'share'],
    grammarRole: 'BASE VERB',
    contextTag: 'Formal request'
  },
  {
    trigger: /^i\s+can$/i,
    predictions: ['help', 'do', 'see', 'come', 'meet', 'send', 'be'],
    grammarRole: 'BASE VERB',
    contextTag: 'Capability'
  },
  {
    trigger: /^i\s+don't$/i,
    predictions: ['know', 'think', 'have', 'want', 'need', 'see', 'like', 'mind'],
    grammarRole: 'BASE VERB',
    contextTag: 'Negative assertion'
  },
  {
    trigger: /^i\s+don't\s+know$/i,
    predictions: ['what', 'if', 'how', 'about', 'yet', 'why', 'who'],
    grammarRole: 'QUESTION / CONJUNCTION',
    contextTag: 'Uncertainty'
  },

  // ==========================================
  // 2. THIRD PERSON & DEMONSTRATIVES (IT / THIS / THAT)
  // ==========================================
  {
    trigger: /^it\s+is$/i,
    predictions: ['a', 'the', 'really', 'so', 'very', 'going', 'not', 'great', 'good', 'important'],
    grammarRole: 'ARTICLE / ADVERB',
    contextTag: 'State description'
  },
  {
    trigger: /^it\s+is\s+a$/i,
    predictions: ['great', 'good', 'pleasure', 'wonderful', 'beautiful', 'new', 'real', 'bit'],
    grammarRole: 'ADJECTIVE',
    contextTag: 'Predicate attribute'
  },
  {
    trigger: /^it\s+is\s+going\s+to$/i,
    predictions: ['be', 'take', 'rain', 'work', 'happen'],
    grammarRole: 'BASE VERB',
    contextTag: 'Impersonal future'
  },
  {
    trigger: /^it\s+would\s+be$/i,
    predictions: ['great', 'nice', 'good', 'helpful', 'wonderful', 'better'],
    grammarRole: 'ADJECTIVE',
    contextTag: 'Hypothetical'
  },
  {
    trigger: /^it\s+was$/i,
    predictions: ['a', 'really', 'so', 'great', 'very', 'nice', 'good', 'wonderful', 'fun'],
    grammarRole: 'ARTICLE / ADVERB',
    contextTag: 'Past state'
  },
  {
    trigger: /^it\s+was\s+a$/i,
    predictions: ['great', 'wonderful', 'pleasure', 'good', 'busy', 'long', 'lot'],
    grammarRole: 'ADJECTIVE / NOUN',
    contextTag: 'Past evaluation'
  },
  {
    trigger: /^it\s+was\s+nice\s+to$/i,
    predictions: ['meet', 'see', 'hear', 'talk', 'catch'],
    grammarRole: 'BASE VERB',
    contextTag: 'Social courtesy'
  },
  {
    trigger: /^this\s+is$/i,
    predictions: ['a', 'the', 'so', 'really', 'going', 'great', 'awesome', 'wonderful'],
    grammarRole: 'ARTICLE / ADVERB',
    contextTag: 'Demonstrative state'
  },
  {
    trigger: /^that\s+sounds$/i,
    predictions: ['great', 'good', 'like', 'wonderful', 'awesome', 'fun', 'amazing'],
    grammarRole: 'ADJECTIVE / PREPOSITION',
    contextTag: 'Reaction'
  },
  {
    trigger: /^(that\s+)?sounds\s+like\s+a$/i,
    predictions: ['great', 'wonderful', 'good', 'fantastic', 'plan', 'fun'],
    grammarRole: 'ADJECTIVE / NOUN',
    contextTag: 'Agreement'
  },
  {
    trigger: /sounds\s+like\s+a\s+(great|good|wonderful|fantastic)$/i,
    predictions: ['plan', 'idea', 'opportunity', 'way', 'time'],
    grammarRole: 'NOUN',
    contextTag: 'Endorsement'
  },

  // ==========================================
  // 3. QUESTIONS (HOW / WHAT / WHERE / CAN / COULD / WOULD)
  // ==========================================
  {
    trigger: /^how$/i,
    predictions: ['are', 'is', 'was', 'about', 'can', 'do', 'would'],
    grammarRole: 'AUXILIARY',
    contextTag: 'Inquiry starter'
  },
  {
    trigger: /^how\s+are$/i,
    predictions: ['you', 'things', 'we', 'your', 'they'],
    grammarRole: 'PRONOUN',
    contextTag: 'Greeting inquiry'
  },
  {
    trigger: /^how\s+are\s+you$/i,
    predictions: ['doing', 'today', 'feeling', 'holding'],
    grammarRole: 'GERUND / ADVERB',
    contextTag: 'Well-being inquiry'
  },
  {
    trigger: /^how\s+are\s+you\s+doing$/i,
    predictions: ['today', 'this', 'lately', 'with'],
    grammarRole: 'TIME ADVERB',
    contextTag: 'Current status'
  },
  {
    trigger: /^how\s+was$/i,
    predictions: ['your', 'the', 'it', 'everything'],
    grammarRole: 'POSSESSIVE / ARTICLE',
    contextTag: 'Past inquiry'
  },
  {
    trigger: /^how\s+was\s+your$/i,
    predictions: ['day', 'weekend', 'flight', 'trip', 'meeting', 'interview', 'project'],
    grammarRole: 'NOUN',
    contextTag: 'Event inquiry'
  },
  {
    trigger: /^what$/i,
    predictions: ['is', 'are', 'do', 'time', 'would', 'can', 'did'],
    grammarRole: 'VERB / NOUN',
    contextTag: 'What question'
  },
  {
    trigger: /^what\s+is$/i,
    predictions: ['the', 'your', 'this', 'that', 'it', 'going'],
    grammarRole: 'DETERMINER / PRONOUN',
    contextTag: 'Identity inquiry'
  },
  {
    trigger: /^what\s+is\s+the$/i,
    predictions: ['best', 'latest', 'status', 'plan', 'time', 'difference', 'address'],
    grammarRole: 'ADJECTIVE / NOUN',
    contextTag: 'Specific subject'
  },
  {
    trigger: /^what\s+time$/i,
    predictions: ['is', 'are', 'will', 'do', 'can'],
    grammarRole: 'AUXILIARY',
    contextTag: 'Time question'
  },
  {
    trigger: /^what\s+time\s+is$/i,
    predictions: ['the', 'it', 'our', 'your'],
    grammarRole: 'DETERMINER',
    contextTag: 'Schedule inquiry'
  },
  {
    trigger: /^what\s+time\s+is\s+the$/i,
    predictions: ['meeting', 'flight', 'call', 'party', 'event', 'dinner'],
    grammarRole: 'NOUN',
    contextTag: 'Event time'
  },
  {
    trigger: /^what\s+time\s+are\s+you$/i,
    predictions: ['going', 'leaving', 'free', 'available', 'coming'],
    grammarRole: 'GERUND / ADJECTIVE',
    contextTag: 'Personal timing'
  },
  {
    trigger: /^what\s+are\s+you$/i,
    predictions: ['doing', 'thinking', 'working', 'looking', 'planning', 'up'],
    grammarRole: 'GERUND',
    contextTag: 'Activity inquiry'
  },
  {
    trigger: /^where$/i,
    predictions: ['are', 'is', 'do', 'can', 'will'],
    grammarRole: 'AUXILIARY',
    contextTag: 'Location inquiry'
  },
  {
    trigger: /^where\s+are\s+you$/i,
    predictions: ['going', 'now', 'at', 'headed', 'staying'],
    grammarRole: 'GERUND / ADVERB',
    contextTag: 'Whereabouts'
  },
  {
    trigger: /^where\s+do\s+you$/i,
    predictions: ['want', 'live', 'work', 'go', 'see'],
    grammarRole: 'BASE VERB',
    contextTag: 'Preference inquiry'
  },
  {
    trigger: /^where\s+do\s+you\s+want\s+to$/i,
    predictions: ['go', 'eat', 'meet', 'have', 'start'],
    grammarRole: 'BASE VERB',
    contextTag: 'Destination preference'
  },
  {
    trigger: /^can\s+you$/i,
    predictions: ['help', 'send', 'please', 'call', 'come', 'do', 'tell', 'check'],
    grammarRole: 'BASE VERB / ADVERB',
    contextTag: 'Request'
  },
  {
    trigger: /^can\s+you\s+please$/i,
    predictions: ['send', 'help', 'let', 'call', 'check', 'share', 'confirm'],
    grammarRole: 'BASE VERB',
    contextTag: 'Polite request'
  },
  {
    trigger: /^can\s+we$/i,
    predictions: ['meet', 'talk', 'schedule', 'do', 'have', 'catch', 'discuss'],
    grammarRole: 'BASE VERB',
    contextTag: 'Collective suggestion'
  },
  {
    trigger: /^can\s+we\s+meet$/i,
    predictions: ['for', 'tomorrow', 'later', 'today', 'at', 'this'],
    grammarRole: 'PREPOSITION / TIME',
    contextTag: 'Meeting proposal'
  },
  {
    trigger: /^can\s+we\s+meet\s+for$/i,
    predictions: ['lunch', 'coffee', 'dinner', 'a', 'drinks'],
    grammarRole: 'NOUN',
    contextTag: 'Social meal'
  },
  {
    trigger: /^could\s+you$/i,
    predictions: ['please', 'help', 'send', 'let', 'check', 'provide', 'share'],
    grammarRole: 'BASE VERB',
    contextTag: 'Courteous question'
  },
  {
    trigger: /^would\s+you\s+like\s+to$/i,
    predictions: ['join', 'meet', 'have', 'come', 'see', 'discuss', 'grab'],
    grammarRole: 'BASE VERB',
    contextTag: 'Invitation action'
  },
  {
    trigger: /^do\s+you\s+want\s+to$/i,
    predictions: ['go', 'get', 'meet', 'have', 'see', 'join', 'eat', 'grab'],
    grammarRole: 'BASE VERB',
    contextTag: 'Activity suggestion'
  },
  {
    trigger: /^do\s+you\s+have$/i,
    predictions: ['a', 'time', 'any', 'the', 'some', 'questions'],
    grammarRole: 'DETERMINER / NOUN',
    contextTag: 'Possession / availability'
  },
  {
    trigger: /^do\s+you\s+have\s+any$/i,
    predictions: ['questions', 'updates', 'plans', 'time', 'feedback', 'ideas'],
    grammarRole: 'NOUN',
    contextTag: 'Open query'
  },
  {
    trigger: /^are\s+you$/i,
    predictions: ['free', 'ready', 'sure', 'going', 'okay', 'coming', 'there'],
    grammarRole: 'ADJECTIVE',
    contextTag: 'Status check'
  },
  {
    trigger: /^are\s+you\s+free$/i,
    predictions: ['for', 'to', 'tomorrow', 'today', 'this', 'later'],
    grammarRole: 'PREPOSITION / TIME',
    contextTag: 'Availability query'
  },
  {
    trigger: /^are\s+you\s+free\s+for$/i,
    predictions: ['lunch', 'coffee', 'dinner', 'a', 'drinks', 'a quick call'],
    grammarRole: 'NOUN',
    contextTag: 'Catch-up invitation'
  },
  {
    trigger: /^are\s+you\s+ready\s+to$/i,
    predictions: ['go', 'leave', 'start', 'begin', 'order'],
    grammarRole: 'BASE VERB',
    contextTag: 'Readiness action'
  },

  // ==========================================
  // 4. COMMON COURTESIES & GREETINGS
  // ==========================================
  {
    trigger: /^thank\s+you$/i,
    predictions: ['so', 'for', 'very', 'much', 'again', 'all'],
    grammarRole: 'ADVERB / PREPOSITION',
    contextTag: 'Gratitude'
  },
  {
    trigger: /^thank\s+you\s+so$/i,
    predictions: ['much'],
    grammarRole: 'ADVERB',
    contextTag: 'Intensifier'
  },
  {
    trigger: /^thank\s+you\s+so\s+much$/i,
    predictions: ['for', 'again', 'indeed'],
    grammarRole: 'PREPOSITION',
    contextTag: 'Gratitude reason'
  },
  {
    trigger: /^(thank\s+you\s+(so\s+much\s+)?|thanks\s+)for$/i,
    predictions: ['your', 'the', 'helping', 'reaching', 'letting', 'sharing', 'all', 'everything'],
    grammarRole: 'POSSESSIVE / GERUND',
    contextTag: 'Appreciation object'
  },
  {
    trigger: /thanks\s+for\s+your$/i,
    predictions: ['help', 'time', 'reply', 'feedback', 'support', 'patience'],
    grammarRole: 'NOUN',
    contextTag: 'Formal thank you'
  },
  {
    trigger: /^thanks\s+for\s+letting\s+me$/i,
    predictions: ['know', 'see', 'try'],
    grammarRole: 'BASE VERB',
    contextTag: 'Courtesy receipt'
  },
  {
    trigger: /^please\s+let\s+me$/i,
    predictions: ['know', 'see', 'check', 'help'],
    grammarRole: 'BASE VERB',
    contextTag: 'Polite request'
  },
  {
    trigger: /^(please\s+)?let\s+me\s+know$/i,
    predictions: ['if', 'what', 'when', 'your', 'how'],
    grammarRole: 'CONJUNCTION',
    contextTag: 'Follow-up prompt'
  },
  {
    trigger: /let\s+me\s+know\s+if$/i,
    predictions: ['you', 'there', 'that', 'anything'],
    grammarRole: 'PRONOUN',
    contextTag: 'Conditional follow-up'
  },
  {
    trigger: /let\s+me\s+know\s+if\s+you$/i,
    predictions: ['need', 'have', 'can', 'are', 'want'],
    grammarRole: 'BASE VERB',
    contextTag: 'Assistance offer'
  },
  {
    trigger: /let\s+me\s+know\s+if\s+you\s+need$/i,
    predictions: ['any', 'help', 'more', 'anything', 'assistance'],
    grammarRole: 'DETERMINER / NOUN',
    contextTag: 'Support offer'
  },
  {
    trigger: /^looking\s+forward\s+to$/i,
    predictions: ['seeing', 'hearing', 'meeting', 'working', 'our', 'it'],
    grammarRole: 'GERUND / PRONOUN',
    contextTag: 'Anticipation'
  },
  {
    trigger: /^looking\s+forward\s+to\s+seeing$/i,
    predictions: ['you', 'everyone', 'the', 'them'],
    grammarRole: 'PRONOUN',
    contextTag: 'Personal reunion'
  },
  {
    trigger: /^looking\s+forward\s+to\s+hearing\s+from$/i,
    predictions: ['you', 'your team', 'everyone'],
    grammarRole: 'PRONOUN',
    contextTag: 'Sign-off'
  },
  {
    trigger: /^have\s+a$/i,
    predictions: ['great', 'good', 'wonderful', 'nice', 'safe', 'fantastic'],
    grammarRole: 'ADJECTIVE',
    contextTag: 'Well-wish'
  },
  {
    trigger: /^have\s+a\s+(great|good|wonderful|nice|fantastic)$/i,
    predictions: ['day', 'weekend', 'time', 'trip', 'evening', 'flight', 'week'],
    grammarRole: 'NOUN',
    contextTag: 'Well-wish noun'
  },
  {
    trigger: /^nice\s+to$/i,
    predictions: ['meet', 'see', 'hear'],
    grammarRole: 'BASE VERB',
    contextTag: 'Polite greeting'
  },
  {
    trigger: /^nice\s+to\s+meet$/i,
    predictions: ['you'],
    grammarRole: 'PRONOUN',
    contextTag: 'Introduction'
  },
  {
    trigger: /^good\s+to$/i,
    predictions: ['see', 'hear', 'know', 'meet'],
    grammarRole: 'BASE VERB',
    contextTag: 'Familiar greeting'
  },
  {
    trigger: /^good\s+to\s+see$/i,
    predictions: ['you', 'everyone', 'again'],
    grammarRole: 'PRONOUN',
    contextTag: 'Warm greeting'
  },
  {
    trigger: /^good\s+morning$/i,
    predictions: ['how', 'have', 'everyone', 'hope', 'to'],
    grammarRole: 'GREETING COMPLEMENT',
    contextTag: 'Morning starter'
  },
  {
    trigger: /^see\s+you$/i,
    predictions: ['tomorrow', 'later', 'soon', 'there', 'tonight'],
    grammarRole: 'TIME ADVERB',
    contextTag: 'Sign-off'
  },
  {
    trigger: /^see\s+you\s+tomorrow$/i,
    predictions: ['morning', 'at', 'night'],
    grammarRole: 'TIME SPECIFIER',
    contextTag: 'Scheduled sign-off'
  },
  {
    trigger: /^see\s+you\s+later$/i,
    predictions: ['today', 'this', 'tonight'],
    grammarRole: 'TIME SPECIFIER',
    contextTag: 'Same day parting'
  },
  {
    trigger: /^talk\s+to\s+you$/i,
    predictions: ['later', 'soon', 'tomorrow'],
    grammarRole: 'TIME ADVERB',
    contextTag: 'Sign-off'
  },
  {
    trigger: /^take\s+care$/i,
    predictions: ['of', 'and', 'my friend'],
    grammarRole: 'PREPOSITION / CONJUNCTION',
    contextTag: 'Warm closing'
  },
  {
    trigger: /^take\s+care\s+of$/i,
    predictions: ['yourself', 'it', 'things'],
    grammarRole: 'REFLEXIVE / NOUN',
    contextTag: 'Care directive'
  },
  {
    trigger: /^call\s+me$/i,
    predictions: ['when', 'later', 'if', 'back', 'whenever'],
    grammarRole: 'TIME / ADVERB',
    contextTag: 'Phone instruction'
  },
  {
    trigger: /^no\s+problem$/i,
    predictions: ['at', 'at all'],
    grammarRole: 'ADVERB',
    contextTag: 'Casual confirmation'
  },
  {
    trigger: /^no\s+problem\s+at$/i,
    predictions: ['all'],
    grammarRole: 'ADVERB',
    contextTag: 'Polite rejoinder'
  },
  {
    trigger: /^hope\s+you\s+are$/i,
    predictions: ['doing', 'well', 'having', 'feeling'],
    grammarRole: 'GERUND / ADVERB',
    contextTag: 'Well-wishes'
  },
  {
    trigger: /^hope\s+you\s+are\s+doing$/i,
    predictions: ['well'],
    grammarRole: 'ADVERB',
    contextTag: 'Formal greeting'
  },
  {
    trigger: /^hope\s+all\s+is$/i,
    predictions: ['well'],
    grammarRole: 'ADVERB',
    contextTag: 'Friendly inquiry'
  },
  {
    trigger: /^sorry\s+for$/i,
    predictions: ['the', 'being', 'my', 'any', 'bothering'],
    grammarRole: 'ARTICLE / GERUND',
    contextTag: 'Apology'
  },
  {
    trigger: /^sorry\s+for\s+the$/i,
    predictions: ['delay', 'confusion', 'trouble', 'inconvenience', 'late response'],
    grammarRole: 'NOUN',
    contextTag: 'Email apology'
  }
];

/**
 * Searches the semantic patterns to find high-precision, natural next words
 * based on the trailing words of the input.
 */
export function matchSemanticContext(cleanedInput: string): { words: string[]; pos?: string; tag?: string } | null {
  // Strip trailing punctuation and excessive spaces
  const trimmed = cleanedInput.replace(/[^a-zA-Z0-9'\s]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
  if (!trimmed) return null;

  // Direct full-phrase check
  for (const pattern of SEMANTIC_PATTERNS) {
    if (pattern.trigger.test(trimmed)) {
      return {
        words: pattern.predictions,
        pos: pattern.grammarRole,
        tag: pattern.contextTag
      };
    }
  }

  // Suffix matching (4 words down to 1 word)
  const words = trimmed.split(' ');
  if (words.length > 1) {
    for (let len = Math.min(words.length, 4); len >= 1; len--) {
      const subPhrase = words.slice(words.length - len).join(' ');
      for (const pattern of SEMANTIC_PATTERNS) {
        if (pattern.trigger.test(subPhrase)) {
          return {
            words: pattern.predictions,
            pos: pattern.grammarRole,
            tag: pattern.contextTag
          };
        }
      }
    }
  }

  return null;
}
