/* ==========================================================
   HINDI VYAKARAN — Kaal Aur Uske Bhed (काल व उसके भेद / Tenses)
   Class 5 CBSE (Ages 10-11) — Thinking & Time-Machine Clues
   Zero External Dependencies | Pure Vanilla ES6
   ========================================================== */

(typeof window !== 'undefined' ? window : this).KAAL_TYPES_DATA = [
  {
    id: 'past',
    num: 1,
    nameHi: 'भूतकाल',
    nameEn: 'Past Tense',
    icon: '🕰️',
    themeClass: 'card-proper',
    defHi: 'क्रिया के जिस रूप से कार्य के <strong>बीत चुके समय (Past Time)</strong> में पूरा होने का बोध होता है, उसे <strong>भूतकाल</strong> कहते हैं।',
    defEn: 'Shows that an action already happened and finished in the past.',
    clueHi: 'वाक्य के अंत में प्रायः <strong>था, थे, थी, या, ये, यी, आ, ई, ए, रहा था, चुका था</strong> आते हैं। समय शब्द: <em>बीता हुआ कल, पहले, पिछले साल</em>।',
    clueEn: 'Look for endings like था/थे/थी, -आ/-ई/-ए, or रहा था, and past clue words like "कल" (yesterday).',
    examples: [
      'कल बारिश आई थी।',
      'राम ने नया पाठ पढ़ा।',
      'हम पिछले साल शिमला गए थे।',
      'बच्चे मैदान में खेल रहे थे।',
      'दादी ने मीठी खीर बनाई।'
    ],
    trapHi: '⚠️ <strong>परीक्षा सावधानी:</strong> ‘कल’ शब्द दोनों में आता है! यदि क्रिया में ‘था/गया/आया’ है ➔ भूतकाल। ‘कल स्कूल बंद रहेगा’ में ‘गा’ है, इसलिए वह भविष्यत् है!',
    trapEn: 'Notice the verb ending with "कल": आए/था = Past, आएगा/रहेगा = Future.'
  },
  {
    id: 'present',
    num: 2,
    nameHi: 'वर्तमानकाल',
    nameEn: 'Present Tense',
    icon: '⏱️',
    themeClass: 'card-common',
    defHi: 'क्रिया के जिस रूप से कार्य के <strong>अभी चल रहे समय (Present Time)</strong> में होने या <strong>रोज़ की आदत व सच्चाई</strong> का बोध होता है, उसे <strong>वर्तमानकाल</strong> कहते हैं।',
    defEn: 'Shows an action happening right now, or a daily habit / universal fact.',
    clueHi: 'वाक्य के अंत में प्रायः <strong>है, हैं, हूँ, ता है, ती है, ते हैं, रहा है, रही है, रहे हैं</strong> आते हैं। समय शब्द: <em>अभी, आज, प्रतिदिन</em>।',
    clueEn: 'Look for endings like है/हैं/हूँ, ता है/ती है/ते हैं, or रहा है/रही है, and daily truths.',
    examples: [
      'मीरा अभी चित्र बना रही है।',
      'सूरज पूरब दिशा से निकलता है।',
      'मैं प्रतिदिन समय पर विद्यालय जाता हूँ।',
      'पक्षी आकाश में उड़ रहे हैं।',
      'गाय हमें मीठा दूध देती है।'
    ],
    trapHi: '⚠️ <strong>परीक्षा सावधानी:</strong> सदा सत्य रहने वाली बातें (जैसे ‘पृथ्वी घूमती है’) और रोज़ की आदतें (‘मैं रोज़ पढ़ता हूँ’) हमेशा वर्तमानकाल में होती हैं!',
    trapEn: 'Universal truths and daily habits always stay in Present Tense (ता है / ती है).'
  },
  {
    id: 'future',
    num: 3,
    nameHi: 'भविष्यत् काल',
    nameEn: 'Future Tense',
    icon: '🚀',
    themeClass: 'card-material',
    defHi: 'क्रिया के जिस रूप से कार्य के <strong>आने वाले समय (Future Time)</strong> में होने का बोध होता है, उसे <strong>भविष्यत् काल</strong> कहते हैं।',
    defEn: 'Shows that an action has not started yet and will take place in the future.',
    clueHi: 'क्रिया के अंत में प्रायः <strong>गा, गे, गी, एगा, एगी, एँगे, ऊँगा</strong> आते हैं। समय शब्द: <em>आने वाला कल, अगले सप्ताह, शाम को</em>।',
    clueEn: 'Spot the "-गा / -गे / -गी" ending on the verb and future clues like अगले साल / कल.',
    examples: [
      'हम कल चिड़ियाघर देखने जाएँगे।',
      'राधा परीक्षा में प्रथम आएगी।',
      'मैं शाम को फुटबॉल खेलूँगा।',
      'पिताजी अगले महीने दिल्ली जाएंगे।',
      'शीतल अपनी सहेली को पत्र लिखेगी।'
    ],
    trapHi: '⚠️ <strong>परीक्षा सावधानी:</strong> वाक्य में ‘शायद’ या ‘कल’ होने से तुरंत उत्तर न चुनें — अंतिम शब्द पर ‘गा/गे/गी’ की जाँच अवश्य करें (जैसे ‘शायद आज वर्षा होगी’ ➔ भविष्यत् काल)!',
    trapEn: 'Even with "शायद" (maybe), if the verb ends in -गा/-गे/-गी ("होगी"), it is Future Tense.'
  }
];

