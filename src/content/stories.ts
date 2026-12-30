import type { T4 } from '../i18n/types';
import type { AgeGroup } from '../lib/quiz';
import type { SceneSpec } from '../components/art/Scene';

export interface StoryPage {
  text: T4;
  scene: SceneSpec;
}

export interface Story {
  id: string;
  title: T4;
  cover: SceneSpec;
  color: string;
  pages: StoryPage[];
  moral: T4;
  ages: AgeGroup[];
  bedtime?: boolean;
  source: string;
}

const t = (en: string, hing: string, hi: string, ur: string): T4 => ({ en, hing, hi, ur });

export const STORIES: readonly Story[] = [
  {
    id: 'amin',
    title: t('The Trustworthy Boy ﷺ', 'Amanatdaar Bachcha ﷺ', 'अमानतदार बच्चा ﷺ', 'امانت دار بچہ ﷺ'),
    color: '#ffe08a',
    ages: ['little', 'young'],
    source: 'Seerah of Ibn Hisham; Ahmad 15504',
    cover: { sky: 'night', ground: 'city', props: ['moon', 'stars', 'houses'] },
    pages: [
      {
        scene: { sky: 'night', ground: 'city', props: ['moon', 'stars', 'houses'] },
        text: t(
          'Long ago, in the city of Makkah, a very special baby was born. His name was Muhammad ﷺ.',
          'Bahut pehle, Makkah shehar mein, ek bahut khaas bachcha paida hua. Unka naam tha Muhammad ﷺ.',
          'बहुत पहले, मक्का शहर में, एक बहुत ख़ास बच्चा पैदा हुआ। उनका नाम था मुहम्मद ﷺ।',
          'بہت پہلے، مکہ شہر میں ایک بہت خاص بچہ پیدا ہوا۔ ان کا نام محمد ﷺ تھا۔',
        ),
      },
      {
        scene: { sky: 'day', ground: 'desert', props: ['sun', 'tent', 'sheep', 'palm'] },
        text: t(
          'As a baby he lived in the desert with a kind lady named Halimah. Her home became full of blessings, and her sheep gave lots of milk!',
          'Bachpan mein woh registan mein ek meharbaan khatoon Halimah ke paas rahe. Unke ghar mein barkat aa gayi aur unki bhedon ne bahut doodh diya!',
          'बचपन में वह रेगिस्तान में एक मेहरबान ख़ातून हलीमा के पास रहे। उनके घर में बरकत आ गई और उनकी भेड़ों ने बहुत दूध दिया!',
          'بچپن میں وہ صحرا میں ایک مہربان خاتون حلیمہ کے پاس رہے۔ ان کے گھر میں برکت آ گئی اور ان کی بکریوں نے بہت دودھ دیا!',
        ),
      },
      {
        scene: { sky: 'sunset', ground: 'city', props: ['houses', 'palm', 'birds'] },
        text: t(
          'He grew up with his loving grandfather, and then with his kind uncle Abu Talib.',
          'Woh apne pyaare dada ke saath, phir apne meharbaan chacha Abu Talib ke saath bade hue.',
          'वह अपने प्यारे दादा के साथ, फिर अपने मेहरबान चाचा अबू तालिब के साथ बड़े हुए।',
          'وہ اپنے پیارے دادا کے ساتھ، پھر اپنے مہربان چچا ابو طالب کے ساتھ بڑے ہوئے۔',
        ),
      },
      {
        scene: { sky: 'day', ground: 'grass', props: ['sun', 'mountain', 'sheep'] },
        text: t(
          'As a boy he looked after sheep on the hills. He was gentle, patient and hard-working.',
          'Bachpan mein woh pahadon par bhedein charaate the. Woh narm, sabr wale aur mehnati the.',
          'बचपन में वह पहाड़ों पर भेड़ें चराते थे। वह नरम, सब्र वाले और मेहनती थे।',
          'بچپن میں وہ پہاڑوں پر بکریاں چراتے تھے۔ وہ نرم دل، صابر اور محنتی تھے۔',
        ),
      },
      {
        scene: { sky: 'day', ground: 'city', props: ['sun', 'houses', 'heart'] },
        text: t(
          'He never told a lie and always kept his promises. Everyone called him Al-Amin: the trustworthy one!',
          'Unhone kabhi jhooth nahin bola aur hamesha wada nibhaya. Sab unhein Al-Amin kehte the: sab se bharosemand!',
          'उन्होंने कभी झूठ नहीं बोला और हमेशा वादा निभाया। सब उन्हें अल-अमीन कहते थे: सबसे भरोसेमंद!',
          'انہوں نے کبھی جھوٹ نہیں بولا اور ہمیشہ وعدہ نبھایا۔ سب انہیں الامین کہتے تھے: سب سے زیادہ امانت دار!',
        ),
      },
    ],
    moral: t(
      'Be honest and keep your promises, just like our Prophet ﷺ.',
      'Sach bolo aur wada nibhao, bilkul hamare Nabi ﷺ ki tarah.',
      'सच बोलो और वादा निभाओ, बिल्कुल हमारे नबी ﷺ की तरह।',
      'سچ بولو اور وعدہ نبھاؤ، بالکل ہمارے نبی ﷺ کی طرح۔',
    ),
  },
  {
    id: 'nuh',
    title: t('Prophet Nuh (AS) and the Ark', 'Hazrat Nuh (AS) aur Kashti', 'हज़रत नूह (अ.स.) और कश्ती', 'حضرت نوح علیہ السلام اور کشتی'),
    color: '#bfe8ff',
    ages: ['little', 'young'],
    source: 'Quran 11:25–48, 71:1–28',
    cover: { sky: 'day', ground: 'sea', props: ['sun', 'ark', 'waves'] },
    pages: [
      {
        scene: { sky: 'day', ground: 'grass', props: ['sun', 'houses', 'tree'] },
        text: t(
          'Prophet Nuh (AS) told his people for many, many years: "Worship only Allah and be good."',
          'Hazrat Nuh (AS) ne bahut saalon tak apni qaum se kaha: "Sirf Allah ki ibadat karo aur achhe bano."',
          'हज़रत नूह (अ.स.) ने बहुत सालों तक अपनी क़ौम से कहा: "सिर्फ़ अल्लाह की इबादत करो और अच्छे बनो।"',
          'حضرت نوح علیہ السلام نے بہت سالوں تک اپنی قوم سے کہا: "صرف اللہ کی عبادت کرو اور اچھے بنو۔"',
        ),
      },
      {
        scene: { sky: 'sunset', ground: 'grass', props: ['houses', 'cloud'] },
        text: t(
          'Most people did not listen. They even laughed at him. But Nuh (AS) stayed patient.',
          'Zyada tar logon ne nahin suna. Woh un par hanste bhi the. Lekin Nuh (AS) ne sabr kiya.',
          'ज़्यादातर लोगों ने नहीं सुना। वे उन पर हँसते भी थे। लेकिन नूह (अ.स.) ने सब्र किया।',
          'زیادہ تر لوگوں نے نہیں سنا۔ وہ ان پر ہنستے بھی تھے۔ لیکن نوح علیہ السلام نے صبر کیا۔',
        ),
      },
      {
        scene: { sky: 'day', ground: 'grass', props: ['sun', 'ark', 'tree'] },
        text: t(
          'Allah told Nuh (AS) to build a big boat called the Ark. He built it on dry land, far from the sea!',
          'Allah ne Nuh (AS) ko ek badi kashti banane ka hukm diya. Unhone use sookhi zameen par banaya, samandar se door!',
          'अल्लाह ने नूह (अ.स.) को एक बड़ी कश्ती बनाने का हुक्म दिया। उन्होंने उसे सूखी ज़मीन पर बनाया, समंदर से दूर!',
          'اللہ نے نوح علیہ السلام کو ایک بڑی کشتی بنانے کا حکم دیا۔ انہوں نے اسے خشک زمین پر بنایا، سمندر سے دور!',
        ),
      },
      {
        scene: { sky: 'storm', ground: 'sea', props: ['ark', 'rain', 'waves'] },
        text: t(
          'The believers came aboard with pairs of animals. Then heavy rain fell and water rose everywhere.',
          'Imaan wale jaanwaron ke jodon ke saath kashti mein sawaar hue. Phir tez baarish hui aur har taraf paani hi paani ho gaya.',
          'ईमान वाले जानवरों के जोड़ों के साथ कश्ती में सवार हुए। फिर तेज़ बारिश हुई और हर तरफ़ पानी ही पानी हो गया।',
          'ایمان والے جانوروں کے جوڑوں کے ساتھ کشتی میں سوار ہوئے۔ پھر تیز بارش ہوئی اور ہر طرف پانی ہی پانی ہو گیا۔',
        ),
      },
      {
        scene: { sky: 'day', ground: 'sea', props: ['sun', 'ark', 'mountain', 'birds'] },
        text: t(
          'Allah kept everyone on the Ark safe. The water went down and the Ark rested on a mountain.',
          'Allah ne kashti mein sab ko mehfooz rakha. Paani utar gaya aur kashti ek pahad par ruk gayi.',
          'अल्लाह ने कश्ती में सबको महफ़ूज़ रखा। पानी उतर गया और कश्ती एक पहाड़ पर रुक गई।',
          'اللہ نے کشتی میں سب کو محفوظ رکھا۔ پانی اتر گیا اور کشتی ایک پہاڑ پر ٹھہر گئی۔',
        ),
      },
    ],
    moral: t(
      'Obey Allah and be patient, even when others laugh.',
      'Allah ka hukm maano aur sabr karo, chahe log hansein.',
      'अल्लाह का हुक्म मानो और सब्र करो, चाहे लोग हँसें।',
      'اللہ کا حکم مانو اور صبر کرو، چاہے لوگ ہنسیں۔',
    ),
  },
  {
    id: 'yunus',
    title: t('Prophet Yunus (AS) and the Whale', 'Hazrat Yunus (AS) aur Machhli', 'हज़रत यूनुस (अ.स.) और मछली', 'حضرت یونس علیہ السلام اور مچھلی'),
    color: '#c9f2d9',
    ages: ['little', 'young'],
    source: 'Quran 21:87–88, 37:139–148',
    cover: { sky: 'day', ground: 'sea', props: ['sun', 'whale', 'waves'] },
    pages: [
      {
        scene: { sky: 'day', ground: 'city', props: ['sun', 'houses', 'palm'] },
        text: t(
          'Prophet Yunus (AS) called his people to Allah, but they would not listen.',
          'Hazrat Yunus (AS) ne apni qaum ko Allah ki taraf bulaya, lekin unhone nahin suna.',
          'हज़रत यूनुस (अ.स.) ने अपनी क़ौम को अल्लाह की तरफ़ बुलाया, लेकिन उन्होंने नहीं सुना।',
          'حضرت یونس علیہ السلام نے اپنی قوم کو اللہ کی طرف بلایا، لیکن انہوں نے نہیں سنا۔',
        ),
      },
      {
        scene: { sky: 'day', ground: 'sea', props: ['sun', 'boat', 'cloud'] },
        text: t(
          'Feeling upset, he left the town before Allah told him to, and got on a ship.',
          'Pareshaan ho kar woh Allah ke hukm se pehle hi shehar chhod kar ek jahaz mein baith gaye.',
          'परेशान होकर वह अल्लाह के हुक्म से पहले ही शहर छोड़कर एक जहाज़ में बैठ गए।',
          'پریشان ہو کر وہ اللہ کے حکم سے پہلے ہی شہر چھوڑ کر ایک کشتی میں سوار ہو گئے۔',
        ),
      },
      {
        scene: { sky: 'storm', ground: 'sea', props: ['whale', 'waves', 'rain'] },
        text: t(
          'A big storm came and Yunus (AS) went into the sea. A huge whale swallowed him!',
          'Ek bada toofan aaya aur Yunus (AS) samandar mein chale gaye. Ek bahut badi machhli ne unhein nigal liya!',
          'एक बड़ा तूफ़ान आया और यूनुस (अ.स.) समंदर में चले गए। एक बहुत बड़ी मछली ने उन्हें निगल लिया!',
          'ایک بڑا طوفان آیا اور یونس علیہ السلام سمندر میں چلے گئے۔ ایک بہت بڑی مچھلی نے انہیں نگل لیا!',
        ),
      },
      {
        scene: { sky: 'deep', ground: 'none', props: ['whale', 'bubbles'] },
        text: t(
          'Inside the dark whale he prayed: "Lā ilāha illā anta, subḥānaka, innī kuntu minaẓ-ẓālimīn" (There is no god but You. I was wrong, please forgive me).',
          'Andheri machhli ke pet mein unhone dua ki: "La ilaha illa anta, subhanaka, inni kuntu minaz-zalimeen" (Tere siwa koi maabood nahin, main ghalti par tha, maaf kar de).',
          'अँधेरी मछली के पेट में उन्होंने दुआ की: "ला इलाहा इल्ला अन्ता, सुब्हानका, इन्नी कुन्तु मिनज़-ज़ालिमीन" (तेरे सिवा कोई माबूद नहीं, मैं ग़लती पर था, माफ़ कर दे)।',
          'اندھیری مچھلی کے پیٹ میں انہوں نے دعا کی: "لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ" (تیرے سوا کوئی معبود نہیں، مجھ سے غلطی ہوئی، معاف فرما)۔',
        ),
      },
      {
        scene: { sky: 'day', ground: 'beach', props: ['sun', 'plant', 'waves'] },
        text: t(
          'Allah forgave him. The whale placed him on the shore, and Allah grew a leafy plant to shade him.',
          'Allah ne unhein maaf kar diya. Machhli ne unhein kinaare par chhod diya, aur Allah ne saaye ke liye ek bel uga di.',
          'अल्लाह ने उन्हें माफ़ कर दिया। मछली ने उन्हें किनारे पर छोड़ दिया, और अल्लाह ने साये के लिए एक बेल उगा दी।',
          'اللہ نے انہیں معاف کر دیا۔ مچھلی نے انہیں کنارے پر چھوڑ دیا، اور اللہ نے سائے کے لیے ایک بیل اگا دی۔',
        ),
      },
      {
        scene: { sky: 'sunset', ground: 'city', props: ['houses', 'heart', 'birds'] },
        text: t(
          'When he went back home, all his people had believed in Allah!',
          'Jab woh ghar laute, to unki poori qaum Allah par imaan le aayi thi!',
          'जब वह घर लौटे, तो उनकी पूरी क़ौम अल्लाह पर ईमान ले आई थी!',
          'جب وہ گھر لوٹے تو ان کی پوری قوم اللہ پر ایمان لے آئی تھی!',
        ),
      },
    ],
    moral: t(
      'When we make a mistake, we say sorry to Allah. He always listens.',
      'Jab hum ghalti karein, to Allah se maafi maangein. Woh hamesha sunta hai.',
      'जब हम ग़लती करें, तो अल्लाह से माफ़ी माँगें। वह हमेशा सुनता है।',
      'جب ہم غلطی کریں تو اللہ سے معافی مانگیں۔ وہ ہمیشہ سنتا ہے۔',
    ),
  },
  {
    id: 'ibrahim',
    title: t('Prophet Ibrahim (AS) and the Sky', 'Hazrat Ibrahim (AS) aur Aasmaan', 'हज़रत इब्राहीम (अ.स.) और आसमान', 'حضرت ابراہیم علیہ السلام اور آسمان'),
    color: '#dcd3ff',
    ages: ['little', 'young'],
    bedtime: true,
    source: 'Quran 6:75–79, 21:51–70',
    cover: { sky: 'night', ground: 'desert', props: ['bigStar', 'stars', 'palm'] },
    pages: [
      {
        scene: { sky: 'night', ground: 'desert', props: ['bigStar', 'stars'] },
        text: t(
          'Young Ibrahim (AS) looked at the night sky and saw a shining star. "Is this my Lord?" But the star faded away.',
          'Nau-jawan Ibrahim (AS) ne raat ke aasmaan mein ek chamakta sitara dekha. "Kya yeh mera Rab hai?" Lekin sitara chhup gaya.',
          'नौजवान इब्राहीम (अ.स.) ने रात के आसमान में एक चमकता सितारा देखा। "क्या यह मेरा रब है?" लेकिन सितारा छुप गया।',
          'نوجوان ابراہیم علیہ السلام نے رات کے آسمان میں ایک چمکتا ستارہ دیکھا۔ "کیا یہ میرا رب ہے؟" لیکن ستارہ چھپ گیا۔',
        ),
      },
      {
        scene: { sky: 'night', ground: 'desert', props: ['bigMoon', 'stars'] },
        text: t(
          'Then he saw the big, bright moon. But the moon went away too.',
          'Phir unhone bada roshan chaand dekha. Lekin chaand bhi chala gaya.',
          'फिर उन्होंने बड़ा रोशन चाँद देखा। लेकिन चाँद भी चला गया।',
          'پھر انہوں نے بڑا روشن چاند دیکھا۔ لیکن چاند بھی چلا گیا۔',
        ),
      },
      {
        scene: { sky: 'sunset', ground: 'desert', props: ['bigSun', 'palm'] },
        text: t(
          'In the morning the huge sun came up. But in the evening, the sun set as well.',
          'Subah bahut bada suraj nikla. Lekin shaam ko suraj bhi doob gaya.',
          'सुबह बहुत बड़ा सूरज निकला। लेकिन शाम को सूरज भी डूब गया।',
          'صبح بہت بڑا سورج نکلا۔ لیکن شام کو سورج بھی ڈوب گیا۔',
        ),
      },
      {
        scene: { sky: 'night', ground: 'desert', props: ['moon', 'stars', 'heart'] },
        text: t(
          'Ibrahim (AS) said: "I turn only to Allah, who made the stars, the moon and the sun!"',
          'Ibrahim (AS) ne kaha: "Main sirf Allah ki taraf rukh karta hoon, jisne sitare, chaand aur suraj banaye!"',
          'इब्राहीम (अ.स.) ने कहा: "मैं सिर्फ़ अल्लाह की तरफ़ रुख़ करता हूँ, जिसने सितारे, चाँद और सूरज बनाए!"',
          'ابراہیم علیہ السلام نے کہا: "میں صرف اللہ کی طرف رخ کرتا ہوں جس نے ستارے، چاند اور سورج بنائے!"',
        ),
      },
      {
        scene: { sky: 'day', ground: 'grass', props: ['coolFire', 'flowers'] },
        text: t(
          'Later, some people threw him into a big fire. Allah said: "O fire, be cool and safe for Ibrahim!" And he was not hurt at all.',
          'Baad mein kuch logon ne unhein badi aag mein daal diya. Allah ne farmaya: "Ae aag, Ibrahim ke liye thandi aur salamati wali ban ja!" Aur unhein kuch nahin hua.',
          'बाद में कुछ लोगों ने उन्हें बड़ी आग में डाल दिया। अल्लाह ने फ़रमाया: "ऐ आग, इब्राहीम के लिए ठंडी और सलामती वाली बन जा!" और उन्हें कुछ नहीं हुआ।',
          'بعد میں کچھ لوگوں نے انہیں بڑی آگ میں ڈال دیا۔ اللہ نے فرمایا: "اے آگ، ابراہیم کے لیے ٹھنڈی اور سلامتی والی بن جا!" اور انہیں کچھ نہیں ہوا۔',
        ),
      },
    ],
    moral: t(
      'Allah made everything. Trust Him always.',
      'Allah ne sab kuch banaya. Hamesha Us par bharosa karo.',
      'अल्लाह ने सब कुछ बनाया। हमेशा उस पर भरोसा करो।',
      'اللہ نے سب کچھ بنایا۔ ہمیشہ اسی پر بھروسہ کرو۔',
    ),
  },
  {
    id: 'masud',
    title: t('The Honest Shepherd Boy', 'Imaandaar Charwaha', 'ईमानदार चरवाहा', 'ایماندار چرواہا'),
    color: '#ffe2c2',
    ages: ['young'],
    source: 'Musnad Ahmad 3598',
    cover: { sky: 'day', ground: 'grass', props: ['sun', 'sheep', 'mountain'] },
    pages: [
      {
        scene: { sky: 'day', ground: 'grass', props: ['sun', 'sheep', 'mountain'] },
        text: t(
          'A young boy named Abdullah ibn Masʿud (RA) looked after sheep for a man in Makkah.',
          'Abdullah ibn Masood (RA) naam ka ek ladka Makkah mein ek aadmi ki bhedein charaata tha.',
          'अब्दुल्लाह इब्न मसऊद (र.अ.) नाम का एक लड़का मक्का में एक आदमी की भेड़ें चराता था।',
          'عبداللہ بن مسعود رضی اللہ عنہ نام کا ایک لڑکا مکہ میں ایک آدمی کی بکریاں چراتا تھا۔',
        ),
      },
      {
        scene: { sky: 'day', ground: 'desert', props: ['sun', 'sheep', 'palm'] },
        text: t(
          'One hot day, the Prophet ﷺ and Abu Bakr (RA) passed by and asked: "Young man, do you have some milk for us?"',
          'Ek garam din, Nabi ﷺ aur Abu Bakr (RA) wahan se guzre aur poochha: "Ae ladke, kya tumhare paas hamare liye doodh hai?"',
          'एक गरम दिन, नबी ﷺ और अबू बक्र (र.अ.) वहाँ से गुज़रे और पूछा: "ऐ लड़के, क्या तुम्हारे पास हमारे लिए दूध है?"',
          'ایک گرم دن نبی ﷺ اور ابو بکر رضی اللہ عنہ وہاں سے گزرے اور پوچھا: "اے لڑکے، کیا تمہارے پاس ہمارے لیے دودھ ہے؟"',
        ),
      },
      {
        scene: { sky: 'day', ground: 'grass', props: ['sun', 'sheep', 'shield'] },
        text: t(
          'Abdullah said: "Yes, but these sheep are not mine. They were trusted to me, so I cannot give their milk."',
          'Abdullah ne kaha: "Haan, lekin yeh bhedein meri nahin hain. Yeh mujhe amaanat mein di gayi hain, is liye main inka doodh nahin de sakta."',
          'अब्दुल्लाह ने कहा: "हाँ, लेकिन ये भेड़ें मेरी नहीं हैं। ये मुझे अमानत में दी गई हैं, इसलिए मैं इनका दूध नहीं दे सकता।"',
          'عبداللہ نے کہا: "جی ہاں، لیکن یہ بکریاں میری نہیں ہیں۔ یہ میرے پاس امانت ہیں، اس لیے میں ان کا دودھ نہیں دے سکتا۔"',
        ),
      },
      {
        scene: { sky: 'day', ground: 'grass', props: ['sun', 'sheep', 'sparkles'] },
        text: t(
          'The Prophet ﷺ loved his honesty. He asked for a young sheep that had no milk, and by Allah’s will it gave milk for everyone!',
          'Nabi ﷺ ko uski imaandaari bahut pasand aayi. Unhone ek chhoti bhed mangwaayi jiska doodh nahin tha, aur Allah ke hukm se usne sab ke liye doodh diya!',
          'नबी ﷺ को उसकी ईमानदारी बहुत पसंद आई। उन्होंने एक छोटी भेड़ मँगवाई जिसका दूध नहीं था, और अल्लाह के हुक्म से उसने सबके लिए दूध दिया!',
          'نبی ﷺ کو اس کی ایمانداری بہت پسند آئی۔ آپ ﷺ نے ایک چھوٹی بکری منگوائی جس کا دودھ نہیں تھا، اور اللہ کے حکم سے اس نے سب کے لیے دودھ دیا!',
        ),
      },
      {
        scene: { sky: 'night', ground: 'city', props: ['moon', 'lantern', 'book'] },
        text: t(
          'Abdullah (RA) became a Muslim and one of the greatest teachers of the Quran.',
          'Abdullah (RA) Musalman hue aur Quran ke sab se bade ustaadon mein se ek bane.',
          'अब्दुल्लाह (र.अ.) मुसलमान हुए और क़ुरआन के सबसे बड़े उस्तादों में से एक बने।',
          'عبداللہ رضی اللہ عنہ مسلمان ہوئے اور قرآن کے سب سے بڑے استادوں میں سے ایک بنے۔',
        ),
      },
    ],
    moral: t(
      'Be honest with things that belong to others.',
      'Doosron ki cheezon mein imaandaar raho.',
      'दूसरों की चीज़ों में ईमानदार रहो।',
      'دوسروں کی چیزوں میں ایماندار رہو۔',
    ),
  },
  {
    id: 'camel',
    title: t('The Crying Camel', 'Rota Hua Oont', 'रोता हुआ ऊँट', 'روتا ہوا اونٹ'),
    color: '#ffd3b5',
    ages: ['little', 'young'],
    bedtime: true,
    source: 'Abu Dawud 2549',
    cover: { sky: 'sunset', ground: 'grass', props: ['camel', 'palm'] },
    pages: [
      {
        scene: { sky: 'day', ground: 'grass', props: ['sun', 'palm', 'tree'] },
        text: t(
          'One day, the Prophet ﷺ walked into a garden in Madinah.',
          'Ek din Nabi ﷺ Madinah ke ek baagh mein tashreef le gaye.',
          'एक दिन नबी ﷺ मदीना के एक बाग़ में तशरीफ़ ले गए।',
          'ایک دن نبی ﷺ مدینہ کے ایک باغ میں تشریف لے گئے۔',
        ),
      },
      {
        scene: { sky: 'day', ground: 'grass', props: ['camel', 'palm'] },
        text: t(
          'There was a camel in the garden. When it saw the Prophet ﷺ, it began to cry.',
          'Baagh mein ek oont tha. Jab usne Nabi ﷺ ko dekha, to woh rone laga.',
          'बाग़ में एक ऊँट था। जब उसने नबी ﷺ को देखा, तो वह रोने लगा।',
          'باغ میں ایک اونٹ تھا۔ جب اس نے نبی ﷺ کو دیکھا تو وہ رونے لگا۔',
        ),
      },
      {
        scene: { sky: 'sunset', ground: 'grass', props: ['camel', 'heart'] },
        text: t(
          'The Prophet ﷺ went to it and gently stroked its head, and the camel became calm.',
          'Nabi ﷺ uske paas gaye aur pyaar se uske sar par haath phera, aur oont chup ho gaya.',
          'नबी ﷺ उसके पास गए और प्यार से उसके सर पर हाथ फेरा, और ऊँट चुप हो गया।',
          'نبی ﷺ اس کے پاس گئے اور پیار سے اس کے سر پر ہاتھ پھیرا، اور اونٹ پرسکون ہو گیا۔',
        ),
      },
      {
        scene: { sky: 'sunset', ground: 'grass', props: ['camel', 'palm', 'birds'] },
        text: t(
          'He asked who owned the camel and told the young owner: "Fear Allah about this animal. It told me you keep it hungry and tired."',
          'Unhone poochha yeh oont kiska hai, aur uske jawaan maalik se kaha: "Is jaanwar ke baare mein Allah se daro. Isne mujhe bataya ke tum ise bhooka rakhte ho aur thaka dete ho."',
          'उन्होंने पूछा यह ऊँट किसका है, और उसके जवान मालिक से कहा: "इस जानवर के बारे में अल्लाह से डरो। इसने मुझे बताया कि तुम इसे भूखा रखते हो और थका देते हो।"',
          'آپ ﷺ نے پوچھا یہ اونٹ کس کا ہے، اور اس کے نوجوان مالک سے فرمایا: "اس جانور کے بارے میں اللہ سے ڈرو۔ اس نے مجھے بتایا ہے کہ تم اسے بھوکا رکھتے ہو اور تھکا دیتے ہو۔"',
        ),
      },
      {
        scene: { sky: 'night', ground: 'grass', props: ['moon', 'stars', 'camel'] },
        text: t(
          'Animals have feelings too. Allah made them, and He wants us to feed them and care for them.',
          'Jaanwaron ke bhi ehsaasaat hote hain. Allah ne unhein banaya hai aur Woh chahta hai ke hum unhein khilaayein aur unka khayal rakhein.',
          'जानवरों के भी एहसासात होते हैं। अल्लाह ने उन्हें बनाया है और वह चाहता है कि हम उन्हें खिलाएँ और उनका ख़याल रखें।',
          'جانوروں کے بھی احساسات ہوتے ہیں۔ اللہ نے انہیں بنایا ہے اور وہ چاہتا ہے کہ ہم انہیں کھلائیں اور ان کا خیال رکھیں۔',
        ),
      },
    ],
    moral: t(
      'Be gentle and kind to every animal.',
      'Har jaanwar ke saath narmi aur pyaar karo.',
      'हर जानवर के साथ नरमी और प्यार करो।',
      'ہر جانور کے ساتھ نرمی اور پیار کرو۔',
    ),
  },
  {
    id: 'sunnah-sleep',
    title: t('Sleeping the Sunnah Way', 'Sunnat Tareeqe se Sona', 'सुन्नत तरीक़े से सोना', 'سنت طریقے سے سونا'),
    color: '#c7d2ff',
    ages: ['little', 'young'],
    bedtime: true,
    source: 'Bukhari 247, 5017, 6320; Abu Dawud 5045',
    cover: { sky: 'night', ground: 'city', props: ['moon', 'stars', 'lantern', 'houses'] },
    pages: [
      {
        scene: { sky: 'night', ground: 'city', props: ['moon', 'stars', 'houses'] },
        text: t(
          'When the night came, the Prophet ﷺ got ready for bed.',
          'Jab raat aati, to Nabi ﷺ sone ki tayyari karte.',
          'जब रात आती, तो नबी ﷺ सोने की तैयारी करते।',
          'جب رات آتی تو نبی ﷺ سونے کی تیاری کرتے۔',
        ),
      },
      {
        scene: { sky: 'night', ground: 'none', props: ['moon', 'drops'] },
        text: t(
          'He made wudu, so he went to sleep clean and fresh.',
          'Woh wuzu karte, taake paak saaf ho kar soyein.',
          'वह वुज़ू करते, ताकि पाक-साफ़ होकर सोएँ।',
          'آپ ﷺ وضو کرتے تاکہ پاک صاف ہو کر سوئیں۔',
        ),
      },
      {
        scene: { sky: 'night', ground: 'none', props: ['moon', 'stars', 'cloud'] },
        text: t(
          'He dusted his bed, lay down on his right side, and put his right hand under his cheek.',
          'Woh apna bistar jhaadte, daayein karwat lete, aur daayaan haath gaal ke neeche rakhte.',
          'वह अपना बिस्तर झाड़ते, दाईं करवट लेटते, और दायाँ हाथ गाल के नीचे रखते।',
          'آپ ﷺ اپنا بستر جھاڑتے، دائیں کروٹ لیٹتے اور دایاں ہاتھ گال کے نیچے رکھتے۔',
        ),
      },
      {
        scene: { sky: 'night', ground: 'none', props: ['moon', 'stars', 'book'] },
        text: t(
          'He recited the three Quls, blew softly into his hands, and wiped them over his body.',
          'Woh teeno Qul padhte, haathon mein halka sa phoonkte, aur unhein apne jism par pherte.',
          'वह तीनों क़ुल पढ़ते, हाथों में हल्का सा फूँकते, और उन्हें अपने जिस्म पर फेरते।',
          'آپ ﷺ تینوں قل پڑھتے، ہاتھوں میں ہلکا سا پھونکتے اور انہیں اپنے جسم پر پھیرتے۔',
        ),
      },
      {
        scene: { sky: 'night', ground: 'city', props: ['moon', 'stars', 'lantern'] },
        text: t(
          'Then he said: "Allāhumma bismika amūtu wa aḥyā." Now you can do it too. Good night!',
          'Phir farmaate: "Allahumma bismika amootu wa ahya." Ab tum bhi aisa karo. Shab bakhair!',
          'फिर फ़रमाते: "अल्लाहुम्मा बिस्मिका अमूतु व अहया।" अब तुम भी ऐसा करो। शब बख़ैर!',
          'پھر فرماتے: "اَللّٰهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا"۔ اب تم بھی ایسا کرو۔ شب بخیر!',
        ),
      },
    ],
    moral: t(
      'Sleep the Sunnah way: with wudu, Quran and a dua.',
      'Sunnat tareeqe se so: wuzu, Quran aur dua ke saath.',
      'सुन्नत तरीक़े से सो: वुज़ू, क़ुरआन और दुआ के साथ।',
      'سنت طریقے سے سوؤ: وضو، قرآن اور دعا کے ساتھ۔',
    ),
  },
];

export const storyById = (id: string) => STORIES.find((s) => s.id === id);
