import type { T4 } from '../i18n/types';
import type { SpecialDayId } from '../lib/hijri';
import type { SceneSpec } from '../components/art/Scene';

export interface SpecialDay {
  id: SpecialDayId;
  title: T4;
  when: T4;
  color: string;
  scene: SceneSpec;
  points: T4[];
}

const t = (en: string, hing: string, hi: string, ur: string): T4 => ({ en, hing, hi, ur });

export const SPECIAL_DAYS: readonly SpecialDay[] = [
  {
    id: 'ramadan',
    color: '#dcd3ff',
    scene: { sky: 'night', ground: 'city', props: ['moon', 'lantern', 'stars', 'houses'] },
    title: t('Ramzan Mubarak!', 'Ramzan Mubarak!', 'रमज़ान मुबारक!', 'رمضان مبارک!'),
    when: t('9th Islamic month', '9wan Islami mahina', '9वाँ इस्लामी महीना', 'نواں اسلامی مہینہ'),
    points: [
      t('Grown-ups fast from dawn (suhoor) until sunset (iftar).', 'Bade log sehri se iftar tak roza rakhte hain.', 'बड़े लोग सहरी से इफ़्तार तक रोज़ा रखते हैं।', 'بڑے لوگ سحری سے افطار تک روزہ رکھتے ہیں۔'),
      t('The Quran was first sent down in Ramzan.', 'Quran Ramzan mein naazil hona shuru hua.', 'क़ुरआन रमज़ान में नाज़िल होना शुरू हुआ।', 'قرآن رمضان میں نازل ہونا شروع ہوا۔'),
      t('We pray more, read Quran and share food with others.', 'Hum zyada namaz, Quran aur doosron ke saath khana baantte hain.', 'हम ज़्यादा नमाज़, क़ुरआन और दूसरों के साथ खाना बाँटते हैं।', 'ہم زیادہ نماز پڑھتے، قرآن پڑھتے اور دوسروں کے ساتھ کھانا بانٹتے ہیں۔'),
      t('Little ones can try a half-day fast or an extra good deed!', 'Chhote bachche aadha roza ya ek extra nek kaam kar sakte hain!', 'छोटे बच्चे आधा रोज़ा या एक एक्स्ट्रा नेक काम कर सकते हैं!', 'چھوٹے بچے آدھا روزہ یا ایک اضافی نیکی کر سکتے ہیں!'),
    ],
  },
  {
    id: 'eid-fitr',
    color: '#ffe08a',
    scene: { sky: 'day', ground: 'city', props: ['sun', 'mosque', 'balloons'] },
    title: t('Eid-ul-Fitr Mubarak!', 'Eid-ul-Fitr Mubarak!', 'ईद-उल-फ़ित्र मुबारक!', 'عید الفطر مبارک!'),
    when: t('1st of Shawwal, after Ramzan', '1 Shawwal, Ramzan ke baad', '1 शव्वाल, रमज़ान के बाद', 'یکم شوال، رمضان کے بعد'),
    points: [
      t('A happy day to thank Allah for Ramzan.', 'Ramzan ke liye Allah ka shukr ada karne ka khushi ka din.', 'रमज़ान के लिए अल्लाह का शुक्र अदा करने का ख़ुशी का दिन।', 'رمضان کے لیے اللہ کا شکر ادا کرنے کا خوشی کا دن۔'),
      t('We wear nice clothes and go to the Eid prayer.', 'Hum achhe kapde pehen kar Eid ki namaz ko jaate hain.', 'हम अच्छे कपड़े पहनकर ईद की नमाज़ को जाते हैं।', 'ہم اچھے کپڑے پہن کر عید کی نماز کو جاتے ہیں۔'),
      t('Families give Zakat-ul-Fitr so everyone can celebrate.', 'Ghar wale Sadqa-e-Fitr dete hain taake sab khushi manaa sakein.', 'घर वाले सदक़ा-ए-फ़ित्र देते हैं ताकि सब ख़ुशी मना सकें।', 'گھر والے صدقۂ فطر دیتے ہیں تاکہ سب خوشی منا سکیں۔'),
      t('We say "Eid Mubarak" and visit family!', 'Hum "Eid Mubarak" kehte hain aur rishtedaaron se milte hain!', 'हम "ईद मुबारक" कहते हैं और रिश्तेदारों से मिलते हैं!', 'ہم "عید مبارک" کہتے ہیں اور رشتہ داروں سے ملتے ہیں!'),
    ],
  },
  {
    id: 'eid-adha',
    color: '#c9f2d9',
    scene: { sky: 'day', ground: 'grass', props: ['sun', 'sheep', 'mosque'] },
    title: t('Eid-ul-Adha Mubarak!', 'Bakra Eid Mubarak!', 'ईद-उल-अज़हा मुबारक!', 'عید الاضحیٰ مبارک!'),
    when: t('10th of Dhul Hijjah', '10 Zil Hijjah', '10 ज़िलहिज्जा', 'دس ذوالحجہ'),
    points: [
      t('We remember how Prophet Ibrahim (AS) obeyed Allah with all his heart.', 'Hum yaad karte hain ke Hazrat Ibrahim (AS) ne poore dil se Allah ka hukm maana.', 'हम याद करते हैं कि हज़रत इब्राहीम (अ.स.) ने पूरे दिल से अल्लाह का हुक्म माना।', 'ہم یاد کرتے ہیں کہ حضرت ابراہیم علیہ السلام نے پورے دل سے اللہ کا حکم مانا۔'),
      t('It comes during Hajj, when pilgrims visit Makkah.', 'Yeh Hajj ke dinon mein aati hai, jab haaji Makkah jaate hain.', 'यह हज के दिनों में आती है, जब हाजी मक्का जाते हैं।', 'یہ حج کے دنوں میں آتی ہے جب حاجی مکہ جاتے ہیں۔'),
      t('Families offer a qurbani and share the meat with the poor.', 'Ghar wale qurbani karte hain aur gosht ghareebon mein baantte hain.', 'घर वाले क़ुर्बानी करते हैं और गोश्त ग़रीबों में बाँटते हैं।', 'گھر والے قربانی کرتے ہیں اور گوشت غریبوں میں بانٹتے ہیں۔'),
    ],
  },
  {
    id: 'muharram',
    color: '#bfe8ff',
    scene: { sky: 'night', ground: 'desert', props: ['bigMoon', 'stars'] },
    title: t('Islamic New Year', 'Islami Naya Saal', 'इस्लामी नया साल', 'اسلامی نیا سال'),
    when: t('Muharram, 1st Islamic month', 'Muharram, pehla Islami mahina', 'मुहर्रम, पहला इस्लामी महीना', 'محرم، پہلا اسلامی مہینہ'),
    points: [
      t('A new Islamic year begins with Muharram.', 'Muharram se naya Islami saal shuru hota hai.', 'मुहर्रम से नया इस्लामी साल शुरू होता है।', 'محرم سے نیا اسلامی سال شروع ہوتا ہے۔'),
      t('It is one of the four sacred months.', 'Yeh chaar izzat wale mahinon mein se ek hai.', 'यह चार इज़्ज़त वाले महीनों में से एक है।', 'یہ چار حرمت والے مہینوں میں سے ایک ہے۔'),
      t('On the 10th day (Ashura), Allah saved Prophet Musa (AS). Many people fast on that day.', '10 tareekh (Ashura) ko Allah ne Hazrat Musa (AS) ko bachaya. Bahut log us din roza rakhte hain.', '10 तारीख़ (आशूरा) को अल्लाह ने हज़रत मूसा (अ.स.) को बचाया। बहुत लोग उस दिन रोज़ा रखते हैं।', 'دس تاریخ (عاشورہ) کو اللہ نے حضرت موسیٰ علیہ السلام کو بچایا۔ بہت لوگ اس دن روزہ رکھتے ہیں۔'),
    ],
  },
];