(typeof window !== 'undefined' ? window : this).KAAL_TRANSFORM_DATA = [
  {
    root: 'पढ़ना (To Read)',
    category: 'school',
    en: 'Rohan reads a book.',
    past: 'रोहन ने पुस्तक <strong>पढ़ी</strong>। / पढ़ रहा था।',
    present: 'रोहन पुस्तक <strong>पढ़ता है</strong> / पढ़ रहा है।',
    future: 'रोहन पुस्तक <strong>पढ़ेगा</strong>।'
  },
  {
    root: 'लिखना (To Write)',
    category: 'school',
    en: 'Meera writes a poem.',
    past: 'मीरा ने सुंदर कविता <strong>लिखी</strong>।',
    present: 'मीरा सुंदर कविता <strong>लिख रही है</strong>।',
    future: 'मीरा सुंदर कविता <strong>लिखेगी</strong>।'
  },
  {
    root: 'खेलना (To Play)',
    category: 'school',
    en: 'The children play cricket in the playground.',
    past: 'बच्चों ने मैदान में क्रिकेट <strong>खेला</strong>।',
    present: 'बच्चे मैदान में क्रिकेट <strong>खेलते हैं</strong>।',
    future: 'बच्चे मैदान में क्रिकेट <strong>खेलेंगे</strong>।'
  },
  {
    root: 'जाना (To Go)',
    category: 'home',
    en: 'Grandma goes to the temple.',
    past: 'दादीजी सुबह मंदिर <strong>गई थीं</strong>।',
    present: 'दादीजी सुबह मंदिर <strong>जाती हैं</strong>।',
    future: 'दादीजी कल सुबह मंदिर <strong>जाएँगी</strong>।'
  },
  {
    root: 'खाना (To Eat)',
    category: 'home',
    en: 'Aarav eats sweet mango.',
    past: 'आरव ने कल मीठा आम <strong>खाया था</strong>।',
    present: 'आरव अभी मीठा आम <strong>खा रहा है</strong>।',
    future: 'आरव शाम को मीठा आम <strong>खाएगा</strong>।'
  },
  {
    root: 'बनाना (To Make)',
    category: 'home',
    en: 'Mother cooks warm halwa.',
    past: 'माँ ने गरम हलवा <strong>बनाया</strong>।',
    present: 'माँ गरम हलवा <strong>बना रही हैं</strong>।',
    future: 'माँ त्योहार पर गरम हलवा <strong>बनाएँगी</strong>।'
  },
  {
    root: 'बरसना (To Rain)',
    category: 'nature',
    en: 'Dark clouds pour rain.',
    past: 'कल रात तेज़ बारिश <strong>बरसी थी</strong>।',
    present: 'आसमान से तेज़ बारिश <strong>बरस रही है</strong>।',
    future: 'शाम को तेज़ बारिश <strong>बरसेगी</strong>।'
  },
  {
    root: 'उगना (To Rise)',
    category: 'nature',
    en: 'The bright sun rises in the east.',
    past: 'सुबह सूरज जल्दी <strong>उगा था</strong>।',
    present: 'सूरज पूरब में <strong>उगता है</strong>।',
    future: 'कल सुबह सूरज समय पर <strong>उगेगा</strong>।'
  },
  {
    root: 'गाना (To Sing)',
    category: 'school',
    en: 'Students sing the national anthem.',
    past: 'विद्यार्थियों ने सभा में गीत <strong>गाया</strong>।',
    present: 'विद्यार्थी सभा में गीत <strong>गा रहे हैं</strong>।',
    future: 'विद्यार्थी कल मंच पर गीत <strong>गाएँगे</strong>।'
  }
];

