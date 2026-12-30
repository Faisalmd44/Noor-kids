import type { T4 } from '../i18n/types';
import type { IconName } from '../components/art/Icon';

export interface AdabCard {
  id: string;
  icon: IconName;
  color: string;
  title: T4;
  text: T4;
  /** Short phrase or reference children can remember. */
  say?: { ar: string; tr: string };
  ref: string;
}

export const ADAB: readonly AdabCard[] = [
  {
    id: 'salam',
    icon: 'salam',
    color: '#c9f2d9',
    title: { en: 'Say Salam', hing: 'Salam Karo', hi: 'सलाम करो', ur: 'سلام کرو' },
    text: {
      en: 'Greet everyone with a smile and say Assalamu Alaikum. It spreads love!',
      hing: 'Sab ko muskura kar Assalamu Alaikum kaho. Isse mohabbat phailti hai!',
      hi: 'सबको मुस्कुराकर अस्सलामु अलैकुम कहो। इससे मोहब्बत फैलती है!',
      ur: 'سب کو مسکرا کر السلام علیکم کہو۔ اس سے محبت پھیلتی ہے!',
    },
    say: { ar: 'السَّلَامُ عَلَيْكُمْ', tr: 'Assalāmu ʿalaykum' },
    ref: 'Muslim 54',
  },
  {
    id: 'parents',
    icon: 'family',
    color: '#ffd1dc',
    title: { en: 'Respect Parents', hing: 'Ammi Abbu ki Izzat', hi: 'अम्मी अब्बू की इज़्ज़त', ur: 'والدین کا ادب' },
    text: {
      en: 'Listen to your mum and dad, speak softly and help them. Allah loves it!',
      hing: 'Ammi Abbu ki baat suno, aahista bolo aur unki madad karo. Allah ko yeh pasand hai!',
      hi: 'अम्मी अब्बू की बात सुनो, आहिस्ता बोलो और उनकी मदद करो। अल्लाह को यह पसंद है!',
      ur: 'امی ابو کی بات سنو، آہستہ بولو اور ان کی مدد کرو۔ اللہ کو یہ پسند ہے!',
    },
    ref: 'Quran 17:23',
  },
  {
    id: 'honesty',
    icon: 'shield',
    color: '#bfe8ff',
    title: { en: 'Always Be Honest', hing: 'Hamesha Sach Bolo', hi: 'हमेशा सच बोलो', ur: 'ہمیشہ سچ بولو' },
    text: {
      en: 'Tell the truth, even when it is hard. Truth leads to goodness.',
      hing: 'Hamesha sach bolo, chahe mushkil ho. Sach bhalaai ki taraf le jaata hai.',
      hi: 'हमेशा सच बोलो, चाहे मुश्किल हो। सच भलाई की तरफ़ ले जाता है।',
      ur: 'ہمیشہ سچ بولو، چاہے مشکل ہو۔ سچ نیکی کی طرف لے جاتا ہے۔',
    },
    ref: 'Bukhari 6094',
  },
  {
    id: 'kindness',
    icon: 'heart',
    color: '#ffe2c2',
    title: { en: 'Be Kind', hing: 'Narmi Karo', hi: 'नरमी करो', ur: 'نرمی کرو' },
    text: {
      en: 'Use gentle words and a kind heart with people and animals.',
      hing: 'Logon aur jaanwaron ke saath pyaar aur narmi se pesh aao.',
      hi: 'लोगों और जानवरों के साथ प्यार और नरमी से पेश आओ।',
      ur: 'لوگوں اور جانوروں کے ساتھ پیار اور نرمی سے پیش آؤ۔',
    },
    ref: 'Muslim 2593',
  },
  {
    id: 'sharing',
    icon: 'gift',
    color: '#fff1a8',
    title: { en: 'Share with Others', hing: 'Mil Baant Kar', hi: 'मिल-बाँटकर', ur: 'مل بانٹ کر' },
    text: {
      en: 'Share your toys and snacks. Giving makes hearts happy!',
      hing: 'Apne khilone aur khana doosron ke saath baanto. Dene se dil khush hota hai!',
      hi: 'अपने खिलौने और खाना दूसरों के साथ बाँटो। देने से दिल ख़ुश होता है!',
      ur: 'اپنے کھلونے اور کھانا دوسروں کے ساتھ بانٹو۔ دینے سے دل خوش ہوتا ہے!',
    },
    ref: 'Bukhari 13',
  },
  {
    id: 'thanks',
    icon: 'sparkle',
    color: '#dcd3ff',
    title: { en: 'Say Thank You', hing: 'Shukriya Kaho', hi: 'शुक्रिया कहो', ur: 'شکریہ کہو' },
    text: {
      en: 'When someone helps you, say JazakAllahu Khayran: may Allah reward you!',
      hing: 'Jab koi madad kare to JazakAllahu Khairan kaho: Allah tumhein achha badla de!',
      hi: 'जब कोई मदद करे तो जज़ाकल्लाहु ख़ैरन कहो: अल्लाह तुम्हें अच्छा बदला दे!',
      ur: 'جب کوئی مدد کرے تو جزاک اللہ خیراً کہو: اللہ تمہیں اچھا بدلہ دے!',
    },
    say: { ar: 'جَزَاكَ اللَّهُ خَيْرًا', tr: 'Jazākallāhu khayran' },
    ref: 'Tirmidhi 2035',
  },
  {
    id: 'right-hand',
    icon: 'hand',
    color: '#c9f2d9',
    title: { en: 'Eat with Right Hand', hing: 'Seedhe Haath se Khao', hi: 'सीधे हाथ से खाओ', ur: 'دائیں ہاتھ سے کھاؤ' },
    text: {
      en: 'Say Bismillah, eat with your right hand, and eat from what is near you.',
      hing: 'Bismillah kaho, seedhe haath se khao, aur apne saamne se khao.',
      hi: 'बिस्मिल्लाह कहो, सीधे हाथ से खाओ, और अपने सामने से खाओ।',
      ur: 'بسم اللہ کہو، دائیں ہاتھ سے کھاؤ اور اپنے سامنے سے کھاؤ۔',
    },
    ref: 'Bukhari 5376',
  },
  {
    id: 'clean',
    icon: 'drop',
    color: '#d7f0ff',
    title: { en: 'Stay Clean', hing: 'Saaf Suthre Raho', hi: 'साफ़-सुथरे रहो', ur: 'صاف ستھرے رہو' },
    text: {
      en: 'Wash your hands, brush your teeth and keep your things tidy. Cleanliness is part of faith!',
      hing: 'Haath dho, daant saaf karo aur apni cheezein saaf rakho. Safaai imaan ka hissa hai!',
      hi: 'हाथ धोओ, दाँत साफ़ करो और अपनी चीज़ें साफ़ रखो। सफ़ाई ईमान का हिस्सा है!',
      ur: 'ہاتھ دھوؤ، دانت صاف کرو اور اپنی چیزیں صاف رکھو۔ صفائی ایمان کا حصہ ہے!',
    },
    ref: 'Muslim 223',
  },
  {
    id: 'animals',
    icon: 'paw',
    color: '#ffd3b5',
    title: { en: 'Love Animals', hing: 'Jaanwaron se Pyaar', hi: 'जानवरों से प्यार', ur: 'جانوروں سے پیار' },
    text: {
      en: 'Give water and food to animals and never hurt them. Allah rewards kindness to every living thing.',
      hing: 'Jaanwaron ko paani aur khana do, unhein kabhi takleef na do. Allah har jaandaar par reham ka sawaab deta hai.',
      hi: 'जानवरों को पानी और खाना दो, उन्हें कभी तकलीफ़ न दो। अल्लाह हर जानदार पर रहम का सवाब देता है।',
      ur: 'جانوروں کو پانی اور کھانا دو، انہیں کبھی تکلیف نہ دو۔ اللہ ہر جاندار پر رحم کا ثواب دیتا ہے۔',
    },
    ref: 'Bukhari 2466',
  },
  {
    id: 'smile',
    icon: 'smile',
    color: '#ffe08a',
    title: { en: 'Smile!', hing: 'Muskurao!', hi: 'मुस्कुराओ!', ur: 'مسکراؤ!' },
    text: {
      en: 'Smiling at your brother or sister is a good deed (sadaqah)!',
      hing: 'Apne bhai behen ko dekh kar muskurana bhi sadqa hai!',
      hi: 'अपने भाई-बहन को देखकर मुस्कुराना भी सदक़ा है!',
      ur: 'اپنے بھائی بہن کو دیکھ کر مسکرانا بھی صدقہ ہے!',
    },
    ref: 'Tirmidhi 1956',
  },
];

