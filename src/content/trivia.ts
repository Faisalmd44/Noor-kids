import type { T4 } from '../i18n/types';
import type { AgeGroup } from '../lib/quiz';

export interface TriviaQuestion {
  id: string;
  ages: AgeGroup[];
  prompt: T4;
  /** First option is always the correct one; options are shuffled at play time. */
  options: T4[];
}

const t = (en: string, hing: string, hi: string, ur: string): T4 => ({ en, hing, hi, ur });
const same = (s: string): T4 => ({ en: s, hing: s, hi: s, ur: s });

export const TRIVIA: readonly TriviaQuestion[] = [
  {
    id: 'creator',
    ages: ['little', 'young'],
    prompt: t('Who made the sun and the moon?', 'Suraj aur chaand kisne banaye?', 'सूरज और चाँद किसने बनाए?', 'سورج اور چاند کس نے بنائے؟'),
    options: [t('Allah', 'Allah', 'अल्लाह', 'اللہ'), t('A king', 'Ek raja', 'एक राजा', 'ایک بادشاہ'), t('Nobody', 'Kisi ne nahin', 'किसी ने नहीं', 'کسی نے نہیں')],
  },
  {
    id: 'before-eat',
    ages: ['little', 'young'],
    prompt: t('What do we say before eating?', 'Khane se pehle kya kehte hain?', 'खाने से पहले क्या कहते हैं?', 'کھانے سے پہلے کیا کہتے ہیں؟'),
    options: [same('Bismillah'), same('Ghufranak'), same('Ameen')],
  },
  {
    id: 'greet',
    ages: ['little', 'young'],
    prompt: t('What do we say when we meet someone?', 'Kisi se milte waqt kya kehte hain?', 'किसी से मिलते वक़्त क्या कहते हैं?', 'کسی سے ملتے وقت کیا کہتے ہیں؟'),
    options: [same('Assalamu Alaikum'), same('Alhamdulillah'), same('Subhanallah')],
  },
  {
    id: 'sneeze',
    ages: ['little', 'young'],
    prompt: t('What do we say after we sneeze?', 'Chheenk ke baad kya kehte hain?', 'छींक के बाद क्या कहते हैं?', 'چھینک کے بعد کیا کہتے ہیں؟'),
    options: [same('Alhamdulillah'), same('Bismillah'), same('Allahu Akbar')],
  },
  {
    id: 'book',
    ages: ['little', 'young'],
    prompt: t('What is the name of our holy book?', 'Hamari paak kitaab ka naam kya hai?', 'हमारी पाक किताब का नाम क्या है?', 'ہماری مقدس کتاب کا نام کیا ہے؟'),
    options: [t('The Quran', 'Quran', 'क़ुरआन', 'قرآن'), t('A storybook', 'Kahani ki kitaab', 'कहानी की किताब', 'کہانی کی کتاب'), t('A colouring book', 'Rang bharne ki kitaab', 'रंग भरने की किताब', 'رنگ بھرنے کی کتاب')],
  },
  {
    id: 'prayers',
    ages: ['little', 'young'],
    prompt: t('How many times do we pray every day?', 'Hum din mein kitni baar namaz padhte hain?', 'हम दिन में कितनी बार नमाज़ पढ़ते हैं?', 'ہم دن میں کتنی بار نماز پڑھتے ہیں؟'),
    options: [same('5'), same('2'), same('10')],
  },
  {
    id: 'fasting',
    ages: ['little', 'young'],
    prompt: t('In which month do Muslims fast?', 'Musalman kis mahine mein roza rakhte hain?', 'मुसलमान किस महीने में रोज़ा रखते हैं?', 'مسلمان کس مہینے میں روزہ رکھتے ہیں؟'),
    options: [t('Ramadan', 'Ramzan', 'रमज़ान', 'رمضان'), t('Muharram', 'Muharram', 'मुहर्रम', 'محرم'), t('Shawwal', 'Shawwal', 'शव्वाल', 'شوال')],
  },
  {
    id: 'whale',
    ages: ['little', 'young'],
    prompt: t('Prophet Yunus (AS) was inside which animal?', 'Hazrat Yunus (AS) kis jaanwar ke andar the?', 'हज़रत यूनुस (अ.स.) किस जानवर के अंदर थे?', 'حضرت یونس علیہ السلام کس جانور کے اندر تھے؟'),
    options: [t('A whale', 'Badi machhli', 'बड़ी मछली', 'بڑی مچھلی'), t('A camel', 'Oont', 'ऊँट', 'اونٹ'), t('A lion', 'Sher', 'शेर', 'شیر')],
  },
  {
    id: 'ark',
    ages: ['little', 'young'],
    prompt: t('Which Prophet built the big Ark?', 'Kis Nabi ne badi kashti banayi?', 'किस नबी ने बड़ी कश्ती बनाई?', 'کس نبی نے بڑی کشتی بنائی؟'),
    options: [t('Prophet Nuh (AS)', 'Hazrat Nuh (AS)', 'हज़रत नूह (अ.स.)', 'حضرت نوح علیہ السلام'), t('Prophet Yunus (AS)', 'Hazrat Yunus (AS)', 'हज़रत यूनुस (अ.स.)', 'حضرت یونس علیہ السلام'), t('Prophet Ibrahim (AS)', 'Hazrat Ibrahim (AS)', 'हज़रत इब्राहीम (अ.स.)', 'حضرت ابراہیم علیہ السلام')],
  },
  {
    id: 'camel',
    ages: ['little', 'young'],
    prompt: t('The Prophet ﷺ was kind to a crying…', 'Nabi ﷺ ne ek rote hue … par reham kiya', 'नबी ﷺ ने एक रोते हुए … पर रहम किया', 'نبی ﷺ نے ایک روتے ہوئے … پر رحم کیا'),
    options: [t('Camel', 'Oont', 'ऊँट', 'اونٹ'), t('Fish', 'Machhli', 'मछली', 'مچھلی'), t('Bird', 'Chidiya', 'चिड़िया', 'چڑیا')],
  },
  {
    id: 'amin',
    ages: ['young'],
    prompt: t('People called the Prophet ﷺ Al-Amin. What does it mean?', 'Log Nabi ﷺ ko Al-Amin kehte the. Iska matlab kya hai?', 'लोग नबी ﷺ को अल-अमीन कहते थे। इसका मतलब क्या है?', 'لوگ نبی ﷺ کو الامین کہتے تھے۔ اس کا مطلب کیا ہے؟'),
    options: [t('The trustworthy one', 'Bharosemand', 'भरोसेमंद', 'امانت دار'), t('The strong one', 'Taaqatwar', 'ताक़तवर', 'طاقتور'), t('The rich one', 'Ameer', 'अमीर', 'امیر')],
  },
  {
    id: 'first-surah',
    ages: ['young'],
    prompt: t('Which is the first surah of the Quran?', 'Quran ki pehli surah kaun si hai?', 'क़ुरआन की पहली सूरह कौन सी है?', 'قرآن کی پہلی سورت کون سی ہے؟'),
    options: [same('Al-Fatiha'), same('An-Nas'), same('Al-Ikhlas')],
  },
  {
    id: 'last-surah',
    ages: ['young'],
    prompt: t('Which is the last surah of the Quran?', 'Quran ki aakhri surah kaun si hai?', 'क़ुरआन की आख़िरी सूरह कौन सी है?', 'قرآن کی آخری سورت کون سی ہے؟'),
    options: [same('An-Nas'), same('Al-Fatiha'), same('Al-Asr')],
  },
  {
    id: 'before-salah',
    ages: ['young'],
    prompt: t('What do we do before Salah?', 'Namaz se pehle kya karte hain?', 'नमाज़ से पहले क्या करते हैं?', 'نماز سے پہلے کیا کرتے ہیں؟'),
    options: [t('Make wudu', 'Wuzu', 'वुज़ू', 'وضو'), t('Eat sweets', 'Mithai khaate hain', 'मिठाई खाते हैं', 'مٹھائی کھاتے ہیں'), t('Watch TV', 'TV dekhte hain', 'टीवी देखते हैं', 'ٹی وی دیکھتے ہیں')],
  },
  {
    id: 'fajr',
    ages: ['young'],
    prompt: t('How many fard rakat are in Fajr?', 'Fajr mein kitni farz rakat hain?', 'फ़ज्र में कितनी फ़र्ज़ रकअत हैं?', 'فجر میں کتنی فرض رکعتیں ہیں؟'),
    options: [same('2'), same('3'), same('4')],
  },
  {
    id: 'born',
    ages: ['young'],
    prompt: t('In which city was the Prophet ﷺ born?', 'Nabi ﷺ kis shehar mein paida hue?', 'नबी ﷺ किस शहर में पैदा हुए?', 'نبی ﷺ کس شہر میں پیدا ہوئے؟'),
    options: [t('Makkah', 'Makkah', 'मक्का', 'مکہ'), t('Madinah', 'Madinah', 'मदीना', 'مدینہ'), t('Cairo', 'Qahira', 'क़ाहिरा', 'قاہرہ')],
  },
  {
    id: 'fire',
    ages: ['young'],
    prompt: t('What did Allah tell the fire for Ibrahim (AS)?', 'Allah ne Ibrahim (AS) ke liye aag se kya kaha?', 'अल्लाह ने इब्राहीम (अ.स.) के लिए आग से क्या कहा?', 'اللہ نے ابراہیم علیہ السلام کے لیے آگ سے کیا کہا؟'),
    options: [t('Be cool and safe', 'Thandi aur salamat ban ja', 'ठंडी और सलामत बन जा', 'ٹھنڈی اور سلامتی والی بن جا'), t('Burn higher', 'Aur tez jal', 'और तेज़ जल', 'اور تیز جل'), t('Turn into gold', 'Sona ban ja', 'सोना बन जा', 'سونا بن جا')],
  },
  {
    id: 'eid-after',
    ages: ['young'],
    prompt: t('Which Eid comes right after Ramadan?', 'Ramzan ke foran baad kaun si Eid aati hai?', 'रमज़ान के फ़ौरन बाद कौन सी ईद आती है?', 'رمضان کے فوراً بعد کون سی عید آتی ہے؟'),
    options: [same('Eid-ul-Fitr'), same('Eid-ul-Adha'), t('No Eid', 'Koi Eid nahin', 'कोई ईद नहीं', 'کوئی عید نہیں')],
  },
  {
    id: 'first-month',
    ages: ['young'],
    prompt: t('What is the first month of the Islamic year?', 'Islami saal ka pehla mahina kaun sa hai?', 'इस्लामी साल का पहला महीना कौन सा है?', 'اسلامی سال کا پہلا مہینہ کون سا ہے؟'),
    options: [t('Muharram', 'Muharram', 'मुहर्रम', 'محرم'), t('Ramadan', 'Ramzan', 'रमज़ान', 'رمضان'), t('Rajab', 'Rajab', 'रजब', 'رجب')],
  },
  {
    id: 'sajdah',
    ages: ['young'],
    prompt: t('What do we say in sajdah?', 'Sajde mein kya padhte hain?', 'सजदे में क्या पढ़ते हैं?', 'سجدے میں کیا پڑھتے ہیں؟'),
    options: [same("Subhana Rabbiyal A'la"), same("Subhana Rabbiyal 'Azeem"), same('Ghufranak')],
  },
  {
    id: 'ruku',
    ages: ['young'],
    prompt: t('What do we say in ruku?', 'Rukoo mein kya padhte hain?', 'रुकूअ में क्या पढ़ते हैं?', 'رکوع میں کیا پڑھتے ہیں؟'),
    options: [same("Subhana Rabbiyal 'Azeem"), same("Subhana Rabbiyal A'la"), same('Bismillah')],
  },
  {
    id: 'letters',
    ages: ['young'],
    prompt: t('How many letters are in the Arabic alphabet?', 'Arabi huroof mein kitne harf hain?', 'अरबी हुरूफ़ में कितने हर्फ़ हैं?', 'عربی حروفِ تہجی میں کتنے حروف ہیں؟'),
    options: [same('28'), same('26'), same('35')],
  },
  {
    id: 'kursi',
    ages: ['young'],
    prompt: t('Ayat-ul-Kursi is in which surah?', 'Ayat-ul-Kursi kis surah mein hai?', 'आयतुल कुर्सी किस सूरह में है?', 'آیت الکرسی کس سورت میں ہے؟'),
    options: [same('Al-Baqarah'), same('Al-Fatiha'), same('An-Nas')],
  },
  {
    id: 'shepherd',
    ages: ['young'],
    prompt: t('Who was the honest shepherd boy?', 'Imaandaar charwaha ladka kaun tha?', 'ईमानदार चरवाहा लड़का कौन था?', 'ایماندار چرواہا لڑکا کون تھا؟'),
    options: [t("Abdullah ibn Mas'ud (RA)", 'Abdullah ibn Masood (RA)', 'अब्दुल्लाह इब्न मसऊद (र.अ.)', 'عبداللہ بن مسعود رضی اللہ عنہ'), t('Abu Bakr (RA)', 'Abu Bakr (RA)', 'अबू बक्र (र.अ.)', 'ابو بکر رضی اللہ عنہ'), t('Bilal (RA)', 'Bilal (RA)', 'बिलाल (र.अ.)', 'بلال رضی اللہ عنہ')],
  },
];
