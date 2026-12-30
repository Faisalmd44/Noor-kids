import type { T4 } from '../i18n/types';
import type { AgeGroup } from '../lib/quiz';

export interface Ayah {
  ar: string;
  tr: string;
  meaning: T4;
}

export interface Surah {
  id: string;
  number: number;
  name: string;
  nameAr: string;
  title: T4;
  ayahs: Ayah[];
  ages: AgeGroup[];
  color: string;
}

const a = (ar: string, tr: string, en: string, hing: string, hi: string, ur: string): Ayah => ({
  ar,
  tr,
  meaning: { en, hing, hi, ur },
});

export const SURAHS: readonly Surah[] = [
  {
    id: 'fatiha',
    number: 1,
    name: 'Al-Fatiha',
    nameAr: 'الفاتحة',
    title: { en: 'The Opening', hing: 'Shuruaat', hi: 'शुरुआत', ur: 'آغاز' },
    ages: ['little', 'young'],
    color: '#ffe08a',
    ayahs: [
      a('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', 'Bismillāhir-Raḥmānir-Raḥīm', 'In the name of Allah, the Most Kind, the Most Loving.', 'Allah ke naam se, jo bahut meharbaan aur reham wala hai.', 'अल्लाह के नाम से, जो बहुत मेहरबान और रहम वाला है।', 'اللہ کے نام سے جو بڑا مہربان، نہایت رحم والا ہے۔'),
      a('الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', 'Al-ḥamdu lillāhi Rabbil-ʿālamīn', 'All thanks belong to Allah, Lord of everything.', 'Saari tareef Allah ke liye hai, jo sab jahanon ka Rab hai.', 'सारी तारीफ़ अल्लाह के लिए है, जो सारे जहानों का रब है।', 'سب تعریف اللہ کے لیے ہے جو سارے جہانوں کا رب ہے۔'),
      a('الرَّحْمَٰنِ الرَّحِيمِ', 'Ar-Raḥmānir-Raḥīm', 'The Most Kind, the Most Loving.', 'Bahut meharbaan, bahut reham wala.', 'बहुत मेहरबान, बहुत रहम वाला।', 'بڑا مہربان، نہایت رحم والا۔'),
      a('مَالِكِ يَوْمِ الدِّينِ', 'Māliki yawmid-dīn', 'The King of the Day of Judgement.', 'Qayamat ke din ka Maalik.', 'क़यामत के दिन का मालिक।', 'روزِ جزا کا مالک۔'),
      a('إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', 'Iyyāka naʿbudu wa iyyāka nastaʿīn', 'Only You we worship, and only You we ask for help.', 'Hum sirf Teri ibadat karte hain aur sirf Tujh se madad maangte hain.', 'हम सिर्फ़ तेरी इबादत करते हैं और सिर्फ़ तुझसे मदद माँगते हैं।', 'ہم تیری ہی عبادت کرتے ہیں اور تجھ ہی سے مدد مانگتے ہیں۔'),
      a('اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', 'Ihdinaṣ-ṣirāṭal-mustaqīm', 'Show us the straight path.', 'Humein seedha raasta dikha.', 'हमें सीधा रास्ता दिखा।', 'ہمیں سیدھا راستہ دکھا۔'),
      a('صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ', 'Ṣirāṭal-ladhīna anʿamta ʿalayhim, ghayril-maghḍūbi ʿalayhim wa laḍ-ḍāllīn', 'The path of those You blessed, not of those who went the wrong way.', 'Un logon ka raasta jin par Tune inaam kiya, na ke ghalat raaste walon ka.', 'उन लोगों का रास्ता जिन पर तूने इनाम किया, न कि ग़लत रास्ते वालों का।', 'ان لوگوں کا راستہ جن پر تو نے انعام کیا، نہ کہ غلط راستے والوں کا۔'),
    ],
  },
  {
    id: 'ikhlas',
    number: 112,
    name: 'Al-Ikhlas',
    nameAr: 'الإخلاص',
    title: { en: 'Pure Faith', hing: 'Khalis Imaan', hi: 'ख़ालिस ईमान', ur: 'خالص ایمان' },
    ages: ['little', 'young'],
    color: '#bfe8ff',
    ayahs: [
      a('قُلْ هُوَ اللَّهُ أَحَدٌ', 'Qul huwallāhu aḥad', 'Say: He is Allah, the One.', 'Kaho: Woh Allah ek hai.', 'कहो: वह अल्लाह एक है।', 'کہو: وہ اللہ ایک ہے۔'),
      a('اللَّهُ الصَّمَدُ', 'Allāhuṣ-ṣamad', 'Allah needs nothing, and everything needs Him.', 'Allah ko kisi ki zaroorat nahin, sab ko Uski zaroorat hai.', 'अल्लाह को किसी की ज़रूरत नहीं, सबको उसकी ज़रूरत है।', 'اللہ بے نیاز ہے، سب اس کے محتاج ہیں۔'),
      a('لَمْ يَلِدْ وَلَمْ يُولَدْ', 'Lam yalid wa lam yūlad', 'He has no children and no parents.', 'Na Uski koi aulaad hai, na Woh kisi ki aulaad hai.', 'न उसकी कोई औलाद है, न वह किसी की औलाद है।', 'نہ اس کی کوئی اولاد ہے اور نہ وہ کسی کی اولاد ہے۔'),
      a('وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ', 'Wa lam yakul-lahū kufuwan aḥad', 'And there is nothing like Him.', 'Aur koi bhi Uske jaisa nahin.', 'और कोई भी उसके जैसा नहीं।', 'اور کوئی اس کے برابر نہیں۔'),
    ],
  },
  {
    id: 'falaq',
    number: 113,
    name: 'Al-Falaq',
    nameAr: 'الفلق',
    title: { en: 'The Daybreak', hing: 'Subah ki Roshni', hi: 'सुबह की रोशनी', ur: 'صبح کی روشنی' },
    ages: ['little', 'young'],
    color: '#ffd1dc',
    ayahs: [
      a('قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', 'Qul aʿūdhu bi Rabbil-falaq', 'Say: I ask the Lord of the morning to keep me safe,', 'Kaho: Main subah ke Rab ki panaah maangta hoon,', 'कहो: मैं सुबह के रब की पनाह माँगता हूँ,', 'کہو: میں صبح کے رب کی پناہ مانگتا ہوں،'),
      a('مِن شَرِّ مَا خَلَقَ', 'Min sharri mā khalaq', 'from the harm of things He made,', 'har us cheez ki buraai se jo Usne banayi,', 'हर उस चीज़ की बुराई से जो उसने बनाई,', 'ہر اس چیز کے شر سے جو اس نے پیدا کی،'),
      a('وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ', 'Wa min sharri ghāsiqin idhā waqab', 'from the harm of the dark night,', 'andheri raat ki buraai se,', 'अँधेरी रात की बुराई से,', 'اندھیری رات کے شر سے،'),
      a('وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ', 'Wa min sharrin-naffāthāti fil-ʿuqad', 'from the harm of those who do magic,', 'jaadu karne walon ki buraai se,', 'जादू करने वालों की बुराई से,', 'جادو کرنے والوں کے شر سے،'),
      a('وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ', 'Wa min sharri ḥāsidin idhā ḥasad', 'and from the harm of a jealous person.', 'aur jalne wale ki buraai se.', 'और जलने वाले की बुराई से।', 'اور حسد کرنے والے کے شر سے۔'),
    ],
  },
  {
    id: 'nas',
    number: 114,
    name: 'An-Nas',
    nameAr: 'الناس',
    title: { en: 'Mankind', hing: 'Insaan', hi: 'इंसान', ur: 'انسان' },
    ages: ['little', 'young'],
    color: '#c9f2d9',
    ayahs: [
      a('قُلْ أَعُوذُ بِرَبِّ النَّاسِ', 'Qul aʿūdhu bi Rabbin-nās', 'Say: I ask the Lord of people to keep me safe,', 'Kaho: Main logon ke Rab ki panaah maangta hoon,', 'कहो: मैं लोगों के रब की पनाह माँगता हूँ,', 'کہو: میں لوگوں کے رب کی پناہ مانگتا ہوں،'),
      a('مَلِكِ النَّاسِ', 'Malikin-nās', 'the King of people,', 'logon ke Baadshah ki,', 'लोगों के बादशाह की,', 'لوگوں کے بادشاہ کی،'),
      a('إِلَٰهِ النَّاسِ', 'Ilāhin-nās', 'the God of people,', 'logon ke Maabood ki,', 'लोगों के माबूद की,', 'لوگوں کے معبود کی،'),
      a('مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ', 'Min sharril-waswāsil-khannās', 'from the harm of the sneaky whisperer,', 'chhup kar waswasa daalne wale ki buraai se,', 'छुपकर वसवसा डालने वाले की बुराई से,', 'چھپ کر وسوسہ ڈالنے والے کے شر سے،'),
      a('الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ', 'Alladhī yuwaswisu fī ṣudūrin-nās', 'who whispers bad ideas into people’s hearts,', 'jo logon ke dil mein buri baatein daalta hai,', 'जो लोगों के दिल में बुरी बातें डालता है,', 'جو لوگوں کے دلوں میں وسوسے ڈالتا ہے،'),
      a('مِنَ الْجِنَّةِ وَالنَّاسِ', 'Minal-jinnati wan-nās', 'whether from jinn or from people.', 'chahe woh jinn mein se ho ya insaanon mein se.', 'चाहे वह जिन्नों में से हो या इंसानों में से।', 'چاہے وہ جنوں میں سے ہو یا انسانوں میں سے۔'),
    ],
  },
  {
    id: 'kawthar',
    number: 108,
    name: 'Al-Kawthar',
    nameAr: 'الكوثر',
    title: { en: 'Plenty of Good', hing: 'Bahut Saari Bhalaai', hi: 'बहुत सारी भलाई', ur: 'بہت ساری بھلائی' },
    ages: ['little', 'young'],
    color: '#dcd3ff',
    ayahs: [
      a('إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ', 'Innā aʿṭaynākal-kawthar', 'We have given you so much good (Al-Kawthar).', 'Humne aapko bahut saari bhalaai (Kausar) di hai.', 'हमने आपको बहुत सारी भलाई (कौसर) दी है।', 'ہم نے آپ کو کوثر (بہت بھلائی) عطا کی ہے۔'),
      a('فَصَلِّ لِرَبِّكَ وَانْحَرْ', 'Faṣalli li Rabbika wanḥar', 'So pray to your Lord and offer a sacrifice.', 'To apne Rab ke liye namaz padho aur qurbani karo.', 'तो अपने रब के लिए नमाज़ पढ़ो और क़ुर्बानी करो।', 'تو اپنے رب کے لیے نماز پڑھیں اور قربانی کریں۔'),
      a('إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ', 'Inna shāniʾaka huwal-abtar', 'Surely the one who hates you is the one cut off from good.', 'Beshak aapse nafrat karne wala hi bhalaai se khaali hai.', 'बेशक आपसे नफ़रत करने वाला ही भलाई से ख़ाली है।', 'بے شک آپ کا دشمن ہی بے نام و نشان ہے۔'),
    ],
  },
  {
    id: 'asr',
    number: 103,
    name: 'Al-Asr',
    nameAr: 'العصر',
    title: { en: 'Time', hing: 'Waqt', hi: 'वक़्त', ur: 'زمانہ' },
    ages: ['young'],
    color: '#ffe2c2',
    ayahs: [
      a('وَالْعَصْرِ', 'Wal-ʿaṣr', 'By time!', 'Zamane ki qasam!', 'ज़माने की क़सम!', 'زمانے کی قسم!'),
      a('إِنَّ الْإِنسَانَ لَفِي خُسْرٍ', 'Innal-insāna lafī khusr', 'People are surely losing,', 'Beshak insaan nuqsaan mein hai,', 'बेशक इंसान नुक़सान में है,', 'بے شک انسان خسارے میں ہے،'),
      a('إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ', 'Illal-ladhīna āmanū wa ʿamiluṣ-ṣāliḥāti wa tawāṣaw bil-ḥaqqi wa tawāṣaw biṣ-ṣabr', 'except those who believe, do good, and remind each other of truth and patience.', 'siwaye unke jo imaan laaye, achhe kaam kiye, aur ek doosre ko sach aur sabr ki naseehat ki.', 'सिवाय उनके जो ईमान लाए, अच्छे काम किए, और एक-दूसरे को सच और सब्र की नसीहत की।', 'سوائے ان کے جو ایمان لائے، نیک عمل کیے اور ایک دوسرے کو حق اور صبر کی تلقین کی۔'),
    ],
  },
  {
    id: 'kafirun',
    number: 109,
    name: 'Al-Kafirun',
    nameAr: 'الكافرون',
    title: { en: 'The Disbelievers', hing: 'Inkaar Karne Wale', hi: 'इनकार करने वाले', ur: 'انکار کرنے والے' },
    ages: ['young'],
    color: '#d7f0ff',
    ayahs: [
      a('قُلْ يَا أَيُّهَا الْكَافِرُونَ', 'Qul yā ayyuhal-kāfirūn', 'Say: O you who do not believe,', 'Kaho: Ae inkaar karne walo,', 'कहो: ऐ इनकार करने वालो,', 'کہو: اے کافرو،'),
      a('لَا أَعْبُدُ مَا تَعْبُدُونَ', 'Lā aʿbudu mā taʿbudūn', 'I do not worship what you worship,', 'main uski ibadat nahin karta jiski tum karte ho,', 'मैं उसकी इबादत नहीं करता जिसकी तुम करते हो,', 'میں ان کی عبادت نہیں کرتا جن کی تم کرتے ہو،'),
      a('وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ', 'Wa lā antum ʿābidūna mā aʿbud', 'and you do not worship what I worship.', 'aur na tum uski ibadat karte ho jiski main karta hoon.', 'और न तुम उसकी इबादत करते हो जिसकी मैं करता हूँ।', 'اور نہ تم اس کی عبادت کرتے ہو جس کی میں کرتا ہوں۔'),
      a('وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ', 'Wa lā ana ʿābidum-mā ʿabadtum', 'I will never worship what you worship,', 'Aur na main kabhi uski ibadat karunga jiski tum karte ho,', 'और न मैं कभी उसकी इबादत करूँगा जिसकी तुम करते हो,', 'اور نہ میں ان کی عبادت کرنے والا ہوں جن کی تم نے کی،'),
      a('وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ', 'Wa lā antum ʿābidūna mā aʿbud', 'and you do not worship what I worship.', 'aur na tum uski ibadat karte ho jiski main karta hoon.', 'और न तुम उसकी इबादत करते हो जिसकी मैं करता हूँ।', 'اور نہ تم اس کی عبادت کرنے والے ہو جس کی میں کرتا ہوں۔'),
      a('لَكُمْ دِينُكُمْ وَلِيَ دِينِ', 'Lakum dīnukum wa liya dīn', 'You have your religion, and I have mine.', 'Tumhare liye tumhara deen, aur mere liye mera deen.', 'तुम्हारे लिए तुम्हारा दीन, और मेरे लिए मेरा दीन।', 'تمہارے لیے تمہارا دین اور میرے لیے میرا دین۔'),
    ],
  },
  {
    id: 'nasr',
    number: 110,
    name: 'An-Nasr',
    nameAr: 'النصر',
    title: { en: 'The Help', hing: 'Madad', hi: 'मदद', ur: 'مدد' },
    ages: ['young'],
    color: '#fff1a8',
    ayahs: [
      a('إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ', 'Idhā jāʾa naṣrullāhi wal-fatḥ', 'When Allah’s help and victory come,', 'Jab Allah ki madad aur fatah aa jaaye,', 'जब अल्लाह की मदद और फ़तह आ जाए,', 'جب اللہ کی مدد اور فتح آ جائے،'),
      a('وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا', 'Wa raʾaytan-nāsa yadkhulūna fī dīnillāhi afwājā', 'and you see people joining Allah’s religion in big groups,', 'aur aap logon ko giroh ke giroh Allah ke deen mein aate dekhein,', 'और आप लोगों को झुंड के झुंड अल्लाह के दीन में आते देखें,', 'اور آپ لوگوں کو فوج در فوج اللہ کے دین میں داخل ہوتے دیکھیں،'),
      a('فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا', 'Fasabbiḥ biḥamdi Rabbika wastaghfirh, innahū kāna tawwābā', 'then praise your Lord and ask His forgiveness. He always forgives.', 'to apne Rab ki tareef ke saath tasbeeh karo aur maafi maango. Woh bahut maaf karne wala hai.', 'तो अपने रब की तारीफ़ के साथ तस्बीह करो और माफ़ी माँगो। वह बहुत माफ़ करने वाला है।', 'تو اپنے رب کی حمد کے ساتھ تسبیح کریں اور اس سے بخشش مانگیں۔ بے شک وہ بڑا توبہ قبول کرنے والا ہے۔'),
    ],
  },
];