export interface Deed {
  id: string;
  icon: IconName;
  color: string;
  label: T4;
  /** Shown to both age groups when true, otherwise only to Young Learners. */
  little: boolean;
}

export const DEEDS: readonly Deed[] = [
  { id: 'salam', icon: 'salam', color: '#c9f2d9', little: true, label: { en: 'Said Salam', hing: 'Salam kiya', hi: 'सलाम किया', ur: 'سلام کیا' } },
  { id: 'bismillah', icon: 'plate', color: '#ffd3b5', little: true, label: { en: 'Said Bismillah', hing: 'Bismillah kaha', hi: 'बिस्मिल्लाह कहा', ur: 'بسم اللہ کہا' } },
  { id: 'helped', icon: 'family', color: '#ffd1dc', little: true, label: { en: 'Helped my parents', hing: 'Ammi Abbu ki madad ki', hi: 'अम्मी अब्बू की मदद की', ur: 'امی ابو کی مدد کی' } },
  { id: 'dua', icon: 'hands', color: '#dcd3ff', little: true, label: { en: 'Read a Dua', hing: 'Ek Dua padhi', hi: 'एक दुआ पढ़ी', ur: 'ایک دعا پڑھی' } },
  { id: 'shared', icon: 'gift', color: '#fff1a8', little: true, label: { en: 'Shared with someone', hing: 'Kisi ke saath baanta', hi: 'किसी के साथ बाँटा', ur: 'کسی کے ساتھ بانٹا' } },
  { id: 'truth', icon: 'shield', color: '#bfe8ff', little: false, label: { en: 'Told the truth', hing: 'Sach bola', hi: 'सच बोला', ur: 'سچ بولا' } },
  { id: 'salah', icon: 'mosque', color: '#c9f2d9', little: false, label: { en: 'Prayed Salah', hing: 'Namaz padhi', hi: 'नमाज़ पढ़ी', ur: 'نماز پڑھی' } },
  { id: 'quran', icon: 'book', color: '#ffe2c2', little: false, label: { en: 'Read Quran', hing: 'Quran padha', hi: 'क़ुरआन पढ़ा', ur: 'قرآن پڑھا' } },
];

export const deedsForAge = (age: 'little' | 'young') => DEEDS.filter((d) => age === 'young' || d.little);
