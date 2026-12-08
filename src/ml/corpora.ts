import { CorpusOption } from '../types';

export const DEFAULT_CORPORA: CorpusOption[] = [
  {
    id: 'daily_chat',
    name: 'Everyday Chat & Messaging',
    description: 'Casual smartphone conversations, greetings, plans, and friendly chats.',
    sampleCount: 120,
    text: `
hey how are you doing today
i am doing great thank you
are you free for lunch tomorrow
let me know when you arrive at the station
i am on my way right now
can we meet later this afternoon
sounds like a wonderful plan to me
see you later this evening
what time are you going to leave
i will be there in ten minutes
thank you so much for your help
have a fantastic weekend ahead
let me check my schedule first
i think that is a really good idea
where do you want to eat tonight
we could go to that new italian restaurant
i have been wanting to try that place
just finished my work for the day
hope everything goes smoothly for you
let us catch up over coffee soon
tell me what happened next
i will text you as soon as i get home
do you want me to bring anything
no need to worry about that
it was really nice catching up with you
let me know if you need any assistance
i am looking forward to our trip next week
that sounds like a lot of fun
happy birthday to you my dear friend
wishing you all the best today and always
take good care of yourself
call me whenever you have some free time
i will call you right back
sorry i missed your call earlier
let me double check that with the team
i completely agree with what you said
let us make it happen
have safe travels on your journey
congratulations on the great news
i am so happy for you
let us celebrate this milestone
good morning have a blessed day
how was your day today
it was pretty busy but productive
are you going to the party tonight
i might stop by for a little while
what are you working on right now
just wrapping up some errands
give me a call when you are free
i will be ready in five minutes
did you get a chance to see that movie
yes it was absolutely amazing
where are you right now
i am just leaving the office
can you send me the address
sure i will text it to you right away
thanks for letting me know
no problem at all
i love this place so much
we should definitely do this again soon
i hope you feel better soon
get well soon and rest up
let me know how it goes
fingers crossed for you
i have some exciting news to share
tell me everything right now
i cannot wait to hear all about it
what do you feel like doing this weekend
maybe we can go for a nice walk in the park
that sounds very relaxing
i am really glad we talked
me too it made my day
what are your plans for tonight
nothing special just relaxing at home
sounds like the perfect evening
have you had dinner yet
not yet i was thinking of ordering takeout
any recommendations for good food around here
the thai place down the street is incredible
thanks i will give that a try
see you tomorrow morning at nine
looking forward to it
take care and sleep well
sweet dreams my friend
talk to you first thing tomorrow
`
  },
  {
    id: 'professional_email',
    name: 'Professional & Business',
    description: 'Workplace emails, status updates, client follow-ups, and inquiries.',
    sampleCount: 105,
    text: `
thank you for reaching out to us today
please find attached the latest project update for your review
i would appreciate your feedback on this proposal
let us schedule a follow up meeting for next week
as discussed in our previous meeting we have finalized the agenda
looking forward to collaborating with your team on this initiative
please let me know if you have any questions or concerns
i am writing to confirm our scheduled call for tomorrow afternoon
thank you for your prompt response and assistance
we have successfully completed the initial phase of the roadmap
could you please provide an update on the current timeline
i will share the meeting minutes by the end of today
attached is the revised contract for your signature
thank you for your time and consideration
we look forward to hearing from you soon
please feel free to reach out if additional details are required
i have reviewed the documents and everything looks aligned
let us align our priorities during our weekly sync
the deliverables are scheduled for completion by friday
we appreciate your continuous support and partnership
i will investigate this matter and update you shortly
thank you for bringing this issue to our attention
let me know your availability for a thirty minute briefing
we have achieved our quarterly objectives ahead of schedule
please accept our sincere apologies for any inconvenience caused
i am pleased to announce the launch of our new system
we are currently reviewing the submitted materials
please ensure that all team members are informed
i will be out of the office until monday morning
for urgent inquiries please contact our operations desk
thank you for your understanding and cooperation
we value your business and look forward to our continued partnership
can you please confirm receipt of this email
all feedback has been incorporated into the final version
let me know if you would like to make any adjustments
the presentation went exceptionally well this morning
the executive committee has approved the budget request
we need to establish clear milestones for the next quarter
thank you for leading this effort so effectively
i appreciate your dedication to delivering high quality results
please review the attached spreadsheet at your earliest convenience
let us regroup early tomorrow morning to discuss next steps
`
  },
  {
    id: 'tech_ai',
    name: 'AI & Neural Networks',
    description: 'Machine learning, recurrent networks, Keras architecture, and NLP.',
    sampleCount: 85,
    text: `
the recurrent neural network processes sequential token vectors step by step
long short term memory networks solve the vanishing gradient problem effectively
the keras sequential model compiles with adam optimizer and categorical cross entropy loss
an embedding layer projects discrete word tokens into dense continuous vector space
the forget gate in an lstm cell decides what information to discard from cell state
the input gate determines which new values will be stored in the memory cell
the cell candidate computes candidate activation values using hyperbolic tangent function
the output gate regulates what portion of the internal cell state is exposed
the softmax activation layer produces a normalized probability distribution across vocabulary
backpropagation through time calculates gradients across sequential recurrent steps
natural language processing enables predictive text keyboards on mobile devices
temperature sampling scales the logits to control prediction randomness and diversity
beam search explores multiple high probability token trajectories simultaneously
deep learning models require sufficient training epochs to converge to low loss
the tokenizer converts raw string input into sequence of integer vocabulary indices
transfer learning allows pre trained weights to adapt to specialized domains quickly
recurrent networks capture temporal dependencies across extended sequence lengths
machine learning models generalize patterns from diverse linguistic corpora
the hidden state vector carries memory across recurrent time steps
gradient descent updates model parameters to minimize prediction loss
`
  },
  {
    id: 'literary',
    name: 'Classic Literature & Quotes',
    description: 'Timeless prose, reflections, and poetic turns of phrase.',
    sampleCount: 60,
    text: `
to be or not to be that is the question
all the worlds a stage and all the men and women merely players
shall i compare thee to a summers day
thou art more lovely and more temperate
the journey of a thousand miles begins with a single step
not all those who wander are lost in the wilderness
it was the best of times it was the worst of times
in the middle of difficulty lies opportunity
the only thing we have to fear is fear itself
knowledge is power and wisdom is freedom
the purpose of life is a life of purpose
beauty is in the eye of the beholder
tomorrow is another day with fresh possibilities
hope is the thing with feathers that perches in the soul
life is what happens when you are busy making other plans
`
  }
];

export const PROMPT_STARTERS = [
  "How are you doing",
  "I am going to",
  "Can we meet for",
  "Thank you so much for",
  "Please let me know if",
  "What time are you",
  "I will be there in",
  "Looking forward to seeing",
  "Sounds like a great",
  "Where do you want to"
];