/** Ayat-ul-Kursi (Al-Baqarah 2:255), split into short phrases for children. */
export const AYAT_UL_KURSI: Surah = {
  id: 'kursi',
  number: 2,
  name: 'Ayat-ul-Kursi',
  nameAr: 'آية الكرسي',
  title: { en: 'The Verse of the Throne', hing: 'Ayat-ul-Kursi', hi: 'आयतुल कुर्सी', ur: 'آیت الکرسی' },
  ages: ['little', 'young'],
  color: '#c7d2ff',
  ayahs: [
    a('اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ', 'Allāhu lā ilāha illā huwal-Ḥayyul-Qayyūm', 'Allah! There is no god but Him, the Ever-Living, who takes care of everything.', 'Allah! Uske siwa koi maabood nahin, Woh hamesha zinda hai aur sab ko sambhalne wala hai.', 'अल्लाह! उसके सिवा कोई माबूद नहीं, वह हमेशा ज़िंदा है और सबको सँभालने वाला है।', 'اللہ! اس کے سوا کوئی معبود نہیں، وہ ہمیشہ زندہ اور سب کو تھامنے والا ہے۔'),
    a('لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ', 'Lā taʾkhudhuhū sinatuw-wa lā nawm', 'He never gets sleepy and never sleeps.', 'Usse na oongh aati hai, na neend.', 'उसे न ऊँघ आती है, न नींद।', 'اسے نہ اونگھ آتی ہے نہ نیند۔'),
    a('لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ', 'Lahū mā fis-samāwāti wa mā fil-arḍ', 'Everything in the skies and the earth belongs to Him.', 'Aasmanon aur zameen mein jo kuch hai, sab Uska hai.', 'आसमानों और ज़मीन में जो कुछ है, सब उसका है।', 'آسمانوں اور زمین میں جو کچھ ہے سب اسی کا ہے۔'),
    a('مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ', 'Man dhal-ladhī yashfaʿu ʿindahū illā bi-idhnih', 'No one can speak for others to Him without His permission.', 'Kaun hai jo Uski ijazat ke baghair Uske saamne sifarish kare?', 'कौन है जो उसकी इजाज़त के बग़ैर उसके सामने सिफ़ारिश करे?', 'کون ہے جو اس کی اجازت کے بغیر اس کے پاس سفارش کرے؟'),
    a('يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ', 'Yaʿlamu mā bayna aydīhim wa mā khalfahum', 'He knows what is in front of them and what is behind them.', 'Woh jaanta hai jo unke aage hai aur jo unke peechhe hai.', 'वह जानता है जो उनके आगे है और जो उनके पीछे है।', 'وہ جانتا ہے جو ان کے آگے ہے اور جو ان کے پیچھے ہے۔'),
    a('وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ', 'Wa lā yuḥīṭūna bishayʾim-min ʿilmihī illā bimā shāʾ', 'People only know what He lets them know.', 'Log Uske ilm mein se utna hi jaante hain jitna Woh chahe.', 'लोग उसके इल्म में से उतना ही जानते हैं जितना वह चाहे।', 'لوگ اس کے علم میں سے اتنا ہی جانتے ہیں جتنا وہ چاہے۔'),
    a('وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ', 'Wasiʿa kursiyyuhus-samāwāti wal-arḍ', 'His Kursi is bigger than the skies and the earth.', 'Uski Kursi aasmanon aur zameen se bhi badi hai.', 'उसकी कुर्सी आसमानों और ज़मीन से भी बड़ी है।', 'اس کی کرسی آسمانوں اور زمین پر چھائی ہوئی ہے۔'),
    a('وَلَا يَئُودُهُ حِفْظُهُمَا', 'Wa lā yaʾūduhū ḥifẓuhumā', 'Looking after them never makes Him tired.', 'Unki hifazat Usse bilkul nahin thakaati.', 'उनकी हिफ़ाज़त उसे बिल्कुल नहीं थकाती।', 'ان کی حفاظت اسے نہیں تھکاتی۔'),
    a('وَهُوَ الْعَلِيُّ الْعَظِيمُ', 'Wa huwal-ʿAliyyul-ʿAẓīm', 'He is the Most High, the Greatest.', 'Woh sab se buland, sab se azeem hai.', 'वह सबसे बुलंद, सबसे अज़ीम है।', 'وہ سب سے بلند، بڑی عظمت والا ہے۔'),
  ],
};

export const surahById = (id: string): Surah | undefined =>
  id === AYAT_UL_KURSI.id ? AYAT_UL_KURSI : SURAHS.find((s) => s.id === id);
