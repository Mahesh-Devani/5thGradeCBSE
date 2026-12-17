/* ==========================================================
   HINDI VYAKARAN — Anuchchhed Lekhan (अनुच्छेद लेखन)
   Paragraph Writing for Class 5 CBSE (Ages 10-11)
   Single Cohesive Paragraph + Sanket Bindu Blueprint
   Zero External Dependencies | Pure Vanilla ES6
   ========================================================== */

(typeof window !== 'undefined' ? window : this).ANUCHCHHED_RULES_DATA = [
  {
    id: 'single_para',
    num: 1,
    icon: '🧱',
    themeClass: 'card-proper',
    titleHi: 'एक ही अनुच्छेद का नियम (Single Paragraph Only)',
    titleEn: 'Must Be One Single Cohesive Paragraph',
    defHi: 'अनुच्छेद हमेशा <strong>केवल एक ही पैराग्राफ</strong> में लिखा जाता है। इसे निबंध की तरह अलग-अलग भागों या बुलेट बिंदुओं में <strong>नहीं बाँटते</strong>।',
    defEn: 'An Anuchchhed is always written as ONE continuous paragraph — never split into headings or bullet points.',
    clueHi: 'सारे वाक्य एक के बाद एक मोतियों की माला की तरह जुड़े रहने चाहिए (कोई नई लाइन या हेडिंग नहीं)।',
    clueEn: 'Connect all sentences smoothly into one block without line breaks or subheadings.',
    examples: [
      '✅ पूरी बात एक ही पैराग्राफ में 7–9 वाक्यों में लिखना',
      '❌ ‘परिचय’, ‘लाभ’, ‘निष्कर्ष’ जैसी अलग हेडिंग डालना'
    ],
    trapHi: '⚠️ <strong>परीक्षा सावधानी:</strong> यदि आपने अनुच्छेद के बीच में नई लाइन बदलकर 2–3 पैराग्राफ बना दिए, तो निबंध मानकर अंक कट सकते हैं!',
    trapEn: 'Never press Enter to split an Anuchchhed into multiple paragraphs.'
  },
  {
    id: 'sanket_bindu',
    num: 2,
    icon: '🧭',
    themeClass: 'card-common',
    titleHi: 'संकेत-बिंदु क्रम का पालन (Follow Outline Clues)',
    titleEn: 'Cover Every Given Clue in Order',
    defHi: 'परीक्षा में विषय के साथ <strong>3 या 4 संकेत-बिंदु</strong> दिए जाते हैं। हर संकेत-बिंदु पर 1–2 छोटे वाक्य लिखने से पूरा अनुच्छेद अपने आप बन जाता है!',
    defEn: 'CBSE exams give 3–4 hint points (संकेत बिंदु). Write 1–2 crisp sentences for each clue in the exact order.',
    clueHi: 'क्रम याद रखें: <strong>1. परिचय ➔ 2. मुख्य बात/महत्व ➔ 3. प्रभाव/उदाहरण ➔ 4. सीख/निष्कर्ष</strong>।',
    clueEn: 'Flow order: Intro -> Main Point / Uses -> Impact / Example -> Message / Conclusion.',
    examples: [
      'संकेत: प्रकृति के मित्र ➔ पेड़ हमारे सबसे सच्चे मित्र हैं।',
      'संकेत: ऑक्सीजन व छाया ➔ ये हमें शुद्ध प्राणवायु और ठंडी छाया देते हैं।'
    ],
    trapHi: '⚠️ <strong>परीक्षा सावधानी:</strong> किसी संकेत-बिंदु को छोड़ें नहीं, और संकेत-बिंदुओं को शीर्षक (Heading) बनाकर कॉपी में न लिखें — उन्हें वाक्यों में पिरोएँ!',
    trapEn: 'Weave clues directly into flowing sentences rather than printing them as headings.'
  },
  {
    id: 'word_limit',
    num: 3,
    icon: '📏',
    themeClass: 'card-abstract',
    titleHi: 'सटीक शब्द-सीमा (70 से 90 शब्द / 7–9 वाक्य)',
    titleEn: 'Crisp Word Limit (70–90 Words)',
    defHi: 'कक्षा 5 के लिए अनुच्छेद <strong>न बहुत छोटा, न बहुत लंबा</strong> होना चाहिए। लगभग <strong>70 से 90 शब्दों</strong> (या 7–9 स्पष्ट वाक्यों) में पूरी बात समाप्त करें।',
    defEn: 'Keep Class 5 paragraphs concise and balanced: around 70–90 Hindi words or 7–9 complete sentences.',
    clueHi: 'एक ही बात को बार-बार न दोहराएँ। हर नया वाक्य एक नई जानकारी या भाव जोड़े।',
    clueEn: 'Avoid repeating the same idea; each sentence should add something fresh.',
    examples: [
      'कम से कम 60–70 शब्द: विषय पूरा और स्पष्ट',
      'अधिक से अधिक 90–100 शब्द: अनावश्यक विस्तार से बचाव'
    ],
    trapHi: '⚠️ <strong>परीक्षा सावधानी:</strong> सिर्फ 3–4 वाक्य लिखकर छोड़ने से पूरे अंक नहीं मिलते, और दो पेज भरने पर भी अनावश्यक लंबाई मानी जाती है।',
    trapEn: '3 sentences is too short; 2 pages turns it into an essay instead of an Anuchchhed.'
  },
  {
    id: 'clear_language',
    num: 4,
    icon: '✨',
    themeClass: 'card-material',
    titleHi: 'सरल, शुद्ध भाषा व प्रभावशाली समापन',
    titleEn: 'Simple Hindi, Correct Tense & Strong Ending',
    defHi: 'छोटे, शुद्ध व सरल हिंदी वाक्य लिखें। पूरे अनुच्छेद का <strong>काल (Tense)</strong> एक जैसा रखें और अंत एक <strong>सुंदर संदेश</strong> के साथ करें।',
    defEn: 'Use clear, accurate Hindi sentences, keep consistent tense, and finish with a meaningful takeaway.',
    clueHi: 'कठिन शब्दों की गलती करने के बजाय सरल और सही वर्तनी वाले शब्द चुनें।',
    clueEn: 'Prefer simple, correctly spelled words over hard words with spelling mistakes.',
    examples: [
      'प्रभावी समापन: ‘इसलिए आइए, आज हम सब एक पौधा लगाने का संकल्प लें।’',
      'सुंदर शुरुआत: विषय के मुख्य अर्थ या प्रश्न से सीधे आरंभ करें।'
    ],
    trapHi: '⚠️ <strong>परीक्षा सावधानी:</strong> अंत में अचानक कहानी की तरह अधूरा न छोड़ें — अंतिम वाक्य विषय का निचोड़ या अच्छा संदेश होना चाहिए।',
    trapEn: 'Always close with a moral, takeaway, or summary sentence.'
  }
];

