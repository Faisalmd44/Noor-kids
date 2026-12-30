import type { T4 } from '../i18n/types';
import type { PoseName } from '../components/art/Pose';

export interface GuideStep {
  pose: PoseName;
  title: T4;
  text: T4;
  /** Optional words to say, in Arabic with transliteration. */
  say?: { ar: string; tr: string };
  /** How many times, shown as a badge (e.g. 3×). */
  times?: number;
}

export interface Guide {
  id: 'wudu' | 'salah';
  title: T4;
  color: string;
  steps: GuideStep[];
  note: T4;
}

const t = (en: string, hing: string, hi: string, ur: string): T4 => ({ en, hing, hi, ur });

export const WUDU: Guide = {
  id: 'wudu',
  color: '#bfe8ff',
  title: t('How to Make Wudu', 'Wuzu ka Tareeqa', 'वुज़ू का तरीक़ा', 'وضو کا طریقہ'),
  note: t(
    'Wudu washes away little mistakes and gets us ready to pray.',
    'Wuzu chhoti ghaltiyon ko dho deta hai aur humein namaz ke liye tayyar karta hai.',
    'वुज़ू छोटी ग़लतियों को धो देता है और हमें नमाज़ के लिए तैयार करता है।',
    'وضو چھوٹے گناہوں کو دھو دیتا ہے اور ہمیں نماز کے لیے تیار کرتا ہے۔',
  ),
  steps: [
    {
      pose: 'heartIntent',
      title: t('Intention & Bismillah', 'Niyyat aur Bismillah', 'नीयत और बिस्मिल्लाह', 'نیت اور بسم اللہ'),
      text: t('Make the intention in your heart and say Bismillah.', 'Dil mein niyyat karo aur Bismillah kaho.', 'दिल में नीयत करो और बिस्मिल्लाह कहो।', 'دل میں نیت کرو اور بسم اللہ کہو۔'),
      say: { ar: 'بِسْمِ اللَّهِ', tr: 'Bismillāh' },
    },
    {
      pose: 'washHands',
      times: 3,
      title: t('Wash Hands', 'Haath Dho', 'हाथ धोओ', 'ہاتھ دھوؤ'),
      text: t('Wash both hands up to the wrists, between the fingers too.', 'Dono haath kalaai tak dho, ungliyon ke beech bhi.', 'दोनों हाथ कलाई तक धोओ, उँगलियों के बीच भी।', 'دونوں ہاتھ کلائی تک دھوؤ، انگلیوں کے بیچ بھی۔'),
    },
    {
      pose: 'mouth',
      times: 3,
      title: t('Rinse Mouth', 'Kulli Karo', 'कुल्ली करो', 'کلی کرو'),
      text: t('Take water in your mouth, swish it around and spit it out.', 'Munh mein paani lo, ghumao aur bahar nikaal do.', 'मुँह में पानी लो, घुमाओ और बाहर निकाल दो।', 'منہ میں پانی لو، گھماؤ اور باہر نکال دو۔'),
    },
    {
      pose: 'nose',
      times: 3,
      title: t('Clean Nose', 'Naak Saaf Karo', 'नाक साफ़ करो', 'ناک صاف کرو'),
      text: t('Sniff a little water gently into your nose and blow it out.', 'Naak mein halka sa paani daalo aur saaf karo.', 'नाक में हल्का सा पानी डालो और साफ़ करो।', 'ناک میں ہلکا سا پانی ڈالو اور صاف کرو۔'),
    },
    {
      pose: 'face',
      times: 3,
      title: t('Wash Face', 'Chehra Dho', 'चेहरा धोओ', 'چہرہ دھوؤ'),
      text: t('Wash your whole face, from forehead to chin and ear to ear.', 'Poora chehra dho, maathe se thodi tak aur ek kaan se doosre kaan tak.', 'पूरा चेहरा धोओ, माथे से ठोड़ी तक और एक कान से दूसरे कान तक।', 'پورا چہرہ دھوؤ، پیشانی سے ٹھوڑی تک اور ایک کان سے دوسرے کان تک۔'),
    },
    {
      pose: 'arms',
      times: 3,
      title: t('Wash Arms', 'Baazu Dho', 'बाज़ू धोओ', 'بازو دھوؤ'),
      text: t('Wash your right arm up to the elbow, then your left arm.', 'Pehle daayaan baazu kohni tak dho, phir baayaan.', 'पहले दायाँ बाज़ू कोहनी तक धोओ, फिर बायाँ।', 'پہلے دایاں بازو کہنی تک دھوؤ، پھر بایاں۔'),
    },
    {
      pose: 'head',
      title: t('Wipe Head', 'Sar ka Masah', 'सर का मसह', 'سر کا مسح'),
      text: t('With wet hands, wipe over your head from front to back and back again.', 'Geele haathon se sar par aage se peechhe aur wapas masah karo.', 'गीले हाथों से सर पर आगे से पीछे और वापस मसह करो।', 'گیلے ہاتھوں سے سر پر آگے سے پیچھے اور واپس مسح کرو۔'),
    },
    {
      pose: 'ears',
      title: t('Wipe Ears', 'Kaanon ka Masah', 'कानों का मसह', 'کانوں کا مسح'),
      text: t('Wipe inside your ears with your fingers and behind them with your thumbs.', 'Ungliyon se kaan ke andar aur angoothe se peechhe masah karo.', 'उँगलियों से कान के अंदर और अँगूठे से पीछे मसह करो।', 'انگلیوں سے کان کے اندر اور انگوٹھے سے پیچھے مسح کرو۔'),
    },
    {
      pose: 'feet',
      times: 3,
      title: t('Wash Feet', 'Pair Dho', 'पैर धोओ', 'پاؤں دھوؤ'),
      text: t('Wash your right foot up to the ankle, then your left, between the toes too.', 'Pehle daayaan pair takhne tak dho, phir baayaan, ungliyon ke beech bhi.', 'पहले दायाँ पैर टख़ने तक धोओ, फिर बायाँ, उँगलियों के बीच भी।', 'پہلے دایاں پاؤں ٹخنے تک دھوؤ، پھر بایاں، انگلیوں کے بیچ بھی۔'),
    },
    {
      pose: 'dua',
      title: t('Dua after Wudu', 'Wuzu ke Baad Dua', 'वुज़ू के बाद दुआ', 'وضو کے بعد دعا'),
      text: t('Raise your finger and say the Shahadah. MashaAllah, you are ready to pray!', 'Ungli utha kar Kalima-e-Shahadat padho. MashaAllah, ab tum namaz ke liye tayyar ho!', 'उँगली उठाकर कलिमा-ए-शहादत पढ़ो। माशाअल्लाह, अब तुम नमाज़ के लिए तैयार हो!', 'انگلی اٹھا کر کلمہ شہادت پڑھو۔ ماشاءاللہ، اب تم نماز کے لیے تیار ہو!'),
      say: {
        ar: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
        tr: 'Ashhadu an lā ilāha illallāhu waḥdahū lā sharīka lah, wa ashhadu anna Muḥammadan ʿabduhū wa rasūluh',
      },
    },
  ],
};