(typeof window !== 'undefined' ? window : this).KAAL_COMPARISON_DATA = [
  {
    wordA: 'कल मेहमान आए थे।',
    typeA: 'भूतकाल (Past)',
    tagA: 'tag-proper',
    wordB: 'कल मेहमान आएँगे।',
    typeB: 'भविष्यत् काल (Future)',
    tagB: 'tag-material',
    reason: 'दोनों वाक्यों में ‘कल’ शब्द है! पहले में ‘आए थे’ बीता कल बताता है (भूतकाल), जबकि दूसरे में ‘आएँगे’ आने वाला कल बताता है (भविष्यत् काल)।'
  },
  {
    wordA: 'कबीर पत्र लिख रहा था।',
    typeA: 'भूतकाल (Past)',
    tagA: 'tag-proper',
    wordB: 'कबीर पत्र लिख रहा है।',
    typeB: 'वर्तमानकाल (Present)',
    tagB: 'tag-common',
    reason: 'दोनों में ‘रहा’ जुड़ा है, पर आखिरी शब्द ध्यान से देखें! ‘था’ लगा होने से पहला काम बीते समय में चल रहा था (भूतकाल), और ‘है’ होने से दूसरा अभी चल रहा है (वर्तमानकाल)।'
  },
  {
    wordA: 'पृथ्वी सूर्य के चारों ओर घूमती है।',
    typeA: 'वर्तमानकाल (Present)',
    tagA: 'tag-common',
    wordB: 'अंतरिक्ष यान चंद्रमा पर उतरा।',
    typeB: 'भूतकाल (Past)',
    tagB: 'tag-proper',
    reason: 'सदा सत्य रहने वाली वैज्ञानिक बातें व रोज़ की आदतें (‘घूमती है’) हमेशा वर्तमानकाल होती हैं, जबकि एक बार घट चुकी घटना (‘उतरा’) भूतकाल है।'
  },
  {
    wordA: 'हम स्कूल बस से जाते हैं।',
    typeA: 'वर्तमानकाल (Present)',
    tagA: 'tag-common',
    wordB: 'हम स्कूल बस से जाएँगे।',
    typeB: 'भविष्यत् काल (Future)',
    tagB: 'tag-material',
    reason: '‘जाते हैं’ रोज़ की आदत को दर्शाता है ➔ वर्तमानकाल। वहीं ‘जाएँगे’ में ‘गे’ लगा है जो आने वाली योजना दिखाता है ➔ भविष्यत् काल।'
  },
  {
    wordA: 'मैंने गृहकार्य पूरा कर लिया।',
    typeA: 'भूतकाल (Past)',
    tagA: 'tag-proper',
    wordB: 'मैं अभी गृहकार्य कर रहा हूँ।',
    typeB: 'वर्तमानकाल (Present)',
    tagB: 'tag-common',
    reason: 'कुछ ही मिनट पहले पूरा हुआ काम भी ‘लिया/किया’ होने से भूतकाल बन जाता है, जबकि जो काम इसी पल जारी है (‘कर रहा हूँ’) वह वर्तमानकाल है।'
  }
];