(typeof window !== 'undefined' ? window : this).ANUCHCHHED_TOPICS = [
  {
    id: 'trees',
    titleHi: 'पेड़ों का महत्व',
    titleEn: 'Importance of Trees',
    icon: '🌳',
    clues: ['प्रकृति के सच्चे मित्र', 'ऑक्सीजन, फल व छाया', 'कटाई से हानि', 'पौधारोपण का संकल्प'],
    vocab: [
      { hi: 'प्राणवायु', en: 'Oxygen / life-air' },
      { hi: 'हरियाली', en: 'Greenery' },
      { hi: 'पर्यावरण', en: 'Environment' },
      { hi: 'कटाव', en: 'Soil erosion' },
      { hi: 'संकल्प', en: 'Pledge / resolve' }
    ],
    puzzleSteps: [
      { roleHi: '1. परिचय (Introduction)', roleEn: 'Step 1: Introduce topic', textHi: 'पेड़-पौधे धरती पर जीवन के आधार और हमारे सबसे सच्चे मित्र हैं।' },
      { roleHi: '2. लाभ व उपयोगिता (Benefits)', roleEn: 'Step 2: Key uses', textHi: 'ये हमें साँस लेने के लिए शुद्ध ऑक्सीजन, मीठे फल, लकड़ी, औषधियाँ और ठंडी छाया देते हैं।' },
      { roleHi: '3. समस्या व प्रभाव (Concern)', roleEn: 'Step 3: Harm if cut', textHi: 'पेड़ वर्षा लाने में सहायक हैं और मिट्टी को बहने से रोकते हैं, किंतु आज इनकी अंधाधुंध कटाई से प्रदूषण और गर्मी तेज़ी से बढ़ रही है।' },
      { roleHi: '4. संदेश व समापन (Conclusion)', roleEn: 'Step 4: Final message', textHi: 'यदि पेड़ न रहे तो धरती पर जीवन असंभव हो जाएगा, इसलिए हमें अपने जन्मदिन पर कम से कम एक नया पौधा अवश्य लगाना चाहिए।' }
    ],
    modelHi: 'पेड़-पौधे धरती पर जीवन के आधार और हमारे सबसे सच्चे मित्र हैं। ये बिना किसी स्वार्थ के हमें साँस लेने के लिए शुद्ध प्राणवायु (ऑक्सीजन), खाने के लिए रसीले फल, जीवनरक्षक औषधियाँ और तपती धूप में शीतल छाया प्रदान करते हैं। घने जंगल बादलों को आकर्षित कर वर्षा लाने में मदद करते हैं और मिट्टी के कटाव को भी रोकते हैं। दुख की बात है कि आज मनुष्य अपने स्वार्थ के लिए जंगलों को लगातार काट रहा है, जिससे प्रदूषण और गर्मी की समस्या बढ़ रही है। हमें समझना होगा कि पेड़ों की रक्षा में ही हमारी सुरक्षा है, इसलिए आइए हम सब अधिक से अधिक पौधे लगाने और उनकी देखभाल करने का संकल्प लें।',
    modelEn: 'Trees and plants are the foundation of life on Earth and our truest friends. Selflessly, they give us pure oxygen to breathe, juicy fruits, medicines, and cool shade in scorching heat. Dense forests help bring rain and prevent soil erosion. Sadly, humans are cutting forests rapidly, increasing pollution and heat. Protecting trees protects our own future, so let us all pledge to plant and care for more saplings.',
    tips: [
      'ध्यान दें: पूरा अनुच्छेद एक ही पैराग्राफ में लिखा गया है।',
      'चारों संकेत-बिंदु (मित्र, लाभ, कटाई, संकल्प) क्रम से अपने आप जुड़ गए हैं।'
    ]
  },
  {
    id: 'time',
    titleHi: 'समय का सदुपयोग',
    titleEn: 'Value of Time',
    icon: '⏰',
    clues: ['सबसे कीमती धन', 'बीता समय लौटता नहीं', 'आलस्य का त्याग व समय-सारणी', 'सफलता की कुंजी'],
    vocab: [
      { hi: 'अनमोल', en: 'Priceless' },
      { hi: 'सदुपयोग', en: 'Proper use' },
      { hi: 'आलस्य', en: 'Laziness' },
      { hi: 'समय-सारणी', en: 'Timetable' },
      { hi: 'सफलता', en: 'Success' }
    ],
    puzzleSteps: [
      { roleHi: '1. परिचय (Introduction)', roleEn: 'Step 1: Intro', textHi: 'समय संसार की सबसे मूल्यवान और अनमोल संपत्ति है क्योंकि धन खोकर पाया जा सकता है पर बीता समय कभी वापस नहीं आता।' },
      { roleHi: '2. प्रकृति की सीख (Real-life Clue)', roleEn: 'Step 2: Discipline', textHi: 'सूरज, चाँद, ऋतुएँ और नदियाँ सभी समय के नियमों का पालन करके हमें समय की कीमत समझाते हैं।' },
      { roleHi: '3. सही तरीका (Action Plan)', roleEn: 'Step 3: How to use time', textHi: 'विद्यार्थियों को आलस्य छोड़कर पढ़ाई, खेल और विश्राम के लिए एक नियमित समय-सारणी बनानी चाहिए और आज का काम कल पर नहीं टालना चाहिए।' },
      { roleHi: '4. निष्कर्ष (Conclusion)', roleEn: 'Step 4: Conclusion', textHi: 'जो व्यक्ति हर क्षण का सदुपयोग करता है, वह जीवन में सदा सम्मान और महान सफलता प्राप्त करता है।' }
    ],
    modelHi: 'समय संसार का सबसे अनमोल धन है क्योंकि खोया हुआ पैसा तो मेहनत से फिर कमाया जा सकता है, किंतु बीता हुआ एक पल भी कभी लौटकर नहीं आता। प्रकृति भी हमें समय का महत्व सिखाती है—सूरज ठीक समय पर उगता है और ऋतुएँ अपने निश्चित समय पर बदलती हैं। विद्यार्थी जीवन में समय की पाबंदी और भी आवश्यक है। हमें आलस्य का त्याग करके अपनी पढ़ाई, खेल और आराम के लिए एक उचित समय-सारणी बनानी चाहिए तथा आज का कार्य कभी कल पर नहीं टालना चाहिए। सच तो यह है कि जो व्यक्ति समय का सम्मान और सदुपयोग करता है, समय भी उसे जीवन में उन्नति और सफलता दिलाता है।',
    modelEn: 'Time is the most priceless wealth in the world because lost money can be earned back, but even a single passed moment never returns. Nature also teaches punctuality—the sun rises on time and seasons change on schedule. For students, time discipline is essential. We should give up laziness, follow a daily timetable for study and play, and never put off today’s work until tomorrow. Those who respect time achieve great success.',
    tips: [
      '‘आज का काम कल पर न टालें’ जैसी मुहावरेदार पंक्ति अनुच्छेद को रोचक बनाती है।',
      'शब्द संख्या लगभग 90 शब्दों के भीतर सटीक रखी गई है।'
    ]
  },
  {
    id: 'mobile',
    titleHi: 'मोबाइल फ़ोन: लाभ और हानि',
    titleEn: 'Mobile Phone: Uses & Misuses',
    icon: '📱',
    clues: ['विज्ञान का आधुनिक उपहार', 'संपर्क व पढ़ाई में मदद', 'अधिक उपयोग के नुकसान', 'संतुलित उपयोग का नियम'],
    vocab: [
      { hi: 'आविष्कार', en: 'Invention' },
      { hi: 'संपर्क', en: 'Communication' },
      { hi: 'दुरुपयोग', en: 'Misuse' },
      { hi: 'एकाग्रता', en: 'Focus / concentration' },
      { hi: 'संतुलन', en: 'Balance' }
    ],
    puzzleSteps: [
      { roleHi: '1. परिचय (Introduction)', roleEn: 'Step 1: Intro', textHi: 'मोबाइल फ़ोन आज के युग में विज्ञान का एक अत्यंत उपयोगी और चमत्कारी आविष्कार बन चुका है।' },
      { roleHi: '2. लाभ (Advantages)', roleEn: 'Step 2: Benefits', textHi: 'इसकी सहायता से हम दूर बैठे रिश्तेदारों से बात कर सकते हैं, ऑनलाइन कक्षाएँ पढ़ सकते हैं और तुरंत ज़रूरी जानकारी खोज सकते हैं।' },
      { roleHi: '3. हानियाँ (Disadvantages)', roleEn: 'Step 3: Harms', textHi: 'परंतु बच्चों द्वारा घंटों वीडियो गेम खेलने या बिना वजह स्क्रीन देखने से आँखों की रोशनी कमज़ोर होती है और पढ़ाई की एकाग्रता भंग होती है।' },
      { roleHi: '4. संतुलन व संदेश (Conclusion)', roleEn: 'Step 4: Message', textHi: 'अतः मोबाइल फ़ोन हमारे लिए वरदान है या अभिशाप, यह उसके सही और सीमित उपयोग पर निर्भर करता है।' }
    ],
    modelHi: 'मोबाइल फ़ोन आधुनिक विज्ञान का एक अद्भुत और उपयोगी आविष्कार है जिसने पूरी दुनिया को एक मुट्ठी में समेट दिया है। इसके माध्यम से हम मीलों दूर रहने वाले अपने प्रियजनों से तुरंत बात कर सकते हैं, ऑनलाइन पढ़ाई में सहायता ले सकते हैं और आवश्यक जानकारी सेकंडों में प्राप्त कर सकते हैं। किंतु हर सिक्के के दो पहलू होते हैं—मोबाइल का अत्यधिक उपयोग बच्चों के लिए हानिकारक भी है। दिन-भर गेम खेलने से आँखों पर बुरा असर पड़ता है, बाहर खेलने की आदत छूटती है और पढ़ाई का कीमती समय बर्बाद होता है। इसलिए हमें मोबाइल का उपयोग केवल आवश्यकता अनुसार और सीमित समय के लिए ही करना चाहिए।',
    modelEn: 'The mobile phone is a wonderful invention of modern science that has brought the world into our hands. Through it, we can talk instantly with distant family, get help in online studies, and find useful information in seconds. However, overusing it harms children—playing games all day strains eyesight, reduces outdoor play, and wastes study time. Therefore, we must use mobile phones wisely and only for limited, necessary purposes.',
    tips: [
      'दोनों पक्ष (लाभ और हानि) संतुलित रूप से एक ही अनुच्छेद में दिखाए गए हैं।',
      'कक्षा 5 के छात्रों के दैनिक जीवन से जुड़ा सबसे लोकप्रिय परीक्षा विषय है।'
    ]
  },
  {
    id: 'sport',
    titleHi: 'मेरा प्रिय खेल',
    titleEn: 'My Favourite Game',
    icon: '🏏',
    clues: ['शरीर व मन के लिए खेल', 'पसंदीदा खेल व नियम', 'टीम भावना व अनुशासन', 'स्वस्थ जीवन की सीख'],
    vocab: [
      { hi: 'तंदुरुस्त', en: 'Fit & healthy' },
      { hi: 'टीम भावना', en: 'Team spirit' },
      { hi: 'अनुशासन', en: 'Discipline' },
      { hi: 'नियमित', en: 'Regular' },
      { hi: 'स्पूर्ति', en: 'Energy / freshness' }
    ],
    puzzleSteps: [
      { roleHi: '1. परिचय (Introduction)', roleEn: 'Step 1: Intro', textHi: 'स्वस्थ शरीर में ही स्वस्थ मस्तिष्क का वास होता है और खेल हमें स्वस्थ रखने का सबसे रोचक साधन हैं।' },
      { roleHi: '2. पसंदीदा खेल (Favourite Sport)', roleEn: 'Step 2: My favourite', textHi: 'मुझे वैसे तो कई खेल पसंद हैं, पर क्रिकेट मेरा सबसे प्रिय खेल है जिसे मैं हर शाम दोस्तों के साथ मैदान में खेलता हूँ।' },
      { roleHi: '3. गुण व सीख (Qualities)', roleEn: 'Step 3: Skills & team spirit', textHi: 'इस खेल में बल्लेबाज़ी, गेंदबाज़ी और क्षेत्ररक्षण के साथ-साथ खिलाड़ियों में आपसी सहयोग, धैर्य और टीम भावना विकसित होती है।' },
      { roleHi: '4. निष्कर्ष (Conclusion)', roleEn: 'Step 4: Conclusion', textHi: 'खेल हमें हार में हिम्मत न हारने और अनुशासन में रहकर आगे बढ़ने की अनमोल सीख देते हैं।' }
    ],
    modelHi: 'पढ़ाई के साथ-साथ जीवन में खेलों का भी विशेष महत्व है क्योंकि खेल हमारे शरीर को चुस्त और मन को प्रसन्न रखते हैं। मेरा सबसे प्रिय खेल क्रिकेट है, जिसे मैं प्रतिदिन शाम को अपने मित्रों के साथ पास के खेल मैदान में खेलता हूँ। यह खेल दो दलों के बीच खेला जाता है जिसमें ग्यारह-ग्यारह खिलाड़ी होते हैं। क्रिकेट खेलते समय हमारी शारीरिक कसरत तो होती ही है, साथ ही टीम भावना, आपसी सहयोग, तेज़ निर्णय लेने की क्षमता और अनुशासन भी बढ़ता है। खेल हमें सिखाते हैं कि हार से निराश हुए बिना निरंतर अभ्यास करते रहना चाहिए, तभी जीवन में सच्ची जीत मिलती है।',
    modelEn: 'Along with studies, sports hold great importance in life because they keep our body active and mind cheerful. My favourite sport is cricket, which I play every evening with my friends at the nearby ground. It is played between two teams of eleven players each. Cricket gives great physical exercise while building team spirit, cooperation, quick decision-making, and discipline. Sports teach us never to lose heart in defeat and to keep practicing.',
    tips: [
      'यदि आपका प्रिय खेल फ़ुटबॉल, बैडमिंटन या खो-खो है, तो अभ्यास नोटपैड में उसके नियम लिखें!',
      '‘हार-जीत से ऊपर खेल भावना’ जैसी सीख अंत को मजबूत बनाती है।'
    ]
  },
  {
    id: 'book',
    titleHi: 'मेरी प्रिय पुस्तक',
    titleEn: 'My Favourite Book',
    icon: '📚',
    clues: ['पुस्तकें सच्ची मित्र', 'प्रिय पुस्तक का नाम व कहानियाँ', 'नैतिक शिक्षा व ज्ञान', 'पढ़ने की अच्छी आदत'],
    vocab: [
      { hi: 'ज्ञानवर्धक', en: 'Knowledgeable' },
      { hi: 'रोचक', en: 'Interesting' },
      { hi: 'नैतिक मूल्य', en: 'Moral values' },
      { hi: 'कल्पनाशक्ति', en: 'Imagination' },
      { hi: 'सच्ची मित्र', en: 'True friend' }
    ],
    puzzleSteps: [
      { roleHi: '1. परिचय (Introduction)', roleEn: 'Step 1: Books as friends', textHi: 'अच्छी पुस्तकें मनुष्य की सबसे सच्ची और बुद्धिमान मित्र होती हैं जो बिना कुछ माँगे हमें ज्ञान बाँटती हैं।' },
      { roleHi: '2. पुस्तक परिचय (Book Details)', roleEn: 'Step 2: Book name', textHi: 'मैंने अनेक कहानियाँ पढ़ी हैं, किंतु ‘पंचतंत्र की कहानियाँ’ मेरी सबसे प्रिय पुस्तक है जिसमें रंग-बिरंगे चित्र भी बने हैं।' },
      { roleHi: '3. विशेषता व सीख (Moral Lessons)', roleEn: 'Step 3: What it teaches', textHi: 'इसके पशु-पक्षियों वाले किस्से हमें चतुरता, सच्ची मित्रता, एकता और संकट में धैर्य से सोचने की बड़ी सुंदर शिक्षा देते हैं।' },
      { roleHi: '4. निष्कर्ष (Conclusion)', roleEn: 'Step 4: Reading habit', textHi: 'यह पुस्तक मेरी शब्द-संपदा और कल्पनाशक्ति को बढ़ाती है, इसलिए मैं रोज़ सोने से पहले इसके कुछ पृष्ठ अवश्य पढ़ता हूँ।' }
    ],
    modelHi: 'पुस्तकें हमारी सबसे अच्छी और सच्ची मित्र होती हैं जो हर परिस्थिति में हमारा सही मार्गदर्शन करती हैं। मेरे पास कई कहानियों की किताबें हैं, किंतु ‘पंचतंत्र की कहानियाँ’ मेरी सबसे प्रिय पुस्तक है। पंडित विष्णु शर्मा द्वारा रचित इस पुस्तक में पशु-पक्षियों के माध्यम से बहुत ही सरल और रोचक कहानियाँ सुनाई गई हैं। इसकी प्रत्येक कहानी हमें बुद्धिमानी, मित्रता, परिश्रम और मुसीबत के समय सूझबूझ से काम लेने की प्रेरणा देती है। इसे पढ़ने से न केवल मेरा मनोरंजन होता है बल्कि मेरी हिंदी भाषा और सोचने की शक्ति भी निखरती है, इसलिए मैं प्रतिदिन समय निकालकर अच्छी पुस्तकें अवश्य पढ़ता हूँ।',
    modelEn: 'Books are our best and truest friends that guide us in every situation. I own many storybooks, yet "Panchatantra Tales" is my all-time favourite book. Written by Pandit Vishnu Sharma, it tells simple, engaging stories through animals and birds. Every story teaches wisdom, friendship, hard work, and clever thinking during trouble. Reading it enriches my Hindi vocabulary and imagination, so I make time to read good books every day.',
    tips: [
      'लेखक या मुख्य पात्र का नाम जोड़ने से अनुच्छेद अधिक प्रामाणिक लगता है।',
      'वाक्य छोटे रखें और हर वाक्य में नई बात जोड़ें।'
    ]
  },
  {
    id: 'festival',
    titleHi: 'मेरा प्रिय त्योहार: दीपावली',
    titleEn: 'My Favourite Festival: Diwali',
    icon: '🪔',
    clues: ['भारत त्योहारों का देश', 'सफ़ाई व मिट्टी के दीये', 'पूजा, मिठाइयाँ व खुशियाँ', 'स्वच्छ व सुरक्षित दीपावली'],
    vocab: [
      { hi: 'हर्षोल्लास', en: 'Joy & excitement' },
      { hi: 'रोशनी', en: 'Light / brightness' },
      { hi: 'रंगोली', en: 'Rangoli art' },
      { hi: 'सौहार्द', en: 'Harmony' },
      { hi: 'प्रदूषण-मुक्त', en: 'Pollution-free' }
    ],
    puzzleSteps: [
      { roleHi: '1. परिचय (Introduction)', roleEn: 'Step 1: Festival of lights', textHi: 'भारत को त्योहारों का देश कहा जाता है और इन सबमें प्रकाश का पर्व ‘दीपावली’ मेरा सबसे प्रिय त्योहार है।' },
      { roleHi: '2. तैयारी व सजावट (Preparations)', roleEn: 'Step 2: Cleaning & diyas', textHi: 'यह कार्तिक मास की अमावस्या को मनाया जाता है जिसके लिए लोग कई दिन पहले से घरों की सफ़ाई, सुंदर रंगोली और फूलों की सजावट करते हैं।' },
      { roleHi: '3. मनाने का ढंग (Celebration)', roleEn: 'Step 3: Puja & sweets', textHi: 'दीपावली की रात चारों ओर जगमगाते मिट्टी के दीये देखकर मन खिल उठता है और सभी परिवार मिलकर पूजा तथा मिठाइयों का आदान-प्रदान करते हैं।' },
      { roleHi: '4. संदेश व समापन (Conclusion)', roleEn: 'Step 4: Safe green Diwali', textHi: 'हमें तेज पटाखों से बचकर स्वच्छ और प्रदूषण-मुक्त दीपावली मनानी चाहिए ताकि सबके जीवन में सुख और उजाला फैल सके।' }
    ],
    modelHi: 'भारत त्योहारों का देश है और सभी त्योहारों में रोशनी का पर्व ‘दीपावली’ मेरा सबसे प्रिय त्योहार है। यह पर्व कार्तिक मास की अमावस्या को बड़े हर्षोल्लास से मनाया जाता है और इस दिन भगवान श्रीराम चौदह वर्ष का वनवास पूरा करके अयोध्या लौटे थे। त्योहार से पहले सब अपने घरों की सफ़ाई करते हैं तथा आँगन में रंग-बिरंगी रंगोली और तोरण सजाते हैं। शाम होते ही मिट्टी के दीयों की कतारें घर-आँगन को सुनहरी रोशनी से भर देती हैं और सभी मित्रों व पड़ोसियों को मिठाइयाँ बाँटी जाती हैं। हमें पटाखों से होने वाले धुएँ से बचकर सुरक्षित, स्वच्छ और हरित दीपावली मनानी चाहिए।',
    modelEn: 'India is a land of festivals, and among all of them, the festival of lights "Diwali" is my favourite. Celebrated joyfully on Kartik Amavasya, it marks Lord Rama’s return to Ayodhya after fourteen years. Families clean their homes beforehand and decorate courtyards with colourful rangoli and torans. In the evening, rows of earthen diyas brighten every home, and sweets are shared with friends and neighbours. We should avoid noisy smoky crackers and celebrate a safe, clean, and green Diwali.',
    tips: [
      '‘कब और क्यों मनाया जाता है’ + ‘कैसे सजावट होती है’ + ‘सुरक्षित संदेश’ लिखने से पूरे 5/5 अंक मिलते हैं।',
      'वाक्यों को अलग-अलग पैराग्राफ में न बाँटें।'
    ]
  }
];