export const SALAH: Guide = {
  id: 'salah',
  color: '#c9f2d9',
  title: t('How to Pray 2 Rakat', '2 Rakat Namaz ka Tareeqa', '2 रकअत नमाज़ का तरीक़ा', 'دو رکعت نماز کا طریقہ'),
  note: t(
    'Families and masjids may do some small things a little differently. Learn with your parents!',
    'Kuch chhoti baatein alag gharon aur masjidon mein thodi alag ho sakti hain. Apne Ammi Abbu ke saath seekho!',
    'कुछ छोटी बातें अलग घरों और मस्जिदों में थोड़ी अलग हो सकती हैं। अपने अम्मी अब्बू के साथ सीखो!',
    'کچھ چھوٹی باتیں مختلف گھروں اور مسجدوں میں تھوڑی مختلف ہو سکتی ہیں۔ اپنے امی ابو کے ساتھ سیکھو!',
  ),
  steps: [
    {
      pose: 'stand',
      title: t('Face the Qiblah', 'Qible ki Taraf', 'क़िबले की तरफ़', 'قبلہ رخ'),
      text: t('Stand on a clean place facing the Qiblah and make the intention to pray 2 rakat.', 'Saaf jagah par Qible ki taraf khade ho aur 2 rakat ki niyyat karo.', 'साफ़ जगह पर क़िबले की तरफ़ खड़े हो और 2 रकअत की नीयत करो।', 'صاف جگہ پر قبلہ رخ کھڑے ہو اور دو رکعت کی نیت کرو۔'),
    },
    {
      pose: 'takbir',
      title: t('Takbir', 'Takbeer', 'तकबीर', 'تکبیر'),
      text: t('Raise your hands and say Allahu Akbar. Now we are talking to Allah!', 'Haath utha kar Allahu Akbar kaho. Ab hum Allah se baat kar rahe hain!', 'हाथ उठाकर अल्लाहु अकबर कहो। अब हम अल्लाह से बात कर रहे हैं!', 'ہاتھ اٹھا کر اللہ اکبر کہو۔ اب ہم اللہ سے بات کر رہے ہیں!'),
      say: { ar: 'اللَّهُ أَكْبَرُ', tr: 'Allāhu Akbar' },
    },
    {
      pose: 'qiyam',
      title: t('Qiyam (Standing)', 'Qiyam', 'क़ियाम', 'قیام'),
      text: t('Fold your hands and recite Surah Al-Fatiha, then another short surah like Al-Ikhlas.', 'Haath baandh kar Surah Fatiha padho, phir koi chhoti surah jaise Surah Ikhlas.', 'हाथ बाँधकर सूरह फ़ातिहा पढ़ो, फिर कोई छोटी सूरह जैसे सूरह इख़लास।', 'ہاتھ باندھ کر سورۃ الفاتحہ پڑھو، پھر کوئی چھوٹی سورت جیسے سورۃ الاخلاص۔'),
      say: { ar: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ...', tr: 'Al-ḥamdu lillāhi Rabbil-ʿālamīn …' },
    },
    {
      pose: 'ruku',
      times: 3,
      title: t('Ruku (Bowing)', 'Rukoo', 'रुकूअ', 'رکوع'),
      text: t('Say Allahu Akbar and bow with your hands on your knees and back straight.', 'Allahu Akbar keh kar jhuko, haath ghutnon par aur kamar seedhi.', 'अल्लाहु अकबर कहकर झुको, हाथ घुटनों पर और कमर सीधी।', 'اللہ اکبر کہہ کر جھکو، ہاتھ گھٹنوں پر اور کمر سیدھی۔'),
      say: { ar: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ', tr: 'Subḥāna Rabbiyal-ʿAẓīm' },
    },
    {
      pose: 'stand',
      title: t('Stand Up Again', 'Phir Khade Ho', 'फिर खड़े हो', 'پھر کھڑے ہو'),
      text: t('Stand up straight while saying these words.', 'Yeh alfaaz kehte hue seedhe khade ho jao.', 'ये अल्फ़ाज़ कहते हुए सीधे खड़े हो जाओ।', 'یہ الفاظ کہتے ہوئے سیدھے کھڑے ہو جاؤ۔'),
      say: { ar: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ، رَبَّنَا لَكَ الْحَمْدُ', tr: 'Samiʿallāhu liman ḥamidah, Rabbanā lakal-ḥamd' },
    },
    {
      pose: 'sajdah',
      times: 3,
      title: t('Sajdah (Prostration)', 'Sajda', 'सजदा', 'سجدہ'),
      text: t('Say Allahu Akbar and put your forehead, nose, hands, knees and toes on the floor.', 'Allahu Akbar keh kar maatha, naak, haath, ghutne aur pairon ki ungliyan zameen par rakho.', 'अल्लाहु अकबर कहकर माथा, नाक, हाथ, घुटने और पैरों की उँगलियाँ ज़मीन पर रखो।', 'اللہ اکبر کہہ کر پیشانی، ناک، ہاتھ، گھٹنے اور پاؤں کی انگلیاں زمین پر رکھو۔'),
      say: { ar: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ', tr: 'Subḥāna Rabbiyal-Aʿlā' },
    },
    {
      pose: 'sit',
      title: t('Sit for a Moment', 'Thoda Baitho', 'थोड़ा बैठो', 'تھوڑا بیٹھو'),
      text: t('Say Allahu Akbar, sit up calmly, then go into a second sajdah.', 'Allahu Akbar keh kar sukoon se baitho, phir doosra sajda karo.', 'अल्लाहु अकबर कहकर सुकून से बैठो, फिर दूसरा सजदा करो।', 'اللہ اکبر کہہ کر سکون سے بیٹھو، پھر دوسرا سجدہ کرو۔'),
      say: { ar: 'رَبِّ اغْفِرْ لِي', tr: 'Rabbighfir lī' },
    },
    {
      pose: 'qiyam',
      title: t('Second Rakat', 'Doosri Rakat', 'दूसरी रकअत', 'دوسری رکعت'),
      text: t('Stand up and do it all again: Fatiha, a surah, ruku and two sajdahs.', 'Khade ho kar phir se wahi karo: Fatiha, surah, rukoo aur do sajde.', 'खड़े होकर फिर से वही करो: फ़ातिहा, सूरह, रुकूअ और दो सजदे।', 'کھڑے ہو کر پھر وہی کرو: فاتحہ، سورت، رکوع اور دو سجدے۔'),
    },
    {
      pose: 'tashahhud',
      title: t('Tashahhud (Sitting)', 'Tashahhud', 'तशह्हुद', 'تشہد'),
      text: t('Sit and recite At-Tahiyyat. Raise your finger at the Shahadah, then send Durood on the Prophet ﷺ.', 'Baith kar At-Tahiyyat padho. Shahadat par ungli uthao, phir Durood Shareef padho.', 'बैठकर अत-तहिय्यात पढ़ो। शहादत पर उँगली उठाओ, फिर दुरूद शरीफ़ पढ़ो।', 'بیٹھ کر التحیات پڑھو۔ شہادت پر انگلی اٹھاؤ، پھر درود شریف پڑھو۔'),
      say: {
        ar: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
        tr: 'At-taḥiyyātu lillāhi waṣ-ṣalawātu waṭ-ṭayyibāt, as-salāmu ʿalayka ayyuhan-nabiyyu wa raḥmatullāhi wa barakātuh, as-salāmu ʿalaynā wa ʿalā ʿibādillāhiṣ-ṣāliḥīn, ashhadu an lā ilāha illallāh, wa ashhadu anna Muḥammadan ʿabduhū wa rasūluh',
      },
    },
    {
      pose: 'salam',
      title: t('Salam', 'Salam Pherna', 'सलाम फेरना', 'سلام پھیرنا'),
      text: t('Turn your face to the right, then to the left, saying the salam. You finished your Salah!', 'Pehle daayein phir baayein munh pher kar salam kaho. Tumhari namaz mukammal!', 'पहले दाएँ फिर बाएँ मुँह फेरकर सलाम कहो। तुम्हारी नमाज़ मुकम्मल!', 'پہلے دائیں پھر بائیں منہ پھیر کر سلام کہو۔ تمہاری نماز مکمل!'),
      say: { ar: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ', tr: 'Assalāmu ʿalaykum wa raḥmatullāh' },
    },
  ],
};

export const GUIDES = { wudu: WUDU, salah: SALAH } as const;
