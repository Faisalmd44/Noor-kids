import type { T4 } from '../i18n/types';
import type { AgeGroup } from '../lib/quiz';
import type { IconName } from '../components/art/Icon';

export interface Dua {
  id: string;
  /** Recording file name in public/audio/duas/ (without .mp3). */
  audio: string;
  icon: IconName;
  color: string;
  title: T4;
  /** When to say it, as a short quiz-friendly phrase. */
  when: T4;
  ar: string;
  tr: string;
  meaning: T4;
  source: string;
  ages: AgeGroup[];
}

export const DUAS: readonly Dua[] = [
  {
    id: 'wake',
    audio: 'waking-up',
    icon: 'sun',
    color: '#ffe08a',
    title: { en: 'Waking Up', hing: 'Neend se Uthne ki Dua', hi: 'नींद से उठने की दुआ', ur: 'نیند سے جاگنے کی دعا' },
    when: { en: 'When you wake up', hing: 'Jab subah utho', hi: 'जब सुबह उठो', ur: 'جب صبح اٹھو' },
    ar: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    tr: 'Al-ḥamdu lillāhil-ladhī aḥyānā baʿda mā amātanā wa ilayhin-nushūr',
    meaning: {
      en: 'Thank You Allah for waking us up after sleep. To You we will all return.',
      hing: 'Shukriya Allah, jisne humein neend ke baad jagaya. Usi ki taraf humein laut kar jaana hai.',
      hi: 'शुक्रिया अल्लाह, जिसने हमें नींद के बाद जगाया। उसी की तरफ़ हमें लौटकर जाना है।',
      ur: 'سب تعریف اللہ کے لیے جس نے ہمیں سونے کے بعد جگایا اور اسی کی طرف لوٹ کر جانا ہے۔',
    },
    source: 'Bukhari 6312',
    ages: ['little', 'young'],
  },
  {
    id: 'sleep',
    audio: 'sleeping',
    icon: 'moon',
    color: '#c7d2ff',
    title: { en: 'Before Sleeping', hing: 'Sone ki Dua', hi: 'सोने की दुआ', ur: 'سونے کی دعا' },
    when: { en: 'Before you sleep', hing: 'Sone se pehle', hi: 'सोने से पहले', ur: 'سونے سے پہلے' },
    ar: 'اللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا',
    tr: 'Allāhumma bismika amūtu wa aḥyā',
    meaning: {
      en: 'O Allah, with Your name I sleep and I wake up.',
      hing: 'Ae Allah, Tere naam se main sota hoon aur jaagta hoon.',
      hi: 'ऐ अल्लाह, तेरे नाम से मैं सोता हूँ और जागता हूँ।',
      ur: 'اے اللہ! تیرے نام کے ساتھ میں سوتا اور جاگتا ہوں۔',
    },
    source: 'Bukhari 6324',
    ages: ['little', 'young'],
  },
  {
    id: 'eat-before',
    audio: 'before-eating',
    icon: 'plate',
    color: '#ffd3b5',
    title: { en: 'Before Eating', hing: 'Khane se Pehle', hi: 'खाने से पहले', ur: 'کھانے سے پہلے' },
    when: { en: 'Before you eat', hing: 'Khana khane se pehle', hi: 'खाना खाने से पहले', ur: 'کھانا کھانے سے پہلے' },
    ar: 'بِسْمِ اللَّهِ',
    tr: 'Bismillāh',
    meaning: {
      en: 'In the name of Allah. (Forgot? Say: Bismillāhi awwalahū wa ākhirah.)',
      hing: 'Allah ke naam se. (Bhool gaye? Kaho: Bismillahi awwalahu wa aakhirah.)',
      hi: 'अल्लाह के नाम से। (भूल गए? कहो: बिस्मिल्लाहि अव्वलहू व आख़िरह।)',
      ur: 'اللہ کے نام سے۔ (بھول جاؤ تو کہو: بسم اللہ اولہ و آخرہ)',
    },
    source: 'Abu Dawud 3767, Tirmidhi 1858',
    ages: ['little', 'young'],
  },
  {
    id: 'eat-after',
    audio: 'after-eating',
    icon: 'plateDone',
    color: '#c9f2d9',
    title: { en: 'After Eating', hing: 'Khane ke Baad', hi: 'खाने के बाद', ur: 'کھانے کے بعد' },
    when: { en: 'After you finish eating', hing: 'Khana khatam karke', hi: 'खाना ख़त्म करके', ur: 'کھانا ختم کر کے' },
    ar: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ',
    tr: 'Al-ḥamdu lillāhil-ladhī aṭʿamanā wa saqānā wa jaʿalanā muslimīn',
    meaning: {
      en: 'Thank You Allah, who gave us food and drink and made us Muslims.',
      hing: 'Shukriya Allah, jisne humein khilaya, pilaya aur Musalman banaya.',
      hi: 'शुक्रिया अल्लाह, जिसने हमें खिलाया, पिलाया और मुसलमान बनाया।',
      ur: 'سب تعریف اللہ کے لیے جس نے ہمیں کھلایا، پلایا اور مسلمان بنایا۔',
    },
    source: 'Abu Dawud 3850, Tirmidhi 3457',
    ages: ['little', 'young'],
  },
  {
    id: 'toilet-in',
    audio: 'entering-washroom',
    icon: 'doorIn',
    color: '#bfe8ff',
    title: { en: 'Entering the Washroom', hing: 'Bathroom Jaane ki Dua', hi: 'बाथरूम जाने की दुआ', ur: 'بیت الخلا جانے کی دعا' },
    when: { en: 'Before going into the washroom', hing: 'Bathroom jaane se pehle', hi: 'बाथरूम जाने से पहले', ur: 'بیت الخلا جانے سے پہلے' },
    ar: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ',
    tr: 'Allāhumma innī aʿūdhu bika minal-khubuthi wal-khabāʾith',
    meaning: {
      en: 'O Allah, keep me safe from all bad and harmful things.',
      hing: 'Ae Allah, mujhe har buri aur nuqsaan wali cheez se bacha.',
      hi: 'ऐ अल्लाह, मुझे हर बुरी और नुक़सान वाली चीज़ से बचा।',
      ur: 'اے اللہ! میں ناپاک جنوں اور ہر بری چیز سے تیری پناہ مانگتا ہوں۔',
    },
    source: 'Bukhari 142, Muslim 375',
    ages: ['little', 'young'],
  },
  {
    id: 'toilet-out',
    audio: 'leaving-washroom',
    icon: 'doorOut',
    color: '#d7f0ff',
    title: { en: 'Leaving the Washroom', hing: 'Bathroom se Nikalne ki Dua', hi: 'बाथरूम से निकलने की दुआ', ur: 'بیت الخلا سے نکلنے کی دعا' },
    when: { en: 'After coming out of the washroom', hing: 'Bathroom se bahar aakar', hi: 'बाथरूम से बाहर आकर', ur: 'بیت الخلا سے باہر آ کر' },
    ar: 'غُفْرَانَكَ',
    tr: 'Ghufrānak',
    meaning: {
      en: 'O Allah, I ask for Your forgiveness.',
      hing: 'Ae Allah, main Tujh se maafi maangta hoon.',
      hi: 'ऐ अल्लाह, मैं तुझसे माफ़ी माँगता हूँ।',
      ur: 'اے اللہ! میں تجھ سے بخشش مانگتا ہوں۔',
    },
    source: 'Abu Dawud 30, Tirmidhi 7',
    ages: ['little', 'young'],
  },
  {
    id: 'travel',
    audio: 'travelling',
    icon: 'car',
    color: '#ffe2c2',
    title: { en: 'Travelling', hing: 'Safar ki Dua', hi: 'सफ़र की दुआ', ur: 'سفر کی دعا' },
    when: { en: 'When you sit in a car, bus or plane', hing: 'Gaadi, bus ya jahaz mein baith kar', hi: 'गाड़ी, बस या जहाज़ में बैठकर', ur: 'گاڑی، بس یا جہاز میں بیٹھ کر' },
    ar: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ',
    tr: 'Subḥānal-ladhī sakhkhara lanā hādhā wa mā kunnā lahū muqrinīn, wa innā ilā Rabbinā lamunqalibūn',
    meaning: {
      en: 'Glory to Allah who made this ride easy for us. We could not do it alone, and to our Lord we will return.',
      hing: 'Paak hai woh Allah jisne is sawaari ko hamare kaabu mein kiya. Hum khud yeh nahin kar sakte the, aur hum apne Rab ki taraf lautne wale hain.',
      hi: 'पाक है वह अल्लाह जिसने इस सवारी को हमारे क़ाबू में किया। हम ख़ुद यह नहीं कर सकते थे, और हम अपने रब की तरफ़ लौटने वाले हैं।',
      ur: 'پاک ہے وہ ذات جس نے اس سواری کو ہمارے قابو میں کیا، ہم خود ایسا نہ کر سکتے تھے، اور ہم اپنے رب کی طرف لوٹنے والے ہیں۔',
    },
    source: 'Quran 43:13–14, Muslim 1342',
    ages: ['young'],
  },
  {
    id: 'home-out',
    audio: 'leaving-home',
    icon: 'houseOut',
    color: '#ffd1dc',
    title: { en: 'Leaving Home', hing: 'Ghar se Nikalne ki Dua', hi: 'घर से निकलने की दुआ', ur: 'گھر سے نکلنے کی دعا' },
    when: { en: 'When you go out of the house', hing: 'Ghar se bahar jaate waqt', hi: 'घर से बाहर जाते वक़्त', ur: 'گھر سے باہر جاتے وقت' },
    ar: 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    tr: 'Bismillāhi tawakkaltu ʿalallāh, wa lā ḥawla wa lā quwwata illā billāh',
    meaning: {
      en: 'In the name of Allah, I trust Allah. All strength comes only from Allah.',
      hing: 'Allah ke naam se, maine Allah par bharosa kiya. Saari taaqat sirf Allah se hai.',
      hi: 'अल्लाह के नाम से, मैंने अल्लाह पर भरोसा किया। सारी ताक़त सिर्फ़ अल्लाह से है।',
      ur: 'اللہ کے نام سے، میں نے اللہ پر بھروسہ کیا، اور ساری طاقت صرف اللہ ہی سے ہے۔',
    },
    source: 'Abu Dawud 5095, Tirmidhi 3426',
    ages: ['young'],
  },
  {
    id: 'masjid',
    audio: 'entering-masjid',
    icon: 'mosque',
    color: '#c9f2d9',
    title: { en: 'Entering the Masjid', hing: 'Masjid mein Jaane ki Dua', hi: 'मस्जिद में जाने की दुआ', ur: 'مسجد میں داخل ہونے کی دعا' },
    when: { en: 'When you enter the masjid', hing: 'Masjid mein daakhil hote waqt', hi: 'मस्जिद में दाख़िल होते वक़्त', ur: 'مسجد میں داخل ہوتے وقت' },
    ar: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    tr: 'Allāhummaftaḥ lī abwāba raḥmatik',
    meaning: {
      en: 'O Allah, open the doors of Your mercy for me.',
      hing: 'Ae Allah, mere liye apni rehmat ke darwaze khol de.',
      hi: 'ऐ अल्लाह, मेरे लिए अपनी रहमत के दरवाज़े खोल दे।',
      ur: 'اے اللہ! میرے لیے اپنی رحمت کے دروازے کھول دے۔',
    },
    source: 'Muslim 713',
    ages: ['young'],
  },
  {
    id: 'knowledge',
    audio: 'more-knowledge',
    icon: 'book',
    color: '#dcd3ff',
    title: { en: 'For More Knowledge', hing: 'Ilm ki Dua', hi: 'इल्म की दुआ', ur: 'علم کی دعا' },
    when: { en: 'Before you study', hing: 'Padhai se pehle', hi: 'पढ़ाई से पहले', ur: 'پڑھائی سے پہلے' },
    ar: 'رَّبِّ زِدْنِي عِلْمًا',
    tr: 'Rabbi zidnī ʿilmā',
    meaning: {
      en: 'My Lord, give me more knowledge.',
      hing: 'Ae mere Rab, mere ilm mein izafa farma.',
      hi: 'ऐ मेरे रब, मेरे इल्म में इज़ाफ़ा फ़रमा।',
      ur: 'اے میرے رب! میرے علم میں اضافہ فرما۔',
    },
    source: 'Quran 20:114',
    ages: ['little', 'young'],
  },
  {
    id: 'parents',
    audio: 'for-parents',
    icon: 'heart',
    color: '#ffc9d9',
    title: { en: 'For Parents', hing: 'Walidain ke liye Dua', hi: 'वालिदैन के लिए दुआ', ur: 'والدین کے لیے دعا' },
    when: { en: 'To pray for your mum and dad', hing: 'Ammi Abbu ke liye dua karte waqt', hi: 'अम्मी अब्बू के लिए दुआ करते वक़्त', ur: 'امی ابو کے لیے دعا کرتے وقت' },
    ar: 'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    tr: 'Rabbir-ḥamhumā kamā rabbayānī ṣaghīrā',
    meaning: {
      en: 'My Lord, be kind to them as they took care of me when I was little.',
      hing: 'Ae mere Rab, un par reham farma jaise unhone mujhe bachpan mein paala.',
      hi: 'ऐ मेरे रब, उन पर रहम फ़रमा जैसे उन्होंने मुझे बचपन में पाला।',
      ur: 'اے میرے رب! ان دونوں پر رحم فرما جیسے انہوں نے مجھے بچپن میں پالا۔',
    },
    source: 'Quran 17:24',
    ages: ['little', 'young'],
  },
  {
    id: 'sneeze',
    audio: 'after-sneezing',
    icon: 'sparkle',
    color: '#fff1a8',
    title: { en: 'After Sneezing', hing: 'Chheenk ke Baad', hi: 'छींक के बाद', ur: 'چھینک کے بعد' },
    when: { en: 'When you sneeze', hing: 'Jab chheenk aaye', hi: 'जब छींक आए', ur: 'جب چھینک آئے' },
    ar: 'الْحَمْدُ لِلَّهِ',
    tr: 'Al-ḥamdu lillāh',
    meaning: {
      en: 'All praise is for Allah. (Others reply: Yarḥamukallāh — may Allah have mercy on you.)',
      hing: 'Saari tareef Allah ke liye. (Sunne wala kahe: Yarhamukallah — Allah tum par reham kare.)',
      hi: 'सारी तारीफ़ अल्लाह के लिए। (सुनने वाला कहे: यरहमुकल्लाह — अल्लाह तुम पर रहम करे।)',
      ur: 'سب تعریف اللہ کے لیے۔ (سننے والا کہے: یرحمک اللہ — اللہ تم پر رحم کرے۔)',
    },
    source: 'Bukhari 6224',
    ages: ['little', 'young'],
  },
];

export const duaById = (id: string) => DUAS.find((d) => d.id === id);