(typeof window !== 'undefined' ? window : this).ANUCHCHHED_QUIZ_POOL = [
  {
    qHi: 'अनुच्छेद लेखन (Paragraph Writing) लिखने का सबसे महत्वपूर्ण नियम कौन-सा है?',
    qEn: 'What is the most important formatting rule for Anuchchhed Lekhan?',
    options: ['इसे 3–4 अलग पैराग्राफ में बाँटना चाहिए', 'इसे केवल एक ही पैराग्राफ में लिखना चाहिए', 'प्रत्येक संकेत-बिंदु को बड़ी हेडिंग बनाकर लिखना चाहिए', 'इसमें केवल मुहावरे लिखने चाहिए'],
    correct: 1,
    exp: 'अनुच्छेद का अर्थ ही एक जुड़ी हुई विचार-शृंखला है। इसे हमेशा <strong>केवल एक ही पैराग्राफ</strong> में बिना अलग हेडिंग डाले लिखा जाता है।'
  },
  {
    qHi: 'कक्षा 5 CBSE परीक्षा में अनुच्छेद लेखन की आदर्श शब्द-सीमा लगभग कितनी होनी चाहिए?',
    qEn: 'What is the ideal word limit for a Class 5 CBSE Anuchchhed?',
    options: ['15 से 20 शब्द', '70 से 90 शब्द (7–9 वाक्य)', '300 से 400 शब्द', 'केवल 2 वाक्य'],
    correct: 1,
    exp: 'कक्षा 5 के स्तर पर अनुच्छेद संक्षिप्त और पूर्ण होना चाहिए — लगभग <strong>70 से 90 शब्द</strong> या 7–9 छोटे, सटीक वाक्य पर्याप्त रहते हैं।'
  },
  {
    qHi: 'अनुच्छेद लेखन और निबंध लेखन (Essay Writing) में मुख्य अंतर क्या है?',
    qEn: 'What is the main difference between an Anuchchhed (Paragraph) and a Nibandh (Essay)?',
    options: ['निबंध में चित्र होते हैं, अनुच्छेद में नहीं', 'निबंध कई अनुच्छेदों व हेडिंग में विस्तृत होता है, जबकि अनुच्छेद एक ही संक्षिप्त पैराग्राफ होता है', 'अनुच्छेद में शीर्षक नहीं होता', 'दोनों बिल्कुल एक समान हैं'],
    correct: 1,
    exp: 'निबंध में भूमिका, विस्तार और उपसंहार जैसे अनेक अनुच्छेद व उप-शीर्षक होते हैं, जबकि <strong>अनुच्छेद एक ही छोटे पैराग्राफ</strong> में सटीक बात कहता है।'
  },
  {
    qHi: 'यदि प्रश्न में ‘संकेत-बिंदु’ (Hint Clues) दिए गए हों, तो उनका प्रयोग कैसे करना चाहिए?',
    qEn: 'How should you use the given "संकेत-बिंदु" (Outline Clues) in an Anuchchhed?',
    options: ['उन्हें बिल्कुल छोड़ देना चाहिए', 'उन्हें नंबर 1, 2, 3 डालकर हेडिंग की तरह लिखना चाहिए', 'दिए गए क्रम के अनुसार हर संकेत-बिंदु पर 1–2 जुड़े हुए वाक्य लिखने चाहिए', 'केवल आखिरी बिंदु पर लिखना चाहिए'],
    correct: 2,
    exp: 'संकेत-बिंदु हमारी मदद के लिए होते हैं! हर बिंदु को दिए गए क्रम में सरल वाक्यों में पिरोने से विषय से भटकने का डर नहीं रहता।'
  },
  {
    qHi: 'इनमें से ‘समय का सदुपयोग’ विषय के लिए सबसे प्रभावशाली <strong>प्रारंभिक वाक्य (Opening Sentence)</strong> कौन-सा है?',
    qEn: 'Which is the strongest opening sentence for an Anuchchhed on "समय का सदुपयोग"?',
    options: ['अंत में समय बहुत कीमती है।', 'समय संसार की सबसे अनमोल संपत्ति है जो बीतने पर कभी लौटती नहीं।', 'इसलिए हमें आलस्य छोड़ देना चाहिए।', 'मेरे पास एक नई घड़ी है।'],
    correct: 1,
    exp: 'अच्छी शुरुआत सीधे विषय के मुख्य विचार से होती है! ‘अंत में’ और ‘इसलिए’ निष्कर्ष के शब्द हैं, और ‘नई घड़ी’ विषय से भटक जाता है।'
  },
  {
    qHi: '‘पेड़ों का महत्व’ अनुच्छेद का सबसे उपयुक्त <strong>अंतिम वाक्य (Concluding Sentence)</strong> कौन-सा होगा?',
    qEn: 'Which sentence makes the best ending for "पेड़ों का महत्व"?',
    options: ['पेड़ों पर कुछ पक्षी घोंसले बनाते हैं।', 'कल मैं अपने मित्र के घर गया था।', 'इसलिए आइए, आज हम सब कम से कम एक नया पौधा लगाने और उसकी रक्षा करने का संकल्प लें।', 'आम का पेड़ बहुत बड़ा होता है।'],
    correct: 2,
    exp: 'अनुच्छेद का अंतिम वाक्य पूरे विषय का सार या सकारात्मक संदेश होना चाहिए — ‘संकल्प लें’ से अनुच्छेद सुंदर और पूर्ण लगता है!'
  },
  {
    qHi: '‘मोबाइल फ़ोन’ विषय पर लिखते समय कौन-सी बात विषय से भटकी हुई (असंगत) लगती है?',
    qEn: 'Which sentence feels off-topic while writing a paragraph on "मोबाइल फ़ोन"?',
    options: ['ऑनलाइन पढ़ाई में मोबाइल बहुत मदद करता है।', 'मोबाइल का अधिक प्रयोग आँखों को नुकसान पहुँचाता है।', 'बगीचे में लाल और पीले गुलाब बहुत सुंदर दिखते हैं।', 'हमें स्क्रीन समय की सीमा तय करनी चाहिए।'],
    correct: 2,
    exp: '‘बगीचे में गुलाब’ का मोबाइल फ़ोन से कोई संबंध नहीं है! अनुच्छेद में हर वाक्य विषय के इर्द-गिर्द ही रहना चाहिए।'
  },
  {
    qHi: 'अनुच्छेद लिखते समय वाक्यों का क्रम सही रखें — ‘मेरा प्रिय त्योहार: दीपावली’ में पहले क्या लिखना उचित है?',
    qEn: 'In "मेरा प्रिय त्योहार: दीपावली", what should come first in sequence?',
    options: ['हमें प्रदूषण-मुक्त दीपावली मनानी चाहिए।', 'भारत त्योहारों का देश है और दीपावली मेरा सबसे प्रिय प्रकाश का पर्व है।', 'शाम को बच्चों ने फुलझड़ियाँ और दीये जलाए।', 'दादीजी ने घर पर गरम गुझिया बनाई।'],
    correct: 1,
    exp: 'पहला चरण हमेशा <strong>विषय परिचय</strong> होता है! सफ़ाई, पूजा, मिठाई बीच में और प्रदूषण-मुक्त संदेश सबसे अंत में आता है।'
  },
  {
    qHi: 'छात्र द्वारा लिखा गया अनुच्छेद कब अधिक सुंदर और अंकदायी बनता है?',
    qEn: 'What makes a Class 5 student’s Anuchchhed clear, neat, and high-scoring?',
    options: ['एक ही वाक्य को 5 बार दोहराने से', 'छोटे, सरल, शुद्ध वर्तनी वाले वाक्यों और सही विराम-चिह्नों से', 'बहुत कठिन शब्दों की गलत वर्तनी लिखने से', 'हर वाक्य के बाद नई लाइन छोड़ने से'],
    correct: 1,
    exp: 'सरल, शुद्ध हिंदी, सही विराम चिह्न (जैसे पूर्ण विराम ‘।’) और क्रमबद्ध विचार पूरे अंक दिलाते हैं।'
  },
  {
    qHi: '‘मेरा प्रिय खेल’ पर लिखने के लिए संकेत-बिंदु हैं: (1) स्वास्थ्य लाभ (2) नियम (3) टीम भावना। इन्हें किस क्रम में पिरोएँ?',
    qEn: 'For "मेरा प्रिय खेल", how should you organize these points inside one paragraph?',
    options: ['पहले पसंदीदा खेल का नाम व स्वास्थ्य लाभ, फिर नियम व टीम भावना, और अंत में एक प्रेरक सीख', 'तीनों को एक ही 40-शब्द के लंबे वाक्य में बिना विराम चिह्न लिख देना', 'केवल नियमों की सूची बनाना', 'तीन अलग-अलग पन्नों पर लिखना'],
    correct: 0,
    exp: 'परिचय ➔ लाभ व नियम ➔ टीम भावना ➔ प्रेरक संदेश। इसी सहज प्रवाह में 7–8 वाक्य लिखना श्रेष्ठ है।'
  },
  {
    qHi: '‘अनुच्छेद’ शब्द का सही अंग्रेज़ी अर्थ क्या है?',
    qEn: 'What is the correct English translation of "अनुच्छेद लेखन"?',
    options: ['Letter Writing', 'Story Writing', 'Paragraph Writing', 'Dialogue Writing'],
    correct: 2,
    exp: '‘पत्र लेखन’ = Letter Writing, ‘कहानी लेखन’ = Story Writing, ‘संवाद लेखन’ = Dialogue Writing, और <strong>‘अनुच्छेद लेखन’ = Paragraph Writing</strong>!'
  },
  {
    qHi: 'यदि आपने 65 शब्दों का अच्छा अनुच्छेद लिख लिया है, तो अंत में जाँच (Proofread) करते समय क्या देखना चाहिए?',
    qEn: 'When proofreading your finished 65-word Anuchchhed, what should you check?',
    options: ['क्या सारा लेख एक ही पैराग्राफ में है, सभी संकेत-बिंदु आए हैं, और मात्राएँ व ‘।’ सही हैं', 'क्या हर शब्द अंग्रेज़ी में लिखा है', 'क्या 10 अलग-अलग हेडिंग लगी हैं', 'क्या अंतिम वाक्य अधूरा छोड़ दिया है'],
    correct: 0,
    exp: 'अंतिम जाँच के 3 सूत्र: (1) एक ही पैराग्राफ, (2) सारे संकेत-बिंदु शामिल, और (3) शुद्ध वर्तनी व पूर्ण विराम (।)!'
  }
];