(typeof window !== 'undefined' ? window : this).KAAL_SORT_ITEMS = [
  { sentence: 'राम ने कल एक सुंदर कहानी <strong>पढ़ी</strong>।', verbHint: 'पढ़ी (बीता काम)', en: 'Ram read a lovely story yesterday.', type: 'past' },
  { sentence: 'सूरज रोज़ पूरब दिशा से <strong>निकलता है</strong>।', verbHint: 'निकलता है (रोज़ की सच्चाई)', en: 'The sun rises in the east every day.', type: 'present' },
  { sentence: 'हम रविवार को दादाजी के गाँव <strong>जाएँगे</strong>।', verbHint: 'जाएँगे (-गे भविष्य)', en: 'We will go to grandfather’s village on Sunday.', type: 'future' },
  { sentence: 'बच्चे बगीचे में झूला <strong>झूल रहे थे</strong>।', verbHint: 'रहे थे (बीता समय)', en: 'Children were swinging in the garden.', type: 'past' },
  { sentence: 'अध्यापिका कक्षा में हिंदी <strong>पढ़ा रही हैं</strong>।', verbHint: 'रही हैं (अभी चालू)', en: 'The teacher is teaching Hindi in class.', type: 'present' },
  { sentence: 'राधा अगले महीने अपनी नानी को पत्र <strong>लिखेगी</strong>।', verbHint: 'लिखेगी (-गी भविष्य)', en: 'Radha will write a letter to her grandma next month.', type: 'future' },
  { sentence: 'गांधीजी ने देश को सत्य का मार्ग <strong>दिखाया</strong>।', verbHint: 'दिखाया (पूर्ण भूत)', en: 'Gandhiji showed the country the path of truth.', type: 'past' },
  { sentence: 'पक्षी हरे-भरे पेड़ों पर मीठा <strong>चहचहाते हैं</strong>।', verbHint: 'चहचहाते हैं (सामान्य वर्तमान)', en: 'Birds chirp sweetly on green trees.', type: 'present' },
  { sentence: 'मैं शाम को अपना विज्ञान प्रोजेक्ट पूरा <strong>करूँगा</strong>।', verbHint: 'करूँगा (-गा भविष्य)', en: 'I will finish my science project in the evening.', type: 'future' },
  { sentence: 'कल शाम अचानक तेज़ आँधी <strong>आई थी</strong>।', verbHint: 'आई थी (था/थी चिह्न)', en: 'A strong dust storm came yesterday evening.', type: 'past' },
  { sentence: 'रोहन प्रतिदिन सुबह सैर पर <strong>जाता है</strong>।', verbHint: 'जाता है (दैनिक आदत)', en: 'Rohan goes for a morning walk daily.', type: 'present' },
  { sentence: 'शायद आज रात को हल्की बारिश <strong>होगी</strong>।', verbHint: 'होगी (-गी भविष्य)', en: 'Maybe there will be light rain tonight.', type: 'future' },
  { sentence: 'माँ ने मेरे जन्मदिन पर गरम जलेबियाँ <strong>बनाईं</strong>।', verbHint: 'बनाईं (बीत चुका कार्य)', en: 'Mother made hot jalebis on my birthday.', type: 'past' },
  { sentence: 'मैं अभी अपने मित्र से फ़ोन पर बात <strong>कर रहा हूँ</strong>।', verbHint: 'रहा हूँ (अभी जारी)', en: 'I am talking to my friend on the phone right now.', type: 'present' },
  { sentence: 'अगले वर्ष हमारी कक्षा पिकनिक मनाने <strong>जाएगी</strong>।', verbHint: 'जाएगी (आने वाला वर्ष)', en: 'Next year our class will go for a picnic.', type: 'future' },
  { sentence: 'तेज़ दौड़ने के कारण वह जल्दी थक <strong>गया था</strong>।', verbHint: 'गया था (बीता कार्य)', en: 'He had got tired quickly because of running fast.', type: 'past' },
  { sentence: 'नदियाँ पर्वतों से निकलकर समुद्र में <strong>मिलती हैं</strong>।', verbHint: 'मिलती हैं (सदा सत्य)', en: 'Rivers originate from mountains and meet the sea.', type: 'present' },
  { sentence: 'क्या आप कल के नाटक में भाग <strong>लेंगे</strong>?', verbHint: 'लेंगे (-गे भविष्य)', en: 'Will you take part in tomorrow’s play?', type: 'future' }
];

