/* ==========================================================
   ENGLISH GRAMMAR MASTER — Curriculum Topics & Exercise Banks
   Class 5 CBSE — Articles, Tenses, Personification, Hyperbole
   Zero External Dependencies | Pure Vanilla ES6
   ========================================================== */

(typeof window !== 'undefined' ? window : this).TOPIC_DATA = {
  articles: {
    id: 'articles',
    title: 'Articles',
    subtitle: 'The Article Detective 🔍',
    icon: '🔍',
    color: '#3b82f6',
    targetStars: 10,
    examTraps: [
      {
        trap: 'Looking at spelling letters instead of the starting SOUND for A vs An.',
        truth: '"University" starts with vowel letter \'u\', but sounds like "yoo-niversity" (consonant sound). So say "A university"! "Hour" starts with \'h\', but the \'h\' is silent (sounds like "our"). So say "AN hour"!'
      },
      {
        trap: 'Placing "a" or "an" before uncountable nouns or plural objects.',
        truth: '"A" and "an" strictly mean ONE countable thing. Never say "a water", "a milk", or "an advice" — say "some water", "a glass of milk", or "a piece of advice"!'
      },
      {
        trap: 'Using "the" before ordinary proper country or people names.',
        truth: 'Never say "the India" or "the John"! "The" is used for unique geographical bodies (the Ganga, the Himalayas) or compound country names (the UK, the USA).'
      }
    ],
    lesson: {
      intro: 'Articles are tiny words — <strong>a</strong>, <strong>an</strong>, and <strong>the</strong> — that go before nouns. They might be small, but getting them wrong changes everything!',
      sections: [
        {
          title: '🅰️ "A" — Any One Thing',
          content: '<p>Use <strong>"a"</strong> before words that start with a <strong>consonant SOUND</strong>.</p>',
          examples: [
            { text: '<span class="correct">a</span> ball, <span class="correct">a</span> cat, <span class="correct">a</span> dog' },
            { text: '<span class="correct">a</span> university — sounds like "yoo-niversity" (consonant sound!)' },
            { text: '<span class="correct">a</span> one-eyed pirate — sounds like "wun" (consonant sound!)' }
          ],
          think: '💡 It\'s about the SOUND, not the letter! "A university" is correct because "university" starts with a "yoo" sound.'
        },
        {
          title: '🔤 "An" — Any One Thing (Vowel Sound)',
          content: '<p>Use <strong>"an"</strong> before words that start with a <strong>vowel SOUND</strong> (a, e, i, o, u sounds).</p>',
          examples: [
            { text: '<span class="correct">an</span> apple, <span class="correct">an</span> egg, <span class="correct">an</span> umbrella' },
            { text: '<span class="correct">an</span> honest man — the "h" is silent, so it sounds like "onest"!' },
            { text: '<span class="correct">an</span> hour — sounds like "our" (vowel sound!)' }
          ],
          think: '💡 "An honest man" — the H is silent! Your ear hears "onest", which starts with a vowel sound. Trust your ears, not your eyes!'
        },
        {
          title: '👉 "The" — That Specific One',
          content: '<p>Use <strong>"the"</strong> when both the speaker and listener know <strong>exactly which one</strong> you mean.</p>',
          examples: [
            { text: '<span class="correct">The</span> sun is shining — there\'s only ONE sun!' },
            { text: 'Please close <span class="correct">the</span> door — we both know WHICH door' },
            { text: '<span class="correct">The</span> Taj Mahal is in Agra — there\'s only one Taj Mahal' }
          ],
          think: '💡 "The" is like pointing your finger. If you can point at the exact thing, use "the"!'
        },
        {
          title: '🚫 When NOT to Use Articles',
          content: '<p>Some nouns don\'t need any article at all!</p>',
          examples: [
            { text: 'I love <span class="incorrect">the</span> music → I love music ✅ (general idea)' },
            { text: '<span class="incorrect">The</span> India is a great country → India is a great country ✅ (country names)' },
            { text: 'She plays <span class="incorrect">the</span> cricket → She plays cricket ✅ (sports)' }
          ],
          think: '💡 No article needed for: general ideas (music, love), most country names (India, Japan), sports (cricket, football), and meals (breakfast, lunch).'
        }
      ]
    },
    exercises: [
      { type: 'mcq', question: 'Why do we say "an hour" but "a house"?', options: ['Because "hour" is longer than "house"', 'Because "hour" starts with a vowel SOUND (silent H), while "house" starts with a consonant "h" sound', 'Because "hour" is about time', 'Because "house" is bigger'], correct: 1, explanation: 'The H in "hour" is silent — it sounds like "our" (vowel sound). But "house" has a clear "h" sound. Articles follow SOUNDS, not letters!' },
      { type: 'mcq', question: 'Which is correct: "a university" or "an university"?', options: ['"an university" — because U is a vowel', '"a university" — because it starts with a "yoo" consonant sound', 'Both are correct', 'Neither — no article needed'], correct: 1, explanation: '"University" starts with a "yoo" sound, which is a consonant sound. So we say "a university", not "an university". Listen to the sound!' },
      { type: 'fill', question: 'Please give me ___ orange from ___ basket on the table.', options: ['a, a', 'an, a', 'an, the', 'the, an'], correct: 2, explanation: '"An orange" — orange starts with a vowel sound. "The basket" — we know which specific basket (the one on the table).' },
      { type: 'fill', question: '___ elephant is ___ largest land animal.', options: ['A, a', 'An, the', 'The, the', 'An, a'], correct: 2, explanation: '"The elephant" — we\'re talking about elephants in general (as a species). "The largest" — there can only be one largest!' },
      { type: 'mcq', question: '"She is ___ honest girl." Why is "an" correct here?', options: ['Because "girl" starts with a consonant', 'Because "honest" starts with a vowel SOUND — the H is silent', 'Because she is very honest', 'Because "honest" is a long word'], correct: 1, explanation: 'In "honest", the H is silent. We hear "onest" which starts with a vowel sound "o". So it\'s "an honest", not "a honest"!' },
      { type: 'fill', question: 'I want to be ___ engineer when I grow up.', options: ['a', 'an', 'the', 'no article'], correct: 1, explanation: '"Engineer" starts with a vowel sound "en". Since we\'re talking about any engineer (not a specific one), we use "an".' },
      { type: 'mcq', question: 'Which sentence is WRONG?', options: ['The Ganga is a holy river.', 'She plays the piano beautifully.', 'I like the cricket very much.', 'An owl can see in the dark.'], correct: 2, explanation: 'Sports don\'t take "the"! It should be "I like cricket very much." But musical instruments DO take "the" — "She plays the piano" is correct!' },
      { type: 'fill', question: 'My father is ___ M.B.B.S. doctor.', options: ['a', 'an', 'the', 'no article'], correct: 1, explanation: '"M.B.B.S." is pronounced "em-bee-bee-ess". It starts with the vowel sound "em". So we say "an M.B.B.S. doctor"!' },
      { type: 'mcq', question: '"I saw ___ one-eyed man." Which article fits?', options: ['"an" — because "one" starts with O, a vowel', '"a" — because "one" sounds like "wun" (consonant sound)', '"the" — because there was only one', 'No article needed'], correct: 1, explanation: 'Even though "one" starts with the letter O, it SOUNDS like "wun" — a consonant sound. So we say "a one-eyed man"!' },
      { type: 'mcq', question: 'When do we use "the"?', options: ['Before every noun', 'When we\'re talking about something general', 'When both speaker and listener know exactly WHICH thing', 'Only before vowels'], correct: 2, explanation: '"The" points to a SPECIFIC thing. "Pass me the salt" — we both know which salt. "I like salt" — salt in general, no "the" needed.' },
      { type: 'fill', question: '___ Amazon is ___ longest river in South America.', options: ['A, a', 'The, the', 'An, the', 'The, a'], correct: 1, explanation: '"The Amazon" — specific river. "The longest" — superlatives always use "the" because there can be only one longest!' },
      { type: 'mcq', question: 'Which sentence uses articles correctly?', options: ['An European tourist visited a India.', 'A European tourist visited India.', 'The European tourist visited an India.', 'An European tourist visited the India.'], correct: 1, explanation: '"European" sounds like "yoo-ropean" — consonant sound, so "a European". Country names like "India" don\'t take articles!' }
    ]
  },

  simpleTenses: {
    id: 'simpleTenses',
    title: 'Simple Tenses',
    subtitle: 'The Time Machine ⏰',
    icon: '⏰',
    color: '#8b5cf6',
    targetStars: 10,
    examTraps: [
      {
        trap: 'Dropping the 3rd person singular -s/-es in Simple Present.',
        truth: 'With he, she, it, or singular names, the verb MUST end with -s or -es! Say "He plays cricket", NOT "He play cricket".'
      },
      {
        trap: 'Using a double-past with auxiliary "did" in questions or negatives.',
        truth: '"Did" already shows the past tense! The main verb must stay in base form. Say "Did you see him?", NOT "Did you saw him?".'
      },
      {
        trap: 'Changing universal truths and scientific facts into the past tense.',
        truth: 'Universal facts remain in Simple Present forever! Say "The teacher taught that the Earth rotates around the Sun", not "rotated".'
      }
    ],
    lesson: {
      intro: 'Imagine you have a <strong>Time Machine</strong>! Simple tenses take you to three zones: <strong>Yesterday</strong> (Past), <strong>Today</strong> (Present), and <strong>Tomorrow</strong> (Future).',
      sections: [
        {
          title: '📅 Simple Present — "Every day" zone',
          content: '<p>Use for <strong>habits</strong>, <strong>facts</strong>, and things that are <strong>always true</strong>.</p>',
          examples: [
            { text: 'I <span class="highlight">play</span> cricket every evening. (habit)' },
            { text: 'The sun <span class="highlight">rises</span> in the east. (fact — always true)' },
            { text: 'She <span class="highlight">goes</span> to school by bus. (routine)' }
          ],
          think: '💡 Signal words: every day, always, usually, sometimes, often, never. If you see these, it\'s Simple Present!'
        },
        {
          title: '⬅️ Simple Past — "Yesterday" zone',
          content: '<p>Use for actions that are <strong>done and finished</strong>. The event is over!</p>',
          examples: [
            { text: 'I <span class="highlight">played</span> cricket yesterday. (finished action)' },
            { text: 'She <span class="highlight">went</span> to the market last week. (over and done)' },
            { text: 'We <span class="highlight">ate</span> pizza for dinner. (already happened)' }
          ],
          think: '💡 Signal words: yesterday, last week, last year, ago, in 2020. These tell you the action is in the past!'
        },
        {
          title: '➡️ Simple Future — "Tomorrow" zone',
          content: '<p>Use for things that <strong>haven\'t happened yet</strong> but will happen.</p>',
          examples: [
            { text: 'I <span class="highlight">will play</span> cricket tomorrow. (hasn\'t happened yet)' },
            { text: 'She <span class="highlight">will go</span> to college next year. (future plan)' },
            { text: 'It <span class="highlight">will rain</span> tonight. (prediction)' }
          ],
          think: '💡 Signal words: tomorrow, next week, next year, soon, later. The magic word is "will" — it always points to the future!'
        },
        {
          title: '🔄 The Transformation Trick',
          content: '<p>You can transform any sentence across time zones!</p>',
          examples: [
            { text: 'Present: I <span class="highlight">eat</span> rice. → Past: I <span class="highlight">ate</span> rice. → Future: I <span class="highlight">will eat</span> rice.' },
            { text: 'Present: She <span class="highlight">writes</span> a letter. → Past: She <span class="highlight">wrote</span> a letter. → Future: She <span class="highlight">will write</span> a letter.' }
          ],
          think: '💡 Notice: Present uses the base verb. Past changes the verb (often adding -ed, but many are irregular!). Future adds "will" before the base verb.'
        }
      ]
    },
    exercises: [
      { type: 'mcq', question: '"I go to school every day." What tense is this?', options: ['Simple Past', 'Simple Present', 'Simple Future', 'Present Continuous'], correct: 1, explanation: '"Every day" is the signal — it\'s a habit/routine. The verb "go" is in base form. This is Simple Present!' },
      { type: 'mcq', question: '"She visited her grandmother last Sunday." What tense?', options: ['Simple Present', 'Simple Future', 'Simple Past', 'Past Continuous'], correct: 2, explanation: '"Last Sunday" tells us it already happened. "Visited" is the past form of "visit" (verb + ed). This is Simple Past!' },
      { type: 'fill', question: 'We ___ to the zoo tomorrow.', options: ['go', 'went', 'will go', 'going'], correct: 2, explanation: '"Tomorrow" is a future signal word. We need "will + base verb" = "will go".' },
      { type: 'fill', question: 'The children ___ in the park yesterday.', options: ['play', 'played', 'will play', 'plays'], correct: 1, explanation: '"Yesterday" = Simple Past. "Play" becomes "played" (add -ed) in the past.' },
      { type: 'mcq', question: 'Transform to Simple Past: "She writes a poem."', options: ['She writed a poem.', 'She will write a poem.', 'She wrote a poem.', 'She is writing a poem.'], correct: 2, explanation: '"Write" is an irregular verb — its past form is "wrote", not "writed"! Some verbs don\'t follow the -ed rule.' },
      { type: 'fill', question: 'The Earth ___ around the Sun.', options: ['revolved', 'will revolve', 'revolves', 'revolving'], correct: 2, explanation: 'This is a scientific fact — always true! Facts use Simple Present. With "The Earth" (singular), we add -s → "revolves".' },
      { type: 'mcq', question: 'Which signal word tells you to use Simple Future?', options: ['Yesterday', 'Every day', 'Last month', 'Next week'], correct: 3, explanation: '"Next week" is in the future — it hasn\'t happened yet! "Yesterday" and "last month" = past. "Every day" = present.' },
      { type: 'fill', question: 'My father ___ a car last year.', options: ['buys', 'bought', 'will buy', 'buy'], correct: 1, explanation: '"Last year" = Simple Past. "Buy" is irregular — its past form is "bought", not "buyed"!' },
      { type: 'mcq', question: '"Water boils at 100°C." Why is this Simple Present?', options: ['Because water is boiling right now', 'Because it happened in the past', 'Because it\'s a scientific fact — always true', 'Because it will happen tomorrow'], correct: 2, explanation: 'Universal facts and scientific truths ALWAYS use Simple Present, even though they\'re true in past, present, and future. "Water boils" = fact.' },
      { type: 'fill', question: 'She always ___ her homework before dinner.', options: ['did', 'does', 'will do', 'done'], correct: 1, explanation: '"Always" is a Simple Present signal word — it\'s a habit. With "she" (third person), we use "does".' },
      { type: 'mcq', question: 'Transform to Simple Future: "They eat mangoes."', options: ['They ate mangoes.', 'They will eat mangoes.', 'They are eating mangoes.', 'They eated mangoes.'], correct: 1, explanation: 'Simple Future = will + base verb. "Will eat" — just add "will" before the original verb. Easy!' },
      { type: 'fill', question: 'Ravi ___ to Mumbai three days ago.', options: ['goes', 'will go', 'went', 'go'], correct: 2, explanation: '"Three days ago" = Simple Past. "Go" is irregular — its past form is "went".' }
    ]
  },

  continuousTenses: {
    id: 'continuousTenses',
    title: 'Continuous Tenses',
    subtitle: 'Caught in the Act! 📸',
    icon: '📸',
    color: '#06b6d4',
    targetStars: 10,
    examTraps: [
      {
        trap: 'Dropping the helping auxiliary verb (am/is/are or was/were) before the -ing verb.',
        truth: 'A verb ending in -ing cannot stand alone as a continuous tense! Say "She is reading" or "She was reading", NEVER "She reading".'
      },
      {
        trap: 'Using continuous tenses for feeling/stative verbs (know, believe, like, love, understand).',
        truth: 'Mental states and emotions do NOT take continuous tense. Say "I understand the lesson", NOT "I am understanding the lesson"!'
      },
      {
        trap: 'Mixing up Past Continuous and Simple Past in interrupted actions.',
        truth: 'The ongoing background action takes Past Continuous ("I was sleeping"), while the sudden interruption takes Simple Past ("when the phone rang").'
      }
    ],
    lesson: {
      intro: 'Imagine you have a <strong>camera</strong> 📸 that freezes a moment in time. Continuous tenses describe actions that are <strong>happening right at that moment</strong> — like a snapshot!',
      sections: [
        {
          title: '📸 Present Continuous — "Right NOW!"',
          content: '<p>Use when something is happening <strong>at this very moment</strong>.</p><p><strong>Formula:</strong> am/is/are + verb-<strong>ing</strong></p>',
          examples: [
            { text: 'I <span class="highlight">am reading</span> a book right now.' },
            { text: 'She <span class="highlight">is playing</span> in the garden.' },
            { text: 'They <span class="highlight">are watching</span> TV at this moment.' }
          ],
          think: '💡 If someone asks "What are you doing RIGHT NOW?" — your answer is in Present Continuous! I am reading. I am studying. I am eating.'
        },
        {
          title: '⏮️ Past Continuous — "Was happening THEN"',
          content: '<p>Use when something <strong>was happening at a specific moment in the past</strong>.</p><p><strong>Formula:</strong> was/were + verb-<strong>ing</strong></p>',
          examples: [
            { text: 'I <span class="highlight">was sleeping</span> when the phone rang.' },
            { text: 'They <span class="highlight">were playing</span> cricket at 5 PM yesterday.' },
            { text: 'She <span class="highlight">was cooking</span> dinner when I arrived.' }
          ],
          think: '💡 Picture a moment in the past. What was the camera showing? "At 5 PM yesterday, I was studying" — the camera caught you studying at that exact moment!'
        },
        {
          title: '⏭️ Future Continuous — "Will be happening THEN"',
          content: '<p>Use when something <strong>will be happening at a specific moment in the future</strong>.</p><p><strong>Formula:</strong> will be + verb-<strong>ing</strong></p>',
          examples: [
            { text: 'I <span class="highlight">will be sleeping</span> at midnight tonight.' },
            { text: 'She <span class="highlight">will be traveling</span> to Delhi this time tomorrow.' },
            { text: 'They <span class="highlight">will be playing</span> the match at 4 PM.' }
          ],
          think: '💡 Imagine tomorrow at 3 PM. What will the camera show? "I will be sitting in class." The action will be ongoing at that future moment!'
        },
        {
          title: '🆚 Simple vs Continuous — What\'s the Difference?',
          content: '<p>Simple = the action is a <strong>fact</strong>. Continuous = the action is <strong>in progress</strong> at a specific moment.</p>',
          examples: [
            { text: 'Simple: I <span class="highlight">eat</span> breakfast every day. (habit/fact)' },
            { text: 'Continuous: I <span class="highlight">am eating</span> breakfast right now. (happening NOW)' },
            { text: 'Simple: She <span class="highlight">sang</span> a song. (fact — it happened)' },
            { text: 'Continuous: She <span class="highlight">was singing</span> a song when I entered. (in progress at that moment)' }
          ],
          think: '💡 Simple = completed action or habit. Continuous = you catch the action mid-way, still happening!'
        }
      ]
    },
    exercises: [
      { type: 'mcq', question: '"I am eating lunch right now." What tense is this?', options: ['Simple Present', 'Present Continuous', 'Past Continuous', 'Simple Past'], correct: 1, explanation: '"Right now" + am + eating (verb-ing) = Present Continuous. The action is happening at this very moment!' },
      { type: 'fill', question: 'She ___ a letter when the lights went off.', options: ['writes', 'wrote', 'was writing', 'will write'], correct: 2, explanation: 'Two past actions: one ongoing (writing) interrupted by another (lights went off). The ongoing action uses Past Continuous: "was writing".' },
      { type: 'mcq', question: 'Which is the correct formula for Past Continuous?', options: ['am/is/are + verb-ing', 'will be + verb-ing', 'was/were + verb-ing', 'had + verb-ed'], correct: 2, explanation: 'Past Continuous = was/were + verb-ing. "Was" for I/he/she/it, "were" for you/we/they.' },
      { type: 'fill', question: 'This time tomorrow, I ___ on a train to Delhi.', options: ['travel', 'traveled', 'am traveling', 'will be traveling'], correct: 3, explanation: '"This time tomorrow" = a specific future moment. The action will be ongoing → Future Continuous: "will be traveling".' },
      { type: 'mcq', question: '"The children were playing in the rain." When was this happening?', options: ['Right now', 'At some moment in the past', 'Tomorrow', 'Every day'], correct: 1, explanation: '"Were playing" = Past Continuous. The camera caught the children mid-action at some moment in the past.' },
      { type: 'fill', question: 'Look! The baby ___ !', options: ['walks', 'walked', 'is walking', 'will walk'], correct: 2, explanation: '"Look!" tells us it\'s happening RIGHT NOW. The baby is walking at this moment → Present Continuous: "is walking".' },
      { type: 'mcq', question: '"I eat breakfast every day." vs "I am eating breakfast." What\'s the difference?', options: ['No difference', 'First is a habit, second is happening right now', 'First is future, second is past', 'Both are wrong'], correct: 1, explanation: '"I eat breakfast every day" = habit (Simple Present). "I am eating breakfast" = it\'s happening at this very moment (Present Continuous).' },
      { type: 'fill', question: 'At 8 PM yesterday, we ___ dinner.', options: ['eat', 'ate', 'were eating', 'will eat'], correct: 2, explanation: '"At 8 PM yesterday" = specific past moment. The action was ongoing at that time → Past Continuous: "were eating".' },
      { type: 'fill', question: 'Be quiet! The baby ___ .', options: ['sleeps', 'slept', 'is sleeping', 'will sleep'], correct: 2, explanation: '"Be quiet!" implies the baby is sleeping RIGHT NOW → Present Continuous: "is sleeping".' },
      { type: 'mcq', question: 'Which sentence uses Future Continuous correctly?', options: ['I will study tomorrow.', 'I will be studying at 9 PM tonight.', 'I studied yesterday at 9 PM.', 'I am studying now.'], correct: 1, explanation: '"Will be studying at 9 PM tonight" = action ongoing at a specific future moment. "Will study tomorrow" is just Simple Future (fact, not ongoing).' },
      { type: 'fill', question: 'Don\'t disturb me! I ___ for my exam.', options: ['study', 'studied', 'am studying', 'will study'], correct: 2, explanation: '"Don\'t disturb me" implies the action is happening RIGHT NOW → Present Continuous: "am studying".' }
    ]
  },

  personification: {
    id: 'personification',
    title: 'Personification',
    subtitle: 'Things Come Alive! 🌟',
    icon: '🌟',
    color: '#ec4899',
    targetStars: 10,
    examTraps: [
      {
        trap: 'Confusing normal animal behaviors with personification.',
        truth: '"The lion roared loudly" or "The dog barked" is NOT personification because animals really make those sounds! Personification requires giving human-only qualities ("The trees whispered secrets").'
      },
      {
        trap: 'Confusing a simile (using "like" or "as") with personification.',
        truth: '"He ran like the wind" is a simile! Personification gives the object human feelings or actions directly: "The wind howled in anger".'
      },
      {
        trap: 'Thinking personification only applies to objects, not abstract ideas or time.',
        truth: 'Personification can bring abstract concepts alive too! Say "Time flies when you\'re having fun" or "Opportunity knocked on my door".'
      }
    ],
    lesson: {
      intro: 'What if your shoes could talk? What if the wind could whisper secrets? <strong>Personification</strong> is when we give <strong>human qualities to non-human things</strong> — and it makes writing magical! ✨',
      sections: [
        {
          title: '🎭 What IS Personification?',
          content: '<p>Personification = giving <strong>human actions, feelings, or qualities</strong> to animals, objects, or ideas that can\'t actually do those things.</p>',
          examples: [
            { text: '<span class="highlight">The sun smiled</span> down on the children. (Can the sun really smile? No! But you can picture it!)' },
            { text: '<span class="highlight">The wind whispered</span> through the trees. (Wind can\'t whisper, but you can hear it!)' },
            { text: '<span class="highlight">The flowers danced</span> in the breeze. (Flowers don\'t dance, but they sway beautifully!)' }
          ],
          think: '💡 The test: Ask "Can this thing REALLY do that?" If the answer is NO, but it creates a beautiful picture in your mind — that\'s personification!'
        },
        {
          title: '💪 Human Actions Given to Things',
          content: '<p>Objects doing things only humans can do:</p>',
          examples: [
            { text: 'The alarm clock <span class="highlight">screamed</span> at me to wake up.' },
            { text: 'The old house <span class="highlight">groaned</span> in the wind.' },
            { text: 'Lightning <span class="highlight">danced</span> across the sky.' },
            { text: 'The last piece of cake <span class="highlight">called</span> my name.' }
          ],
          think: '💡 Alarm clocks can\'t scream, houses can\'t groan, lightning can\'t dance, and cake can\'t call your name — but these descriptions paint a vivid picture!'
        },
        {
          title: '❤️ Human Feelings Given to Things',
          content: '<p>Non-human things experiencing emotions:</p>',
          examples: [
            { text: 'The <span class="highlight">angry</span> waves crashed on the shore.' },
            { text: 'The <span class="highlight">cruel</span> winter refused to end.' },
            { text: 'The <span class="highlight">cheerful</span> sunflowers greeted us.' }
          ],
          think: '💡 Waves can\'t be angry, winter can\'t be cruel, sunflowers can\'t be cheerful — but giving them emotions makes the writing come alive!'
        },
        {
          title: '🆚 Personification vs Normal Description',
          content: '<p>See the difference? One is plain, the other paints a picture:</p>',
          examples: [
            { text: 'Normal: The wind blew hard. ← OK, but boring.' },
            { text: 'Personification: The wind <span class="highlight">howled angrily</span>. ← Wow, I can feel it!' },
            { text: 'Normal: The car stopped. ← Just a fact.' },
            { text: 'Personification: The car <span class="highlight">coughed and died</span>. ← I can picture the old car!' }
          ],
          think: '💡 Personification doesn\'t just describe — it makes readers FEEL something. That\'s why poets and writers love it!'
        }
      ]
    },
    exercises: [
      { type: 'mcq', question: '"The stars winked at us from the sky." Is this personification?', options: ['No — stars really do wink', 'Yes — stars can\'t wink, only humans can wink', 'No — this is a simile', 'Yes — but only if it\'s nighttime'], correct: 1, explanation: 'Stars can\'t actually wink — that\'s a human action! Giving the stars this human ability is personification.' },
      { type: 'mcq', question: 'Which sentence uses personification?', options: ['The dog barked loudly.', 'The trees whispered to each other.', 'The bird flew over the lake.', 'The cat sat on the mat.'], correct: 1, explanation: 'Trees can\'t whisper — that\'s a human action! Dogs barking, birds flying, and cats sitting are all normal animal behaviors, not personification.' },
      { type: 'mcq', question: '"The sun hid behind the clouds." Why is this personification?', options: ['Because the sun is alive', 'Because clouds are alive', 'Because "hid" is a human action — the sun can\'t deliberately hide', 'Because this is about weather'], correct: 2, explanation: '"Hiding" requires intention — only humans (and animals) can deliberately hide. The sun can\'t choose to hide, but saying it did creates a fun image!' },
      { type: 'mcq', question: 'Which is NOT personification?', options: ['The thunder growled.', 'The flowers danced in the wind.', 'The lion roared fiercely.', 'The opportunity knocked on my door.'], correct: 2, explanation: 'Lions CAN actually roar — that\'s normal animal behavior! Thunder can\'t growl, flowers can\'t dance, and opportunity can\'t knock. Those three are personification.' },
      { type: 'mcq', question: '"My alarm clock ___ at me every morning." Which word creates personification?', options: ['rings', 'beeps', 'yells', 'sounds'], correct: 2, explanation: '"Yells" is a human action — alarm clocks can\'t yell! "Rings", "beeps", and "sounds" are things alarm clocks actually do.' },
      { type: 'mcq', question: '"The leaves ___ goodbye as they fell from the tree." What fits?', options: ['fell', 'dropped', 'waved', 'moved'], correct: 2, explanation: '"Waved goodbye" is something humans do! Leaves can\'t wave or say goodbye. This personification makes the autumn scene feel emotional.' },
      { type: 'mcq', question: '"Time flies when you\'re having fun." Is this personification?', options: ['No — it\'s literal', 'Yes — time is given the human/animal ability to fly', 'No — this is a metaphor', 'Yes — but only during vacations'], correct: 1, explanation: 'Time can\'t literally fly — it\'s given the ability of movement/flight. This is personification that\'s so common we barely notice it!' },
      { type: 'mcq', question: 'Which sentence has the BEST personification?', options: ['The wind was strong.', 'The wind blew the leaves.', 'The wind angrily slammed the door shut.', 'The wind moved fast.'], correct: 2, explanation: '"Angrily slammed" gives the wind human emotion (anger) AND a human action (slamming). The other sentences just describe what happened without personification.' },
      { type: 'mcq', question: '"The chocolate cake was calling my name from the fridge." What human quality does the cake have?', options: ['The ability to be cold', 'The ability to speak and call someone', 'The ability to taste good', 'The ability to stay fresh'], correct: 1, explanation: 'Cake can\'t speak or call your name! The writer gives it the human ability of speech to show how tempting the cake was.' },
      { type: 'mcq', question: 'Create personification! "The old car ___."', options: ['drove slowly', 'was very old', 'wheezed and groaned up the hill', 'had four wheels'], correct: 2, explanation: '"Wheezed and groaned" are human actions (sounds of effort/pain). Giving these to the car creates a vivid image of a struggling old car!' }
    ]
  },

  presentPerfect: {
    id: 'presentPerfect',
    title: 'Present Perfect',
    subtitle: 'Have You Ever...? ✅',
    icon: '✅',
    color: '#10b981',
    targetStars: 10,
    examTraps: [
      {
        trap: 'Using Present Perfect with specific past timestamps (yesterday, last night, in 2021).',
        truth: 'Never use Present Perfect with exact past times! Say "I saw that movie yesterday" (Simple Past), NOT "I have seen that movie yesterday".'
      },
      {
        trap: 'Confusing "since" (starting timestamp point) with "for" (length of elapsed time).',
        truth: 'Use "since" with a fixed starting point ("since 2018", "since 9 AM"). Use "for" with a duration ("for 5 years", "for two hours").'
      },
      {
        trap: 'Using past tense form (V2) instead of past participle (V3) after have/has.',
        truth: 'Always follow has/have with the third form participle (V3)! Say "I have eaten" (not have ate), and "She has written" (not has wrote).'
      }
    ],
    lesson: {
      intro: 'The Present Perfect is the <strong>"bridge" tense</strong> — it connects something that happened in the <strong>past</strong> to <strong>right now</strong>. "I have eaten" means I ate (past) and it matters NOW (I\'m full!).',
      sections: [
        {
          title: '🔗 Connecting Past to Present',
          content: '<p><strong>Formula:</strong> has/have + <strong>past participle</strong> (eaten, gone, written, played)</p><p>Use "has" with he/she/it. Use "have" with I/you/we/they.</p>',
          examples: [
            { text: 'I <span class="highlight">have finished</span> my homework. (I\'m free now!)' },
            { text: 'She <span class="highlight">has lost</span> her keys. (She still can\'t find them!)' },
            { text: 'We <span class="highlight">have visited</span> the Taj Mahal. (We know what it looks like!)' }
          ],
          think: '💡 The key question: Does the past action STILL MATTER right now? If yes → Present Perfect!'
        },
        {
          title: '🆚 Simple Past vs Present Perfect',
          content: '<p>This is the trickiest part! Both talk about the past, but there\'s a big difference:</p>',
          examples: [
            { text: 'Simple Past: I <span class="highlight">lost</span> my key. (Just telling you what happened)' },
            { text: 'Present Perfect: I <span class="highlight">have lost</span> my key. (I STILL can\'t get in — it matters NOW!)' },
            { text: 'Simple Past: She <span class="highlight">ate</span> lunch. (Fact about the past)' },
            { text: 'Present Perfect: She <span class="highlight">has eaten</span> lunch. (She\'s not hungry NOW)' }
          ],
          think: '💡 Simple Past = "It happened." (end of story). Present Perfect = "It happened AND it still matters right now!" The result continues.'
        },
        {
          title: '📌 Signal Words',
          content: '<p>These words are clues that you need Present Perfect:</p>',
          examples: [
            { text: '<span class="highlight">already</span> — She has already left. (done before expected)' },
            { text: '<span class="highlight">just</span> — I have just eaten. (very recently)' },
            { text: '<span class="highlight">never / ever</span> — Have you ever been to Paris? I have never seen snow.' },
            { text: '<span class="highlight">yet</span> — She hasn\'t arrived yet. (expected but not happened)' },
            { text: '<span class="highlight">since / for</span> — I have lived here since 2020. / I have lived here for 5 years.' }
          ],
          think: '💡 If you see "already, just, never, ever, yet, since, for" — it\'s almost always Present Perfect!'
        },
        {
          title: '🎯 The "Have You Ever" Game',
          content: '<p>The most fun way to use Present Perfect — asking about life experiences!</p>',
          examples: [
            { text: '<span class="highlight">Have you ever</span> eaten sushi? → Yes, I have! / No, I haven\'t.' },
            { text: '<span class="highlight">Have you ever</span> climbed a mountain?' },
            { text: '<span class="highlight">Have you ever</span> seen a shooting star?' }
          ],
          think: '💡 "Have you ever...?" asks about your entire life up to NOW. That\'s why it\'s Present Perfect — the past connects to the present moment!'
        }
      ]
    },
    exercises: [
      { type: 'mcq', question: '"I have lost my phone." Why is this Present Perfect, not Simple Past?', options: ['Because "lost" is past tense', 'Because the phone is still missing RIGHT NOW — the past action has a present result', 'Because "have" is always present tense', 'Because it happened recently'], correct: 1, explanation: 'The phone was lost (past) AND is still missing (present). The past action matters NOW. That connection = Present Perfect!' },
      { type: 'fill', question: 'She ___ already ___ her lunch.', options: ['has, eaten', 'had, eaten', 'have, eaten', 'is, eating'], correct: 0, explanation: '"Already" is a Present Perfect signal word. With "she" we use "has". Has + eaten = Present Perfect.' },
      { type: 'mcq', question: '"Have you ever been to Jaipur?" What does this question ask about?', options: ['Your plans for tomorrow', 'A specific past trip', 'Any time in your entire life until now', 'What you\'re doing right now'], correct: 2, explanation: '"Have you ever..." asks about your entire life experience up to THIS moment. It doesn\'t matter when — just if it ever happened!' },
      { type: 'fill', question: 'I ___ never ___ such a beautiful sunset.', options: ['have, seen', 'has, seen', 'had, seen', 'was, seeing'], correct: 0, explanation: '"Never" is a Present Perfect signal. With "I" we use "have". "Have never seen" = never in my life until now.' },
      { type: 'mcq', question: 'Which sentence is correct?', options: ['I have gone to Delhi yesterday.', 'I went to Delhi yesterday.', 'I have went to Delhi.', 'I have go to Delhi.'], correct: 1, explanation: '"Yesterday" is a specific past time → use Simple Past "went". Present Perfect CANNOT be used with specific past times like "yesterday" or "last week"!' },
      { type: 'fill', question: 'They ___ not ___ yet.', options: ['have, arrived', 'has, arrived', 'did, arrived', 'are, arriving'], correct: 0, explanation: '"Yet" = Present Perfect signal (used in negatives and questions). With "they" → "have not arrived yet".' },
      { type: 'mcq', question: '"She ate dinner." vs "She has eaten dinner." What\'s the real difference?', options: ['No difference', '"She ate" = we know when. "She has eaten" = she\'s not hungry NOW.', '"She has eaten" is more formal', '"She ate" is wrong'], correct: 1, explanation: '"She ate dinner" is a fact about the past. "She has eaten dinner" connects to NOW — she\'s full, don\'t offer her food! The result matters now.' },
      { type: 'fill', question: 'We have lived in this house ___ 2018.', options: ['for', 'since', 'from', 'ago'], correct: 1, explanation: '"Since" is used with a specific point in time (2018). "For" is used with a duration (5 years). Since 2018 = from 2018 until now.' },
      { type: 'mcq', question: '"I have just finished my test!" What does "just" tell us?', options: ['It happened a long time ago', 'It happened very recently — maybe seconds ago', 'It will happen soon', 'It happens every day'], correct: 1, explanation: '"Just" with Present Perfect means very recently — it happened moments ago and the feeling is still fresh NOW!' },
      { type: 'fill', question: '___ you ever ___ a tiger in the wild?', options: ['Have, seen', 'Has, seen', 'Did, seen', 'Were, seeing'], correct: 0, explanation: '"Ever" = Present Perfect signal. "Have you ever...?" asks about lifetime experience. With "you" → "Have you ever seen".' },
      { type: 'fill', question: 'Rohan ___ his leg. He can\'t play today.', options: ['broke', 'has broken', 'breaks', 'will break'], correct: 1, explanation: 'He broke his leg (past) and can\'t play TODAY (present result). The past action matters NOW → Present Perfect "has broken".' }
    ]
  },

  pastPerfect: {
    id: 'pastPerfect',
    title: 'Past Perfect',
    subtitle: 'The Flashback ⏪',
    icon: '⏪',
    color: '#f59e0b',
    targetStars: 10,
    examTraps: [
      {
        trap: 'Using Past Perfect when there is only a single past event without a timeline reference.',
        truth: 'Past Perfect is specifically the "past of the past". If an event happened once in the past on its own, just use Simple Past! Say "I ate lunch", NOT "I had eaten lunch" without context.'
      },
      {
        trap: 'Applying Past Perfect to the second (later) event instead of the earlier one.',
        truth: 'The event that happened FIRST always gets "had + V3". The second event takes Simple Past: "The train had left (1st) before I reached the station (2nd)".'
      },
      {
        trap: 'Saying "had did" or "had went" instead of past participle (V3).',
        truth: 'Always use past participle after had! Say "had done" (not had did), "had gone" (not had went), and "had forgotten" (not had forgot).'
      }
    ],
    lesson: {
      intro: 'You know how movies sometimes show a <strong>flashback</strong>? The Past Perfect is like that — when you\'re already in the past, and you need to go <strong>even further back</strong>! It\'s the "past of the past." 🎬',
      sections: [
        {
          title: '⏪ The "Before That" Tense',
          content: '<p><strong>Formula:</strong> had + <strong>past participle</strong></p><p>Use it when you have <strong>two past events</strong> and need to show which one happened <strong>FIRST</strong>.</p>',
          examples: [
            { text: 'When I reached the station, the train <span class="highlight">had already left</span>.' },
            { text: 'She <span class="highlight">had finished</span> her homework before she went out to play.' },
            { text: 'The movie <span class="highlight">had started</span> by the time we arrived.' }
          ],
          think: '💡 Two past events. Which happened FIRST? The FIRST one gets "had + past participle". The SECOND one uses Simple Past.'
        },
        {
          title: '📋 The Order Matters!',
          content: '<p>Event 1 (happened first) → <strong>Past Perfect</strong><br>Event 2 (happened second) → <strong>Simple Past</strong></p>',
          examples: [
            { text: 'Event 1: The bell <span class="highlight">had rung</span>. (FIRST) → Event 2: I <span class="highlight">reached</span> school. (SECOND)' },
            { text: 'Sentence: "The bell <span class="highlight">had rung</span> before I <span class="highlight">reached</span> school."' },
            { text: 'Event 1: She <span class="highlight">had studied</span> hard. (FIRST) → Event 2: She <span class="highlight">passed</span> the exam. (SECOND)' }
          ],
          think: '💡 Think of it as a TIMELINE: ←←← [had + pp] ←← [simple past] ←← NOW. Past Perfect is further back than Simple Past!'
        },
        {
          title: '🔗 Connector Words',
          content: '<p>These words help join the two events:</p>',
          examples: [
            { text: '<span class="highlight">before</span> — She had eaten before she left.' },
            { text: '<span class="highlight">after</span> — After he had washed his hands, he ate.' },
            { text: '<span class="highlight">by the time</span> — By the time I arrived, they had gone.' },
            { text: '<span class="highlight">already</span> — The show had already ended when we reached.' }
          ],
          think: '💡 "Before", "after", "by the time", "when", and "already" are your clue words for Past Perfect!'
        },
        {
          title: '🆚 Past Perfect vs Simple Past',
          content: '<p>Why not just use Simple Past for both events?</p>',
          examples: [
            { text: 'Simple Past for both: "I reached the station. The train left." (Confusing — which happened first?)' },
            { text: 'With Past Perfect: "When I reached the station, the train <span class="highlight">had left</span>." (Clear — train left BEFORE I arrived!)' }
          ],
          think: '💡 Past Perfect removes confusion! It tells the reader exactly which event came first, like adding timestamps to a story.'
        }
      ]
    },
    exercises: [
      { type: 'mcq', question: '"When I reached the station, the train had already left." Which happened FIRST?', options: ['I reached the station', 'The train left', 'Both happened at the same time', 'We can\'t tell'], correct: 1, explanation: '"Had left" = Past Perfect = happened FIRST. The train left, and THEN I reached. I was too late!' },
      { type: 'fill', question: 'She ___ already ___ dinner before her parents came home.', options: ['had, cooked', 'has, cooked', 'was, cooking', 'did, cook'], correct: 0, explanation: 'Two past events: cooking (first) and parents coming (second). First event → Past Perfect: "had cooked".' },
      { type: 'mcq', question: '"After the rain had stopped, the children went outside." Put the events in order:', options: ['Children went outside → Rain stopped', 'Rain stopped → Children went outside', 'Both happened at the same time', 'The rain never stopped'], correct: 1, explanation: '"Had stopped" = Past Perfect = happened FIRST. Rain stopped (first), then children went outside (second). The Past Perfect clarifies the order!' },
      { type: 'fill', question: 'By the time we reached the cinema, the movie ___ already ___.', options: ['had, started', 'has, started', 'was, starting', 'did, start'], correct: 0, explanation: 'Movie starting (first event) happened BEFORE we reached (second event). "By the time" is a Past Perfect clue! → "had started".' },
      { type: 'mcq', question: 'Which sentence uses Past Perfect correctly?', options: ['I had go to the market yesterday.', 'She had finished her work before she left.', 'They had playing in the park.', 'We has eaten dinner already.'], correct: 1, explanation: '"Had finished" (first event) before "she left" (second event). Past Perfect formula: had + past participle (finished). Perfect!' },
      { type: 'fill', question: 'The thief ___ ___ before the police arrived.', options: ['had, escaped', 'has, escaped', 'was, escaping', 'did, escape'], correct: 0, explanation: 'Thief escaping (first) happened BEFORE police arrived (second). First event → Past Perfect: "had escaped".' },
      { type: 'mcq', question: '"I realized I had forgotten my lunch at home." What was forgotten FIRST?', options: ['The realization', 'The lunch — it was forgotten before the realization', 'Both at the same time', 'The lunch was never forgotten'], correct: 1, explanation: '"Had forgotten" = Past Perfect = happened first. The lunch was forgotten earlier, and then later the person realized it.' },
      { type: 'fill', question: 'After Ravi ___ ___ his homework, he went to play.', options: ['had, finished', 'has, finished', 'was, finishing', 'have, finished'], correct: 0, explanation: 'Finishing homework (first) → then going to play (second). "After" + first event = Past Perfect: "had finished".' },
      { type: 'mcq', question: 'Why do we need Past Perfect when Simple Past already talks about the past?', options: ['We don\'t — they\'re the same', 'Past Perfect shows which of two past events happened FIRST', 'Past Perfect sounds more formal', 'Past Perfect is for old events only'], correct: 1, explanation: 'When you have two past events, Past Perfect tells the reader which one happened first. Without it, the order could be confusing!' },
      { type: 'fill', question: 'She ___ never ___ snow before she visited Shimla.', options: ['had, seen', 'has, seen', 'was, seeing', 'did, see'], correct: 0, explanation: 'Not seeing snow (entire life before Shimla) happened BEFORE visiting Shimla. "Never" + first past event → Past Perfect: "had never seen".' }
    ]
  },

  hyperbole: {
    id: 'hyperbole',
    title: 'Hyperbole',
    subtitle: 'Exaggeration Station 🎪',
    icon: '🎪',
    color: '#ef4444',
    targetStars: 10,
    examTraps: [
      {
        trap: 'Confusing possible high quantities with impossible hyperbole.',
        truth: '"I ate four dosas today" could easily be true! Hyperbole must be so ridiculously impossible that no one takes it literally ("I ate a mountain of dosas").'
      },
      {
        trap: 'Confusing hyperbole with lying or deceit.',
        truth: 'Hyperbole is a literary device used for humor and dramatic emphasis. Saying "I died laughing" is obvious exaggeration, not an attempt to trick anyone!'
      },
      {
        trap: 'Confusing metaphor with hyperbole.',
        truth: 'A metaphor asserts equivalence ("Her heart is gold"). Hyperbole stretches reality to a comic or extreme boundary ("She cried an entire ocean of tears").'
      }
    ],
    lesson: {
      intro: 'Have you ever been SO hungry you could eat a horse? 🐴 No? Well, that\'s <strong>HYPERBOLE</strong> (say: hy-PER-bo-lee) — making things sound WAAAY bigger, longer, worse, or better than they really are!',
      sections: [
        {
          title: '🎯 What is Hyperbole?',
          content: '<p>Hyperbole is <strong>extreme exaggeration</strong> used for <strong>emphasis or humor</strong>. Everyone knows you\'re not being literal — that\'s the point!</p>',
          examples: [
            { text: 'I\'m so hungry I could <span class="highlight">eat a horse</span>! (Not really — just very hungry!)' },
            { text: 'I\'ve told you <span class="highlight">a million times</span>! (Maybe 5 times, but it feels like a million!)' },
            { text: 'This bag weighs <span class="highlight">a ton</span>! (It\'s heavy, but not literally 1000 kg!)' }
          ],
          think: '💡 Hyperbole ≠ lying. When you say "I died laughing," everyone knows you\'re alive. It\'s exaggeration for effect!'
        },
        {
          title: '🤣 Why Do We Use Hyperbole?',
          content: '<p>Two main reasons: to make a point STRONGER, and to be FUNNY.</p>',
          examples: [
            { text: '<strong>For emphasis:</strong> "I waited <span class="highlight">forever</span> for the bus." (It felt really long!)' },
            { text: '<strong>For humor:</strong> "My grandmother is <span class="highlight">older than the hills</span>." (She\'s old, but not THAT old!)' },
            { text: '<strong>For emotion:</strong> "My heart <span class="highlight">broke into a million pieces</span>." (Very sad, but hearts don\'t literally break!)' }
          ],
          think: '💡 Without hyperbole, our speech would be boring! "I\'m hungry" vs "I\'m so hungry I could eat a whale" — which one is more fun?'
        },
        {
          title: '🔍 Spotting Hyperbole',
          content: '<p>Ask yourself: "Is this LITERALLY true?" If the answer is "no way!" — it\'s probably hyperbole.</p>',
          examples: [
            { text: '"I could <span class="highlight">sleep for a year</span>." — Can anyone really sleep for a year? No → Hyperbole!' },
            { text: '"She <span class="highlight">runs faster than the wind</span>." — No human can outrun wind → Hyperbole!' },
            { text: '"I have <span class="highlight">a mountain</span> of homework." — Homework isn\'t a mountain → Hyperbole!' }
          ],
          think: '💡 The "Really?" test: If someone says it and you think "Oh come on, really?!" — that\'s hyperbole!'
        },
        {
          title: '✍️ Creating Hyperbole',
          content: '<p>Take a normal feeling and blow it up to EXTREME size:</p>',
          examples: [
            { text: 'Normal: "I\'m tired." → Hyperbole: "I\'m so tired I could <span class="highlight">sleep for a century</span>!"' },
            { text: 'Normal: "It\'s hot." → Hyperbole: "It\'s so hot you could <span class="highlight">fry an egg on the sidewalk</span>!"' },
            { text: 'Normal: "She\'s fast." → Hyperbole: "She\'s <span class="highlight">faster than a speeding bullet</span>!"' }
          ],
          think: '💡 Recipe for hyperbole: Take any description + make it IMPOSSIBLY extreme = fun hyperbole!'
        }
      ]
    },
    exercises: [
      { type: 'mcq', question: '"I\'m so hungry I could eat a horse." Is this hyperbole?', options: ['No — some people really eat horses', 'Yes — it\'s an extreme exaggeration to show how hungry they are', 'No — it\'s a metaphor', 'Yes — but only if they\'re vegetarian'], correct: 1, explanation: 'Nobody can eat an entire horse! This is classic hyperbole — extreme exaggeration to emphasize how hungry the person feels.' },
      { type: 'mcq', question: 'Which sentence is hyperbole?', options: ['The cake was delicious.', 'I ran 5 kilometers today.', 'I have a million things to do.', 'The movie was two hours long.'], correct: 2, explanation: '"A million things" is an exaggeration — nobody literally has a million tasks. The other sentences are plain facts with no exaggeration.' },
      { type: 'mcq', question: '"This suitcase weighs a ton!" What does the speaker really mean?', options: ['The suitcase literally weighs 1000 kg', 'The suitcase is very heavy', 'The suitcase is broken', 'The suitcase needs wheels'], correct: 1, explanation: 'A ton is 1000 kg — no suitcase weighs that much! The speaker is using hyperbole to say "this is really, really heavy."' },
      { type: 'mcq', question: 'Which is NOT hyperbole?', options: ['I died laughing.', 'She cried a river of tears.', 'He ate two sandwiches for lunch.', 'I\'ve been waiting forever.'], correct: 2, explanation: 'Eating two sandwiches is perfectly normal and literal! "Died laughing", "river of tears", and "waiting forever" are all impossible exaggerations.' },
      { type: 'mcq', question: '"My teacher\'s voice could be heard from Mars." What does this mean?', options: ['The teacher is an astronaut', 'The teacher speaks very loudly', 'Mars has good speakers', 'The classroom is on Mars'], correct: 1, explanation: 'Sound can\'t travel to Mars (there\'s no air in space!). This hyperbole means the teacher has a very loud voice.' },
      { type: 'mcq', question: 'Turn this into hyperbole: "The test was hard."', options: ['The test was quite difficult.', 'The test was the hardest thing in the entire universe!', 'The test had many questions.', 'The test took one hour.'], correct: 1, explanation: '"Hardest thing in the entire universe" is extreme exaggeration — definitely hyperbole! The other options are normal statements.' },
      { type: 'mcq', question: '"Her smile was a mile wide." Is this really possible?', options: ['Yes, some people have very wide smiles', 'No — a mile-wide smile is impossible. This is hyperbole meaning she had a very big, happy smile', 'Only if she\'s very tall', 'Yes, if she stretches her face'], correct: 1, explanation: 'A mile is 1.6 km — no smile can be that wide! This hyperbole shows she had an extremely big, radiant smile.' },
      { type: 'mcq', question: 'Why do writers use hyperbole?', options: ['To confuse readers', 'To lie about facts', 'To make their writing more vivid, funny, or emphatic', 'Because they don\'t know the real numbers'], correct: 2, explanation: 'Hyperbole adds drama, humor, and emphasis. "I have tons of homework" is more expressive than "I have lots of homework." It makes writing come alive!' },
      { type: 'mcq', question: '"I\'ve told you a thousand times to clean your room!" How many times did the parent probably say it?', options: ['Exactly 1000 times', 'Maybe 5-10 times, but it feels like a lot', 'Zero times', 'More than 1000 times'], correct: 1, explanation: 'Nobody counts to exactly 1000! The parent probably said it several times, but the hyperbole emphasizes their frustration.' },
      { type: 'mcq', question: 'Match the hyperbole to its real meaning: "I could sleep for a year."', options: ['I need exactly 365 days of sleep', 'I am very tired', 'I don\'t like being awake', 'I have insomnia'], correct: 1, explanation: 'Sleeping for a year is impossible! This hyperbole simply means "I am extremely tired." The exaggeration emphasizes the tiredness.' }
    ]
  },

  // ==================== TOPIC 8: INTERROGATIVE PRONOUNS ====================
  interrogativePronouns: {
    id: 'interrogativePronouns',
    title: 'Interrogative Pronouns',
    subtitle: 'The Mystery Question Askers ❓',
    icon: '🕵️‍♀️',
    color: '#06b6d4',
    targetStars: 10,
    examTraps: [
      {
        trap: 'Mixing up "who" (doer) with "whom" (receiver), especially after words like "to", "for", or "with".',
        truth: 'Use the He / Him Trick! Answer the question in your mind: if "He/She" fits ("He won"), use WHO. If "Him/Her" fits ("You gave it to him"), use WHOM!'
      },
      {
        trap: 'Confusing "whose" (ownership) with "who\'s" (short for "who is" or "who has").',
        truth: 'Say "who is" out loud in the sentence! If "who is" makes sense ("Who is at the door?"), write WHO\'S. If you are asking who OWNS something ("Whose is this bottle?"), write WHOSE!'
      },
      {
        trap: 'Calling "which" or "whose" a pronoun when a noun sits right next to it.',
        truth: 'Pronouns stand ALONE ("Whose is this cap?"). If a noun immediately follows it ("Whose cap is this?"), it acts as an Interrogative Adjective describing the cap instead!'
      }
    ],
    lesson: {
      intro: 'Imagine walking into your classroom and finding a lost lunchbox on your bench! How do you start solving the mystery? You use an <strong>INTERROGATIVE PRONOUN</strong> — one of the 5 super question words (<strong>Who, Whom, Whose, Which, What</strong>) that sits right inside the empty chair of the missing person or thing!',
      sections: [
        {
          title: '🪑 Meet the Empty-Chair Detectives (5 Question Pronouns)',
          content: '<p>There are <strong>5 Interrogative Pronouns</strong>: <strong>Who, Whom, Whose, Which, What</strong>. Why are they called <em>pronouns</em>? Because each one sits in the empty spot where the answer noun will go!</p>',
          examples: [
            { text: '<span class="highlight">Who</span> rang the school bell? → Answer: <strong>Aarav</strong> rang the bell. ("Who" stood in for Aarav!)' },
            { text: '<span class="highlight">What</span> is inside the parcel? → Answer: <strong>A storybook</strong> is inside. ("What" stood in for the storybook!)' },
            { text: '<span class="highlight">Which</span> is your bicycle? → Answer: <strong>The blue one</strong> is mine.' }
          ],
          think: '💡 The Secret Test: Answer the question in one word. Because the question word stands in place of that noun, it works just like a pronoun!'
        },
        {
          title: '🧑 The People Team: Who vs Whom vs Whose',
          content: '<p>All three ask about people — but each plays a different role in the sentence. Use the <strong>He / Him / His Trick</strong>:</p>',
          examples: [
            { text: '<span class="highlight">Who</span> = the <strong>doer</strong> (replace with <strong>He / She</strong>): "<strong>Who</strong> baked these cookies?" → "<strong>She</strong> baked them!"' },
            { text: '<span class="highlight">Whom</span> = the <strong>receiver</strong> (replace with <strong>Him / Her</strong>, often after <em>to, for, with</em>): "With <strong>whom</strong> did you walk?" → "With <strong>him</strong>!"' },
            { text: '<span class="highlight">Whose</span> = the <strong>owner</strong> (replace with <strong>His / Hers</strong>): "I found a pencil box. <strong>Whose</strong> is this?" → "It is <strong>hers</strong>!"' }
          ],
          think: '💡 Notice the "M" in WhoM matches the "M" in HiM / TheM! If "him" fits, "whom" wins!'
        },
        {
          title: '🍨 What vs Which: Big Universe vs Small Menu',
          content: '<p>Both ask about things (and sometimes choices), so look at how many options exist:</p>',
          examples: [
            { text: '<span class="highlight">What</span> = <strong>open world</strong> (almost anything!): "<strong>What</strong> did you eat for breakfast?"' },
            { text: '<span class="highlight">Which</span> = <strong>small menu / specific group</strong>: "Here are mango, chocolate, and vanilla. <strong>Which</strong> would you like?"' },
            { text: '<span class="highlight">Which</span> can also ask about a specific group of people: "<strong>Which</strong> of the two runners arrived first?"' }
          ],
          think: '💡 Think of a restaurant: "What do you feel like eating?" (wide open!) vs "Which of these two desserts do you want?" (small menu!).'
        },
        {
          title: '🚨 Pronoun or Adjective? Check the Neighbour!',
          content: '<p>Careful! <strong>Whose, Which,</strong> and <strong>What</strong> are shape-shifters. Look right after the word:</p>',
          examples: [
            { text: '<strong>Standing ALONE</strong> (followed by a verb) = <span class="highlight">Interrogative Pronoun</span>: "<strong>Whose</strong> is that cricket bat?" / "<strong>Which</strong> tastes sweeter?"' },
            { text: '<strong>Glued before a NOUN</strong> = <em>Interrogative Adjective</em>: "<strong>Whose bat</strong> is that?" / "<strong>Which mango</strong> tastes sweeter?"' },
            { text: 'Also guard against <span class="highlight">Whose vs Who\'s</span>: "<strong>Who\'s</strong> (= Who is) cheering outside?" vs "<strong>Whose</strong> are these skates?"' }
          ],
          think: '💡 Just ask: Is a noun sitting directly next to the question word? If YES → it describes the noun (Adjective). If NO → it stands alone as a Pronoun!'
        }
      ]
    },
    exercises: [
      { type: 'fill', question: '___ won the inter-school science quiz yesterday?', options: ['Who', 'Whom', 'Whose', 'Which'], correct: 0, explanation: 'Use the He/Him trick: "He won the quiz" fits, so the subject/doer pronoun is "Who"! "Whom" is only for objects/receivers, "Whose" asks about ownership, and "Which" picks from a limited choice.' },
      { type: 'fill', question: 'With ___ did you share your tiffin during lunch break?', options: ['whom', 'who', 'whose', 'what'], correct: 0, explanation: 'After a preposition like "with", we need a receiver (object): "With him/her" → "whom"! Saying "With he" sounds wrong, which rules out "who".' },
      { type: 'fill', question: '___ of these two routes reaches the railway station faster?', options: ['Which', 'What', 'Who', 'Whom'], correct: 0, explanation: 'When choosing from a small, known set ("these two routes"), use "Which"! "What" is for wide-open, unlimited questions, while "Who/Whom" ask about people.' },
      { type: 'fill', question: 'Someone left a bright yellow umbrella by the door. ___ is it?', options: ['Whose', 'Who\'s', 'Whom', 'What'], correct: 0, explanation: 'This question asks who OWNS the umbrella, so we use the possessive pronoun "Whose"! "Who\'s" means "who is" ("Who is is it?" makes no sense).' },
      { type: 'fill', question: '___ would you like to become when you grow up?', options: ['What', 'Which', 'Whom', 'Whose'], correct: 0, explanation: 'Career dreams have an open universe of answers (doctor, pilot, scientist, artist...), so "What" fits best! "Which" is only used when choosing from a small listed menu.' },
      { type: 'fill', question: '___ are the new students sitting in the front row today?', options: ['Who', 'Whom', 'Whose', 'Which'], correct: 0, explanation: 'Answer with a pronoun: "They are the new students." Just like "who" works for "he/she", "who" also stands in for plural people ("they") as the subject.' },
      { type: 'mcq', question: 'Which sentence uses an interrogative PRONOUN (and NOT an interrogative adjective)?', options: ['Which bat did you choose for the match?', 'Which is your favourite cricket bat?', 'Whose notebook is lying on the floor?', 'What colour is your school uniform?'], correct: 1, explanation: 'In "Which is your favourite cricket bat?", "Which" stands alone before the verb "is" — so it is a true Pronoun! In the other options, a noun sits right after the word ("Which bat", "Whose notebook", "What colour"), making them Interrogative Adjectives.' },
      { type: 'mcq', question: 'Which sentence uses "whom" correctly?', options: ['Whom painted this colourful mural on the wall?', 'Whom is knocking on the staffroom door?', 'To whom did the principal hand the gold medal?', 'Whom bag got soaked in the rain?'], correct: 2, explanation: 'The principal handed the medal "to him/her" — the receiver after "to" — so "To whom" is correct! In options 1 and 2, the word is the doer ("He painted", "He is knocking"), needing "Who"; option 4 needs ownership ("Whose").' },
      { type: 'mcq', question: 'Which sentence uses "whose" as an interrogative pronoun correctly?', options: ['Whose going to bring the basketball tomorrow?', 'There are two lunchboxes here. Whose is the red one?', 'Whose teacher is cheering the loudest?', 'I wonder whose coming to the picnic.'], correct: 1, explanation: '"Whose is the red one?" asks about ownership and stands alone before the verb "is"! Options 1 and 4 actually mean "Who is" (needs "Who\'s"), while Option 3 puts the noun "teacher" right after "Whose" (an adjective, not a pronoun).' },
      { type: 'mcq', question: 'Which sentence asks an OPEN choice question rather than picking from a small menu?', options: ['Which of these three pens writes smoothest?', 'Which is heavier, the stone or the sponge?', 'What did grandma pack inside the picnic basket?', 'Which of your two cousins lives in Pune?'], correct: 2, explanation: '"What did grandma pack..." has open, unlimited possibilities (sandwiches, fruit, laddoos, juice...), so it uses "What". All three other options compare a tiny named set (three pens, stone vs sponge, two cousins), which takes "Which".' },
      { type: 'fill', question: 'You phoned someone twice before assembly. ___ did you call?', options: ['Whom', 'Who', 'Whose', 'Which'], correct: 0, explanation: 'Rearrange the statement: "You called him/her." Because the missing person is the receiver (object) of "called", the formal correct pronoun is "Whom"!' },
      { type: 'mcq', question: 'Which sentence is INCORRECT?', options: ['Who\'s baking the chocolate cake today?', 'By whom was this poem written?', 'Whose sitting on the last bench near the window?', 'Which of these library books is yours?'], correct: 2, explanation: '"Whose sitting..." is incorrect because the sentence asks "Who is sitting..." — it needs the contraction "Who\'s", not the ownership word "Whose"!' }
    ]
  },

  // ==================== TOPIC 9: ORDER OF ADJECTIVES ====================
  orderOfAdjectives: {
    id: 'orderOfAdjectives',
    title: 'Order of Adjectives',
    subtitle: 'The Adjective Train Coach Order 🚃',
    icon: '🚂',
    color: '#f97316',
    targetStars: 10,
    examTraps: [
      {
        trap: 'Putting a Colour before a Size or Age (like "a blue tiny bird" or "a brown old coat").',
        truth: 'Remember the Adjective Train! Size and Age always board BEFORE Colour. Say "a tiny blue bird" and "an old brown coat"!'
      },
      {
        trap: 'Putting your Opinion AFTER a fact (like "a wooden lovely box").',
        truth: 'Your personal Opinion ("lovely, tasty, funny, brave") ALWAYS rides right near the front — BEFORE Size, Age, Shape, Colour, Origin, or Material! Say "a lovely wooden box".'
      },
      {
        trap: 'Pulling the Material word away from the Noun ("a cotton green kurta").',
        truth: 'Think: what is the thing MADE OF? Material ("wooden, cotton, silk, brass, plastic") hugs the Noun closest at the back of the train! Say "a green cotton kurta".'
      }
    ],
    lesson: {
      intro: 'Why does <strong>"a tiny red balloon"</strong> sound completely natural, while <strong>"a red tiny balloon"</strong> feels upside-down? Because describing words follow a secret train order! Climb aboard the <strong>OSASCOMP Adjective Train</strong> — you\'ll never guess the order again!',
      sections: [
        {
          title: '🚂 Meet the Adjective Train (Memory Code: O-S-A-S-C-O-M)',
          content: '<p>When two or more adjectives ride in front of a noun, they line up in this exact train order: <strong>Opinion → Size → Age → Shape → Colour → Origin → Material (+ Noun)</strong>.</p><p>Fun Class 5 memory chant: <em>"<strong>O</strong>nly <strong>S</strong>illy <strong>A</strong>nts <strong>S</strong>ing <strong>C</strong>almly <strong>O</strong>n <strong>M</strong>ondays!"</em></p>',
          examples: [
            { text: '<strong>O</strong>pinion (what you think): <span class="highlight">lovely, tasty, cute, brilliant</span>' },
            { text: '<strong>S</strong>ize → <strong>A</strong>ge → <strong>S</strong>hape: <span class="highlight">big</span> (Size) → <span class="highlight">old</span> (Age) → <span class="highlight">round</span> (Shape)' },
            { text: '<strong>C</strong>olour → <strong>O</strong>rigin → <strong>M</strong>aterial: <span class="highlight">golden</span> (Colour) → <span class="highlight">Indian</span> (Origin) → <span class="highlight">brass</span> (Material) + <strong>lamp</strong>!' }
          ],
          think: '💡 The Big Secret: Adjectives go from MOST personal (your opinion!) to MOST permanent (what material the object is built out of right next to the noun!).'
        },
        {
          title: '🎒 Front Coaches (1–4): Opinion, Size, Age, Shape',
          content: '<p>Let\'s test the front half of the train! First share how you feel (<strong>Opinion</strong>), then measure it (<strong>Size</strong>), check its birthday (<strong>Age</strong>), and trace its outline (<strong>Shape</strong>).</p>',
          examples: [
            { text: '"Grandma has a <span class="highlight">lovely little old round</span> clock." (Opinion → Size → Age → Shape + noun)' },
            { text: '"We saw a <span class="highlight">huge flat</span> rock near the waterfall." (Size → Shape + noun)' },
            { text: '"Meera wrote in a <span class="highlight">neat new square</span> notebook." (Opinion → Age → Shape + noun)' }
          ],
          think: '💡 Ask yourself: "Can people argue about it?" If yes ("lovely, funny, delicious"), it is an Opinion — put it FIRST!'
        },
        {
          title: '🎨 Back Coaches (5–7): Colour, Origin, Material',
          content: '<p>The back coaches tell the facts locked into the object itself: <strong>Colour</strong> (paint/shade) → <strong>Origin</strong> (where it came from) → <strong>Material</strong> (what it is made of) + <strong>Noun</strong>!</p>',
          examples: [
            { text: '"Dad wears a <span class="highlight">white Indian cotton</span> kurta." (Colour → Origin → Material + noun)' },
            { text: '"Rohan drinks milk from a <span class="highlight">blue ceramic</span> mug." (Colour → Material + noun)' },
            { text: '"She unpacked a <span class="highlight">shiny red Japanese</span> toy train." (Opinion → Colour → Origin + noun)' }
          ],
          think: '💡 Picture making a shirt: first it is Cotton (Material, glued to "shirt"), maybe woven in India (Origin), and dyed White (Colour). Work backwards from the noun!'
        },
        {
          title: '🔢 Engine Spot: Numbers Go First! (+ Comma Check)',
          content: '<p>Where do counting numbers (<strong>two, three, five</strong>) or words like <strong>some / several</strong> go? Right at the very front — like the train engine pulling every adjective behind it!</p>',
          examples: [
            { text: '"<span class="highlight">Three cute tiny brown</span> puppies chased the ball." (Number → Opinion → Size → Colour)' },
            { text: '"We bought <span class="highlight">two fresh green</span> apples." (Number → Age/Opinion → Colour)' },
            { text: '<strong>No comma clutter:</strong> Different coach types ("tiny red cotton bag") usually glide together cleanly WITHOUT commas!' }
          ],
          think: '💡 Always put the number FIRST before Opinion, and check that the noun\'s Material stays touching the noun at the very end!'
        }
      ]
    },
    exercises: [
      { type: 'fill', question: 'Riya adopted a ___ puppy from the animal shelter.', options: ['small brown', 'brown small', 'brown tiny', 'golden big'], correct: 0, explanation: 'Size comes BEFORE Colour on the Adjective Train! "Small" (Size) goes in front of "brown" (Colour) → "a small brown puppy". All other options put Colour before Size!' },
      { type: 'fill', question: 'Grandma baked a ___ cake for my eleventh birthday.', options: ['delicious round', 'round delicious', 'chocolate delicious', 'huge delicious'], correct: 0, explanation: 'Opinion ALWAYS leads the facts! "Delicious" (Opinion) comes before "round" (Shape) and before Size ("huge") or Material/flavour ("chocolate").' },
      { type: 'fill', question: 'We spotted ___ rabbits nibbling fresh carrots in the garden.', options: ['two cute white', 'cute two white', 'white two cute', 'cute white two'], correct: 0, explanation: 'Numbers sit at the engine front ("two"), followed by Opinion ("cute"), and then Colour ("white") → "two cute white rabbits"!' },
      { type: 'fill', question: 'Our class visited an ___ temple during the heritage walk.', options: ['ancient Indian stone', 'Indian ancient stone', 'stone ancient Indian', 'ancient stone Indian'], correct: 0, explanation: 'Match the back coaches: Age ("ancient") → Origin ("Indian") → Material ("stone") + Noun ("temple"). Material always stays closest to the noun!' },
      { type: 'fill', question: 'Arjun packed all his textbooks inside a ___ backpack.', options: ['brand-new blue canvas', 'blue brand-new canvas', 'canvas blue brand-new', 'blue canvas brand-new'], correct: 0, explanation: 'Age ("brand-new") → Colour ("blue") → Material ("canvas") + "backpack"! Putting Colour or Material ahead of Age breaks the natural train order.' },
      { type: 'fill', question: 'Father displayed the science trophy on a ___ shelf.', options: ['lovely square wooden', 'square lovely wooden', 'wooden lovely square', 'lovely wooden square'], correct: 0, explanation: 'Opinion ("lovely") → Shape ("square") → Material ("wooden") + "shelf". Opinion comes first and Material hugs the noun!' },
      { type: 'mcq', question: 'Which sentence puts the adjectives in the CORRECT order?', options: ['She wore a cotton pink pretty frock.', 'She wore a pink cotton pretty frock.', 'She wore a pretty pink cotton frock.', 'She wore a pretty cotton pink frock.'], correct: 2, explanation: '"Pretty pink cotton frock" follows Opinion ("pretty") → Colour ("pink") → Material ("cotton") + frock! All other choices swap Material or Colour ahead of Opinion or split Material from the noun.' },
      { type: 'mcq', question: 'Which sentence is WRONG because the adjectives are in the wrong order?', options: ['I found an old silver coin under the rug.', 'He carried a plastic heavy red bucket.', 'Maya gave me two sweet juicy mangoes.', 'Look at that tiny black beetle on the leaf!'], correct: 1, explanation: '"A plastic heavy red bucket" breaks the train order because Material ("plastic") is stuck at the front! It should be "a heavy red plastic bucket" (Size/Weight → Colour → Material).' },
      { type: 'mcq', question: 'In "a huge ancient round brass bell", what is the order of the four adjectives?', options: ['Shape → Colour → Age → Material', 'Size → Age → Shape → Material', 'Opinion → Size → Origin → Material', 'Age → Size → Material → Shape'], correct: 1, explanation: '"Huge" = Size, "ancient" = Age, "round" = Shape, and "brass" = Material! That matches S-A-S-M cleanly.' },
      { type: 'mcq', question: 'In the phrase "three tall young Japanese players", where does the number "three" belong?', options: ['Right before the noun "players"', 'Between "tall" and "Japanese"', 'Right at the front before the Size adjective "tall"', 'After the Age adjective "young"'], correct: 2, explanation: 'Counting numbers always pull the Adjective Train right at the front, before Opinion, Size, and Age ("three tall young Japanese players").' },
      { type: 'mcq', question: 'Which phrase correctly follows Opinion → Size → Colour?', options: ['a yellow charming tiny canary', 'a tiny yellow charming canary', 'a charming yellow tiny canary', 'a charming tiny yellow canary'], correct: 3, explanation: '"Charming" (Opinion) → "tiny" (Size) → "yellow" (Colour) + "canary"! Opinion leads, Size follows, and Colour rides third.' },
      { type: 'mcq', question: 'Which type of adjective stays CLOSEST to the noun at the end of the chain?', options: ['Opinion (like lovely or tasty)', 'Size (like giant or tiny)', 'Colour (like green or purple)', 'Material (like wooden, cotton, or glass)'], correct: 3, explanation: 'Material is what the object is actually made of ("wooden table", "cotton shirt", "glass jar"), so it stays hugged closest right in front of the noun!' }
    ]
  },

  // ==================== TOPIC 10: PLURAL POSSESSIVES ====================
  pluralPossessives: {
    id: 'pluralPossessives',
    title: 'Plural Possessives',
    subtitle: 'The Owner Tag Detective (\'s vs s\') 🏷️',
    icon: '🏷️',
    color: '#ec4899',
    targetStars: 10,
    examTraps: [
      {
        trap: 'Putting the apostrophe AFTER -s on irregular plurals like "childrens\'" or "mens\'".',
        truth: 'First spell the full plural word! "Children", "men", "women", and "mice" do NOT end in -s — so add \'s at the end: children\'s, men\'s, women\'s, mice\'s!'
      },
      {
        trap: 'Writing "boys\'s" or putting the apostrophe before s ("boy\'s") when talking about MANY boys.',
        truth: 'Check how many owners! One boy → "boy\'s". Many boys (plural word "boys" already ends in -s!) → hang ONLY an apostrophe at the end: "boys\'".'
      },
      {
        trap: 'Adding an apostrophe to plain plural nouns that do NOT own anything (like "Five dog\'s ran").',
        truth: 'Ask: "Does this noun OWN something right next to it?" If NO, never invite an apostrophe! Write plain plural: "Five dogs ran."'
      }
    ],
    lesson: {
      intro: 'Whose boots are in the locker room — ONE player\'s, or ALL the boys\'? Moving one tiny apostrophe changes the whole picture! Meet the <strong>2-Step Owner Tag Trick</strong> so you never mix up <strong>\'s</strong> and <strong>s\'</strong> again.',
      sections: [
        {
          title: '🏷️ Step 1: Spell the FULL Owner Word First!',
          content: '<p>Before touching the apostrophe key, ask two questions: <strong>Who is the owner?</strong> and <strong>Is there ONE owner or MANY owners?</strong> Spell that exact word completely first!</p>',
          examples: [
            { text: '<strong>One girl</strong> owns a diary → spell <span class="highlight">girl</span> → add <strong>\'s</strong> → "the <strong>girl\'s</strong> diary".' },
            { text: '<strong>Many girls</strong> share a hostel → spell <span class="highlight">girls</span> → already ends in <strong>s</strong> → add <strong>\'</strong> → "the <strong>girls\'</strong> hostel".' },
            { text: 'Look at the difference: "my <span class="highlight">teacher\'s</span> desk" (1 teacher) vs "the <span class="highlight">teachers\'</span> staffroom" (all the teachers!).' }
          ],
          think: '💡 Golden Rule: Everything BEFORE the apostrophe tells you WHO owns it! If the letters before the apostrophe say "girl", there is 1 girl; if they say "girls", there are many!'
        },
        {
          title: '✂️ Regular Plurals Ending in -s: Just Hang the Apostrophe (\')',
          content: '<p>When a plural noun already ends in <strong>-s</strong> or <strong>-es</strong> (like <em>boys, birds, parents, babies, classes</em>), we avoid noisy double-s buzzes — just attach a single <strong>apostrophe (\')</strong> right after the <strong>s</strong>!</p>',
          examples: [
            { text: 'dogs → <span class="highlight">the dogs\' kennels</span> (many dogs share kennels)' },
            { text: 'babies → <span class="highlight">the babies\' toys</span> (NOT "babie\'s"! First spell "babies", then add \')' },
            { text: 'students → <span class="highlight">the students\' notebooks</span>' }
          ],
          think: '💡 Remember: Spell "ladies" completely BEFORE placing the mark → ladies\'. Never chop off the "s"!'
        },
        {
          title: '🦸 Irregular Plurals (No -s!): Always Add \'s',
          content: '<p>Some plurals transform completely without adding <strong>-s</strong> (<strong>children, men, women, mice, geese, sheep, people</strong>). Because they do NOT end in <strong>-s</strong>, they act just like singular words and take <strong>\'s</strong>!</p>',
          examples: [
            { text: 'children → <span class="highlight">the children\'s park</span> (NEVER "childrens\'" ❌)' },
            { text: 'women → <span class="highlight">the women\'s marathon</span>' },
            { text: 'mice → <span class="highlight">the mice\'s tiny footprints</span> | geese → <span class="highlight">the geese\'s honking</span>' }
          ],
          think: '💡 Check the last letter of the plural word: if there is NO "s" at the end ("children", "people"), it NEEDS "\'s"!'
        },
        {
          title: '⚠️ Two Sneaky Apostrophe Traps: Plain Plurals & Its/It\'s',
          content: '<p>Examiners love putting apostrophes where there is NO ownership at all — watch out for these two traps:</p>',
          examples: [
            { text: '<strong>Plain plural ≠ possessive:</strong> "Ten <span class="highlight">monkeys</span> jumped on the roof." (No ownership → ZERO apostrophes!)' },
            { text: '<span class="highlight">Its</span> = belonging to it: "The cat licked <strong>its</strong> paws."' },
            { text: '<span class="highlight">It\'s</span> = short for <strong>it is / it has</strong>: "<strong>It\'s</strong> raining outside!"' }
          ],
          think: '💡 Ask two checks: (1) What does it OWN? Nothing → no apostrophe! (2) Can I swap it with "it is"? Yes → write "it\'s"; No → write "its"!'
        }
      ]
    },
    exercises: [
      { type: 'fill', question: 'The mall opened a bright new ___ play zone on the second floor.', options: ['children\'s', 'childrens\'', 'childrens\'s', 'children'], correct: 0, explanation: '"Children" is already plural and does NOT end in -s, so we add \'s → "children\'s"! "Childrens\'" is wrong because "childrens" isn\'t an English word.' },
      { type: 'fill', question: 'All twelve football players left their muddy boots in the ___ locker room.', options: ['boys\'', 'boy\'s', 'boys\'s', 'boys'], correct: 0, explanation: 'All twelve players share the locker room (plural!), and "boys" already ends in -s — so simply add an apostrophe after the s → "boys\'"! "Boy\'s" means just one boy.' },
      { type: 'fill', question: 'Please submit the class attendance registers inside the ___ staffroom.', options: ['teachers\'', 'teacher\'s', 'teachers\'s', 'teachers'], correct: 0, explanation: 'A staffroom belongs to ALL the teachers (plural). Spell "teachers" + hang \' after the s → "teachers\'"!' },
      { type: 'fill', question: 'The Indian ___ cricket team celebrated their thrilling World Cup victory.', options: ['women\'s', 'womens\'', 'woman\'s', 'womans\''], correct: 0, explanation: 'A cricket team has many women! "Women" is an irregular plural without an -s at the end, so it takes \'s → "women\'s".' },
      { type: 'fill', question: 'My mother picked out a blue leather handbag from the ___ section.', options: ['ladies\'', 'lady\'s', 'ladie\'s', 'ladiess\''], correct: 0, explanation: 'Step 1: Spell the full plural of "lady" → "ladies". Step 2: Because "ladies" already ends in -s, add only the apostrophe after -s → "ladies\'"!' },
      { type: 'fill', question: 'Those tiny footprints near the biscuit tin look like ___ tracks.', options: ['mice\'s', 'mices\'', 'mouse\'s', 'mices'], correct: 0, explanation: 'The plural of "mouse" is "mice" (irregular plural with no -s). Add \'s directly to "mice" → "mice\'s"!' },
      { type: 'mcq', question: 'Which sentence shows that a garden belongs to MANY girls?', options: ['We watered the flowers in the girl\'s garden.', 'We watered the flowers in the girls\' garden.', 'We watered the flowers in the girls garden.', 'We watered the flowers in the girls\'s garden.'], correct: 1, explanation: '"The girls\' garden" has the full plural "girls" BEFORE the apostrophe, showing multiple owners! "Girl\'s" means only one girl, and "girls" without an apostrophe forgets the owner mark.' },
      { type: 'mcq', question: 'Which sentence uses a plural possessive apostrophe INCORRECTLY?', options: ['The puppies\' baskets were lined with warm blankets.', 'The horses\' stable needs fresh hay tonight.', 'Five puppy\'s chased a red rubber ball across the lawn.', 'The parents\' meeting starts at nine in the morning.'], correct: 2, explanation: '"Five puppy\'s chased..." is WRONG! Here "puppies" aren\'t owning anything — they are just multiple puppies doing the action, so it should be the plain plural "Five puppies chased..." with no apostrophe!' },
      { type: 'mcq', question: 'Which sentence correctly uses an irregular plural possessive?', options: ['Please wait near the mens\' jacket counter.', 'The geese\'s loud honking woke up the whole farmhouse.', 'All the childrens\' paintings hung along the corridor.', 'Look at the sheeps\' soft wool coats!'], correct: 1, explanation: 'Irregular plurals without -s ("geese", "men", "children", "sheep") take \'s! So "geese\'s" is right, whereas "mens\'", "childrens\'", and "sheeps\'" wrongly put s\' on irregular plurals.' },
      { type: 'mcq', question: '"The happy monkeys wagged their long tails." Should there be an apostrophe in "monkeys" or "tails"?', options: ['Yes — write monkey\'s because they own tails', 'Yes — write tails\' at the end of the sentence', 'Yes — write monkeys\' before wagged', 'No — both are plain plural nouns, so neither needs an apostrophe'], correct: 3, explanation: 'Neither noun is placed in front of an owned item ("monkeys" is the subject doing the wagging, and "tails" is the object). Plain plurals never take apostrophes!' },
      { type: 'mcq', question: 'How do you write: (1) a notebook belonging to ONE student, and (2) a library belonging to MANY students?', options: ['student\'s notebook; students\' library', 'students\' notebook; student\'s library', 'students notebook; students\'s library', 'student\'s notebook; student\'s library'], correct: 0, explanation: 'One student → "student\'s" (singular + \'s). Many students → "students\'" (full plural ending in -s + \'). Check what sits BEFORE the apostrophe!' },
      { type: 'mcq', question: 'Which sentence correctly uses "its" and "it\'s"?', options: ['The puppy wagged it\'s tail because its happy.', 'The puppy wagged its tail because it\'s happy.', 'The puppy wagged its\' tail because its happy.', 'The puppy wagged it\'s tail because it\'s happy.'], correct: 1, explanation: '"Its tail" = the tail belonging to the puppy (possessive, NO apostrophe!). "It\'s happy" = "It is happy" (contraction with apostrophe!). And "its\'" is never a real word.' }
    ]
  },

  // ==================== TOPIC 11: MODAL VERBS ====================
  modalVerbs: {
    id: 'modalVerbs',
    title: 'Modal Verbs',
    subtitle: 'The Mood & Helper Boosters 🎯',
    icon: '⚡',
    color: '#22c55e',
    targetStars: 10,
    examTraps: [
      {
        trap: 'Adding "-s", "-ed", "-ing", or "to" around a modal verb (like "He cans swim" or "She must to study").',
        truth: 'Remember the Modal Golden Rule! Modals are unchanging helpers: NEVER add "-s" to the modal ("he can", NOT "he cans"), and keep the main verb completely plain with NO "to" and NO "-s/-ed" ("must study", NOT "must to study" or "can swims")!'
      },
      {
        trap: 'Mixing up friendly advice ("should") with a strict, compulsory rule ("must").',
        truth: 'Ask: "Can I skip this?" Good advice for health or manners = SHOULD ("You should brush twice"). A strict law or safety command = MUST ("Riders must wear helmets").'
      },
      {
        trap: 'Using "could" only for past ability and forgetting it makes requests extra polite.',
        truth: '"Could" works in TWO places: (1) Past ability ("When I was five, I could ride a tricycle") and (2) Polite requests right now ("Could you please pass the ruler?").'
      }
    ],
    lesson: {
      intro: 'Every action verb tells us <em>what</em> happens (run, read, wait). But what if you want to show <strong>ability, polite permission, possibility, smart advice, or a strict rule</strong>? Plug in a <strong>MODAL VERB</strong> (<strong>can, could, may, might, must, should, will, would</strong>) like a mood booster!',
      sections: [
        {
          title: '⚡ What Is a Modal Verb? (+ The Modal Golden Rule!)',
          content: '<p>Modal verbs sit right BEFORE the main action verb to show the speaker\'s mood or attitude. And they obey ONE unbreakable <strong>Golden Rule</strong>: <em>Modals stay plain, and the verb after them stays plain too!</em></p>',
          examples: [
            { text: '<strong>Formula:</strong> Subject + <span class="highlight">Modal</span> + <strong>Plain Base Verb</strong> (no -s, no -ed, no "to"!)' },
            { text: '✅ She <span class="highlight">can play</span> the flute. (❌ NEVER "She cans play", ❌ NEVER "She can plays"!)' },
            { text: '✅ Everyone <span class="highlight">must follow</span> queue rules. (❌ NEVER "must to follow"!)' }
          ],
          think: '💡 Check for two traps fast: (1) Did someone stick "-s" on the modal? (2) Did someone sneak "to", "-s", or "-ed" onto the verb right after it?'
        },
        {
          title: '💪 Ability & Polite Permission: Can, Could, May',
          content: '<p>Choosing between <strong>can, could,</strong> and <strong>may</strong> depends on ability vs politeness:</p>',
          examples: [
            { text: '<span class="highlight">Can</span> = <strong>ability right now</strong> (or casual permission with friends): "Dolphins <strong>can</strong> swim fast."' },
            { text: '<span class="highlight">Could</span> = <strong>past ability</strong> ("At age four, I <strong>could</strong> tie my shoelaces") OR <strong>polite request</strong> ("<strong>Could</strong> you help me carry these charts?").' },
            { text: '<span class="highlight">May</span> = <strong>formal polite permission</strong> with teachers/elders: "<strong>May</strong> I enter the classroom, Ma\'am?"' }
          ],
          think: '💡 Remember classroom manners: speaking to a teacher or principal? "May I..." or "Could you please..." sounds extra respectful!'
        },
        {
          title: '🧭 Smart Advice vs Strict Duty: Should vs Must',
          content: '<p>Both tell someone what to do — look at how strong the rule is:</p>',
          examples: [
            { text: '<span class="highlight">Should</span> = <strong>wise advice / good habit</strong>: "You <strong>should</strong> drink plenty of water in summer."' },
            { text: '<span class="highlight">Must</span> = <strong>strict rule / duty / strong necessity</strong>: "All vehicles <strong>must</strong> stop at the red signal."' },
            { text: '<span class="highlight">Must not (mustn\'t)</span> = forbidden rule: "You <strong>must not</strong> run inside the science lab."' }
          ],
          think: '💡 Ask: "Is it helpful advice or a non-negotiable safety/school rule?" Advice → SHOULD. Must-obey rule → MUST!'
        },
        {
          title: '🌤️ Possibility, Promises & Offers: Might, May, Will, Would',
          content: '<p>Watch how modals look into the future or express uncertainty:</p>',
          examples: [
            { text: '<span class="highlight">May / Might</span> = <strong>possibility (maybe!)</strong>: "Take a raincoat — it <strong>might</strong> drizzle this evening."' },
            { text: '<span class="highlight">Will</span> = <strong>promise or definite future plan</strong>: "I <strong>will</strong> finish my geography map before dinner."' },
            { text: '<span class="highlight">Would</span> = <strong>courteous offer or polite wish</strong>: "<strong>Would</strong> you like a glass of fresh nimbu pani?"' }
          ],
          think: '💡 Seeing dark clouds without being 100% sure? Pick "might/may" (possibility), NOT "must" or "will"!'
        }
      ]
    },
    exercises: [
      { type: 'fill', question: '___ I sharpen my pencil at the dustbin, Ma\'am?', options: ['May', 'Must', 'Will', 'Might'], correct: 0, explanation: 'Asking formal polite permission from a teacher calls for "May I..."! "Must" gives a command, "Will" asks about future prediction, and "Might" is for possibility.' },
      { type: 'fill', question: 'Every driver ___ stop completely when the traffic signal turns red.', options: ['must', 'might', 'could', 'would'], correct: 0, explanation: 'Stopping at a red light is a strict, compulsory safety law — not optional! That strong obligation requires "must".' },
      { type: 'fill', question: 'You look tired after practice; you ___ get a good night\'s sleep.', options: ['should', 'mustn\'t', 'may', 'would'], correct: 0, explanation: 'This is warm, helpful advice ("get a good night\'s sleep"), so "should" fits best! "Mustn\'t" means forbidden, "may" is permission/chance, and "would" doesn\'t express advice.' },
      { type: 'fill', question: 'Pack an umbrella just in case — those grey clouds mean it ___ rain later.', options: ['might', 'must', 'should', 'can\'t'], correct: 0, explanation: 'Weather with grey clouds is uncertain ("maybe"), so "might" expresses possibility cleanly! "Must" would mean a command or certainty, and "should" is advice.' },
      { type: 'fill', question: 'When my grandfather was ten years old, he ___ swim across the wide pond easily.', options: ['could', 'can', 'may', 'must'], correct: 0, explanation: 'Notice the past clue "When my grandfather was ten years old"! Past ability uses "could" (not "can", which is present ability).' },
      { type: 'fill', question: 'A cheetah ___ sprint faster than almost any other animal on land.', options: ['can', 'mightn\'t', 'would', 'should'], correct: 0, explanation: 'Cheering on a cheetah\'s real-world natural ability right now takes "can"!' },
      { type: 'mcq', question: 'Which sentence obeys the Modal Golden Rule?', options: ['Rohan cans solve tricky maths puzzles fast.', 'Rohan can solves tricky maths puzzles fast.', 'Rohan can to solve tricky maths puzzles fast.', 'Rohan can solve tricky maths puzzles fast.'], correct: 3, explanation: 'After any modal ("can"), keep both the modal AND the main verb completely plain ("can solve")! Adding "-s" to the modal ("cans"), "-s" to the verb ("solves"), or "to" ("can to solve") breaks the Golden Rule.' },
      { type: 'mcq', question: 'Which sentence makes the most POLITE request to a classmate or librarian?', options: ['Must you give me that atlas right now!', 'Could you please pass me the atlas?', 'You might give me the atlas.', 'Should you pass me the atlas?'], correct: 1, explanation: '"Could you please..." is the classic polite way to ask for help or an item! "Must" sounds bossy/demanding, and "might/should" do not fit a polite request here.' },
      { type: 'mcq', question: 'Which sentence shows an urgent RULE or safety duty rather than gentle advice?', options: ['You should read a storybook before bed.', 'Passengers must fasten their seatbelts during take-off.', 'You might try the green mango chutney.', 'We could plant marigolds along the fence.'], correct: 1, explanation: 'Fastening seatbelts during take-off is a strict safety requirement ("must"). The others express gentle advice ("should"), a suggestion ("might"), or a possibility ("could").' },
      { type: 'mcq', question: 'Which sentence shows PAST ability?', options: ['Aarav can juggle three oranges today.', 'May I borrow your compass for a minute?', 'Meera could read thick storybooks before she turned eight.', 'It might snow in Shimla tomorrow night.'], correct: 2, explanation: '"Before she turned eight" points to the past, and "could read" expresses ability Meera had back then! Option 1 is present ability ("can"), Option 2 is permission ("may"), and Option 4 is future possibility ("might").' },
      { type: 'mcq', question: 'Which sentence is INCORRECT?', options: ['We should never waste clean drinking water.', 'My sister must to finish her science chart tonight.', 'Would you like another piece of watermelon?', 'All students will assemble in the courtyard at 8 a.m.'], correct: 1, explanation: '"My sister must to finish..." breaks the Modal Golden Rule! Never place "to" between a modal ("must") and its main verb — write "must finish" instead.' },
      { type: 'mcq', question: 'Which sentence uses "would" as a polite offer?', options: ['Would you like an extra glass of cold lemonade?', 'She would rather stay in class.', 'Birds can fly thousands of kilometres south.', 'You must wash your hands before eating lunch.'], correct: 0, explanation: '"Would you like..." is a warm, courteous way to offer food or help to someone!' }
    ]
  }
};