(typeof window !== 'undefined' ? window : this).KAAL_QUIZ_POOL = [
  {
    qHi: 'क्रिया के जिस रूप से काम के होने के <strong>समय</strong> का पता चलता है, उसे क्या कहते हैं?',
    qEn: 'What do we call the grammatical form of a verb that indicates the time of an action?',
    options: ['संज्ञा (Noun)', 'काल (Tense)', 'विशेषण (Adjective)', 'वचन (Number)'],
    correct: 1,
    exp: 'कार्य कब हुआ (बीता समय, अभी या आने वाला समय), इसका बोध कराने वाले क्रिया के रूप को <strong>काल (Tense)</strong> कहते हैं। संज्ञा नाम बताती है और विशेषण गुण।'
  },
  {
    qHi: 'निम्नलिखित में से <strong>भूतकाल (Past Tense)</strong> का वाक्य कौन-सा है?',
    qEn: 'Which of the following sentences is in Past Tense (भूतकाल)?',
    options: ['बच्चे कल मेला देखने जाएँगे।', 'मीरा अभी गाना गा रही है।', 'दादाजी ने हमें एक रोचक कहानी सुनाई।', 'मैं रोज़ सुबह दूध पीता हूँ।'],
    correct: 2,
    exp: '‘सुनाई’ से पता चलता है कि कहानी सुनाने का कार्य बीत चुके समय में पूरा हो चुका है ➔ भूतकाल! बाकी विकल्प भविष्यत् (‘जाएँगे’) या वर्तमानकाल (‘गा रही है’, ‘पीता हूँ’) के हैं।'
  },
  {
    qHi: '‘कल हमारे विद्यालय में खेल दिवस मनाया गया।’ — यह वाक्य किस काल में है?',
    qEn: 'Identify the tense: "कल हमारे विद्यालय में खेल दिवस मनाया गया।"',
    options: ['भूतकाल', 'वर्तमानकाल', 'भविष्यत् काल', 'इनमें से कोई नहीं'],
    correct: 0,
    exp: 'यहाँ ‘कल’ और क्रिया ‘मनाया गया’ दोनों बीत चुके समय को दर्शाते हैं ➔ <strong>भूतकाल</strong>। यदि ‘मनाया जाएगा’ होता, तब भविष्यत् काल बनता!'
  },
  {
    qHi: '‘सूरज पूरब दिशा से निकलता है।’ — यह वाक्य किस काल का उदाहरण है?',
    qEn: 'Identify the tense: "The sun rises in the east."',
    options: ['भूतकाल', 'वर्तमानकाल', 'भविष्यत् काल', 'अनिश्चित काल'],
    correct: 1,
    exp: 'सदा सत्य रहने वाली बातें (Universal Truths) और ‘ता है / ती है’ वाली आदतें हमेशा <strong>वर्तमानकाल</strong> में मानी जाती हैं।'
  },
  {
    qHi: '‘रवि बगीचे में पौधों को पानी दे रहा था।’ — इस वाक्य का सही काल चुनें:',
    qEn: 'Choose the right tense for: "रवि बगीचे में पौधों को पानी दे रहा था।"',
    options: ['वर्तमानकाल', 'भविष्यत् काल', 'भूतकाल', 'सामान्य काल'],
    correct: 2,
    exp: 'ध्यान दें: ‘रहा’ होने पर भी वाक्य के अंत में <strong>‘था’</strong> लगा है! यानी काम बीते समय में चल रहा था ➔ <strong>भूतकाल</strong> (अपूर्ण भूत)।'
  },
  {
    qHi: 'कौन-सा शब्द <strong>भविष्यत् काल (Future Tense)</strong> की मुख्य पहचान है?',
    qEn: 'Which ending clues almost always signal Future Tense (भविष्यत् काल)?',
    options: ['था, थे, थी', 'ता है, ती है, ते हैं', 'गा, गे, गी', 'रहा है, रही है'],
    correct: 2,
    exp: 'क्रिया के अंत में आने वाले <strong>गा, गे, गी</strong> (जैसे जाएगा, खेलेंगे, पढ़ेगी) भविष्यत् काल की पक्की पहचान हैं! ‘था/थे/थी’ भूतकाल और ‘ता है/रहा है’ वर्तमानकाल दर्शाते हैं।'
  },
  {
    qHi: '‘हम अगले सप्ताह विज्ञान संग्रहालय देखने ___।’ — भविष्यत् काल के लिए सही क्रिया चुनें:',
    qEn: 'Choose the correct Future Tense verb to fill the blank: "Next week we ___ the science museum."',
    options: ['गए थे', 'जाते हैं', 'जा रहे हैं', 'जाएँगे'],
    correct: 3,
    exp: '‘अगले सप्ताह’ आने वाले समय की ओर इशारा करता है, इसलिए बहुवचन ‘हम’ के साथ भविष्यत् काल की क्रिया <strong>‘जाएँगे’</strong> सही होगी।'
  },
  {
    qHi: '‘कल पिताजी मुंबई से लौटेंगे।’ — इस वाक्य में ‘कल’ किस समय को बता रहा है?',
    qEn: 'What time does "कल" refer to in "कल पिताजी मुंबई से लौटेंगे"?',
    options: ['बीता हुआ कल (Yesterday)', 'आने वाला कल (Tomorrow)', 'आज का दिन (Today)', 'दोपहर का समय'],
    correct: 1,
    exp: 'क्रिया ‘लौटेंगे’ के अंत में <strong>‘गे’</strong> है जो भविष्यत् काल बताता है — इसलिए यहाँ ‘कल’ का अर्थ <strong>आने वाला कल (Tomorrow)</strong> है!'
  },
  {
    qHi: 'वाक्य परिवर्तन: ‘कविता पत्र लिखती है।’ को <strong>भूतकाल</strong> में बदलने पर सही वाक्य क्या होगा?',
    qEn: 'Convert "कविता पत्र लिखती है।" (Present) into Past Tense (भूतकाल):',
    options: ['कविता पत्र लिखेगी।', 'कविता पत्र लिख रही है।', 'कविता ने पत्र लिखा।', 'कविता रोज़ पत्र लिखती है।'],
    correct: 2,
    exp: '‘लिखती है’ (वर्तमान) को भूतकाल में बदलने पर कर्ता के साथ ‘ने’ जुड़कर <strong>‘कविता ने पत्र लिखा।’</strong> बनता है। ‘लिखेगी’ भविष्यत् है और ‘लिख रही है’ वर्तमान।'
  },
  {
    qHi: 'वाक्य परिवर्तन: ‘माँ ने स्वादिष्ट खीर बनाई।’ को <strong>भविष्यत् काल</strong> में कैसे लिखेंगे?',
    qEn: 'Convert "माँ ने स्वादिष्ट खीर बनाई।" (Past) into Future Tense (भविष्यत् काल):',
    options: ['माँ स्वादिष्ट खीर बना रही हैं।', 'माँ स्वादिष्ट खीर बनाएँगी।', 'माँ स्वादिष्ट खीर बनाती थीं।', 'माँ ने स्वादिष्ट खीर बनाई थी।'],
    correct: 1,
    exp: 'भविष्यत् काल में ‘ने’ हटता है और क्रिया के अंत में ‘गी’ लगता है ➔ <strong>‘माँ स्वादिष्ट खीर बनाएँगी।’</strong> बाकी सभी विकल्प वर्तमान या भूतकाल में हैं।'
  },
  {
    qHi: 'निम्नलिखित में से कौन-सा वाक्य <strong>गलत (अशुद्ध काल मेल)</strong> है?',
    qEn: 'Which sentence has a WRONG tense/time-word mismatch?',
    options: ['मैं कल बाज़ार गया था।', 'हम आज शाम को खेलेंगे।', 'दादाजी बीते हुए कल दिल्ली जाएँगे।', 'गाय हरी घास खा रही है।'],
    correct: 2,
    exp: '‘बीते हुए कल’ (Yesterday) के साथ भविष्यत् काल की क्रिया ‘जाएँगे’ नहीं लग सकती! सही होगा: ‘दादाजी बीते हुए कल दिल्ली गए थे’ या ‘आने वाले कल जाएँगे’।'
  },
  {
    qHi: '‘बच्चे कक्षा में शांति से पढ़ रहे हैं।’ — यह वाक्य वर्तमानकाल क्यों है?',
    qEn: 'Why is "बच्चे कक्षा में शांति से पढ़ रहे हैं।" in Present Tense?',
    options: ['क्योंकि यह काम कल पूरा हो चुका था', 'क्योंकि कार्य इसी समय चल रहा है (रहे हैं)', 'क्योंकि इसमें आने वाले कल की योजना है', 'क्योंकि इसमें ‘था’ लिखा है'],
    correct: 1,
    exp: '‘रहे हैं’ दर्शाता है कि पढ़ने का कार्य ठीक इसी समय (आँखों के सामने) चल रहा है, अतः यह <strong>वर्तमानकाल</strong> है।'
  },
  {
    qHi: '‘जब मैं छोटा था, तब मैं तेज़ दौड़ता था।’ — क्रिया ‘दौड़ता था’ किस काल में है?',
    qEn: 'Identify the tense of "दौड़ता था" in "When I was young, I used to run fast.":',
    options: ['वर्तमानकाल', 'भविष्यत् काल', 'भूतकाल', 'कोई काल नहीं'],
    correct: 2,
    exp: 'पुरानी आदत के साथ <strong>‘था’</strong> लगा होने से पता चलता है कि यह बीते समय की बात है (जब मैं छोटा था) ➔ <strong>भूतकाल</strong>! ‘ता’ देखकर वर्तमानकाल समझने की भूल न करें।'
  },
  {
    qHi: '‘शायद आज शाम को ओले गिरेंगे।’ — यह वाक्य किस काल का है?',
    qEn: 'Identify the tense of "शायद आज शाम को ओले गिरेंगे।"',
    options: ['भूतकाल', 'वर्तमानकाल', 'भविष्यत् काल', 'अपूर्ण भूत'],
    correct: 2,
    exp: 'यहाँ ‘शायद’ और ‘गिरेंगे’ (‘गे’ प्रत्यय) आने वाले समय की संभावना बताते हैं ➔ <strong>भविष्यत् काल</strong>।'
  },
  {
    qHi: 'वाक्य परिवर्तन: ‘माली बगीचे में फूल लगाएगा।’ को <strong>वर्तमानकाल</strong> में बदलने पर क्या बनेगा?',
    qEn: 'Convert "माली बगीचे में फूल लगाएगा।" (Future) into Present Tense (वर्तमानकाल):',
    options: ['माली ने बगीचे में फूल लगाए।', 'माली बगीचे में फूल लगा रहा है।', 'माली बगीचे में फूल लगा रहा था।', 'माली ने बगीचे में फूल लगाए थे।'],
    correct: 1,
    exp: 'वर्तमानकाल में काम अभी हो रहा होता है या सामान्यतः होता है ➔ <strong>‘माली बगीचे में फूल लगा रहा है।’</strong> अन्य तीनों विकल्प (‘लगाए’, ‘लगा रहा था’, ‘लगाए थे’) भूतकाल हैं।'
  }
];

(typeof window !== 'undefined' ? window : this).KAAL_CHALLENGE_POOL = [
  { sentence: 'राम ने कल पाठ याद किया।', en: 'Ram memorized the lesson yesterday.', question: 'इस वाक्य का काल पहचानें:', options: ['भूतकाल', 'वर्तमानकाल', 'भविष्यत् काल'], correct: 0, exp: '‘याद किया’ बीत चुका कार्य ➔ भूतकाल।' },
  { sentence: 'पक्षी आकाश में उड़ रहे हैं।', en: 'Birds are flying in the sky.', question: 'इस वाक्य का काल पहचानें:', options: ['भूतकाल', 'वर्तमानकाल', 'भविष्यत् काल'], correct: 1, exp: '‘रहे हैं’ अभी चल रहा कार्य ➔ वर्तमानकाल।' },
  { sentence: 'हम कल नाटक देखेंगे।', en: 'We will watch a play tomorrow.', question: 'इस वाक्य का काल पहचानें:', options: ['भूतकाल', 'वर्तमानकाल', 'भविष्यत् काल'], correct: 2, exp: '‘देखेंगे’ (-गे अंत) ➔ भविष्यत् काल।' },
  { sentence: 'मीरा झूला झूल रही थी।', en: 'Meera was swinging on the swing.', question: '‘रही थी’ किस काल को दर्शाता है?', options: ['भूतकाल', 'वर्तमानकाल', 'भविष्यत् काल'], correct: 0, exp: 'अंत में ‘थी’ लगा है ➔ भूतकाल।' },
  { sentence: 'पृथ्वी सूर्य का चक्कर लगाती है।', en: 'The Earth revolves around the Sun.', question: 'सदा सत्य वाक्य किस काल में होता है?', options: ['भूतकाल', 'वर्तमानकाल', 'भविष्यत् काल'], correct: 1, exp: 'सदा सत्य कथन ➔ वर्तमानकाल।' },
  { sentence: 'सीता अगले साल कक्षा 6 में जाएगी।', en: 'Sita will go to Class 6 next year.', question: 'इस वाक्य का काल चुनें:', options: ['भूतकाल', 'वर्तमानकाल', 'भविष्यत् काल'], correct: 2, exp: '‘अगले साल’ और ‘जाएगी’ ➔ भविष्यत् काल।' },
  { sentence: 'बच्चे मैदान में शोर मचा रहे थे।', en: 'Children were making noise on the ground.', question: 'सही काल बताइए:', options: ['भूतकाल', 'वर्तमानकाल', 'भविष्यत् काल'], correct: 0, exp: '‘रहे थे’ बीता समय ➔ भूतकाल।' },
  { sentence: 'मैं प्रतिदिन एक गिलास दूध पीता हूँ।', en: 'I drink a glass of milk daily.', question: 'दैनिक आदत का काल बताइए:', options: ['भूतकाल', 'वर्तमानकाल', 'भविष्यत् काल'], correct: 1, exp: '‘पीता हूँ’ रोज़ की आदत ➔ वर्तमानकाल।' },
  { sentence: 'क्या तुम आज शाम को पढ़ोगे?', en: 'Will you study this evening?', question: '‘पढ़ोगे’ किस काल की क्रिया है?', options: ['भूतकाल', 'वर्तमानकाल', 'भविष्यत् काल'], correct: 2, exp: '‘-गे’ अंत ➔ भविष्यत् काल।' },
  { sentence: 'कल रात बहुत ठंडी हवा चली।', en: 'A very cold wind blew last night.', question: 'इस वाक्य का काल क्या है?', options: ['भूतकाल', 'वर्तमानकाल', 'भविष्यत् काल'], correct: 0, exp: '‘कल रात’ व ‘चली’ बीता समय ➔ भूतकाल।' },
  { sentence: 'दादीजी अभी स्वेटर बुन रही हैं।', en: 'Grandma is knitting a sweater now.', question: 'क्रिया ‘बुन रही हैं’ का काल है:', options: ['भूतकाल', 'वर्तमानकाल', 'भविष्यत् काल'], correct: 1, exp: '‘अभी’ और ‘रही हैं’ ➔ वर्तमानकाल।' },
  { sentence: 'भारत अगले माह अंतरिक्ष यान भेजेगा।', en: 'India will send a spacecraft next month.', question: '‘भेजेगा’ किस काल में है?', options: ['भूतकाल', 'वर्तमानकाल', 'भविष्यत् काल'], correct: 2, exp: '‘-गा’ अंत ➔ भविष्यत् काल।' },
  { sentence: 'महात्मा गांधी ने अहिंसा का पाठ पढ़ाया।', en: 'Mahatma Gandhi taught the lesson of non-violence.', question: '‘पढ़ाया’ किस काल को दर्शाता है?', options: ['भूतकाल', 'वर्तमानकाल', 'भविष्यत् काल'], correct: 0, exp: 'बीता हुआ ऐतिहासिक कार्य ➔ भूतकाल।' },
  { sentence: 'पेड़ हमें ताज़ा ऑक्सीजन देते हैं।', en: 'Trees give us fresh oxygen.', question: 'इस वाक्य का सही काल चुनें:', options: ['भूतकाल', 'वर्तमानकाल', 'भविष्यत् काल'], correct: 1, exp: 'प्राकृतिक सत्य और ‘ते हैं’ ➔ वर्तमानकाल।' },
  { sentence: 'बारिश रुकते ही हम घर लौटेंगे।', en: 'As soon as the rain stops, we will return home.', question: '‘लौटेंगे’ किस काल का रूप है?', options: ['भूतकाल', 'वर्तमानकाल', 'भविष्यत् काल'], correct: 2, exp: '‘लौटेंगे’ (-गे अंत) ➔ भविष्यत् काल।' }
];
