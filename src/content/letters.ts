import type { T4 } from '../i18n/types';

export interface Letter {
  id: string;
  /** Isolated letter form. */
  glyph: string;
  /** Letter name in Arabic script, used for text-to-speech. */
  nameAr: string;
  /** Latin name shown to children. */
  name: string;
  /** Short sound hint. */
  sound: string;
  example: { ar: string; tr: string; emoji: string; meaning: T4 };
}

const L = (
  id: string,
  glyph: string,
  nameAr: string,
  name: string,
  sound: string,
  ar: string,
  tr: string,
  emoji: string,
  en: string,
  hing: string,
  hi: string,
  ur: string,
): Letter => ({ id, glyph, nameAr, name, sound, example: { ar, tr, emoji, meaning: { en, hing, hi, ur } } });

/** Huroof-e-Tahajji: the 28 letters of the Arabic alphabet in Qaida order. */
export const LETTERS: readonly Letter[] = [
  L('alif', 'ا', 'أَلِف', 'Alif', 'a', 'أَسَد', 'asad', '🦁', 'Lion', 'Sher', 'शेर', 'شیر'),
  L('ba', 'ب', 'بَاء', 'Baa', 'b', 'بَطَّة', 'battah', '🦆', 'Duck', 'Batakh', 'बत्तख़', 'بطخ'),
  L('ta', 'ت', 'تَاء', 'Taa', 't', 'تُفَّاح', 'tuffaah', '🍎', 'Apple', 'Seb', 'सेब', 'سیب'),
  L('tha', 'ث', 'ثَاء', 'Thaa', 'th', 'ثَعْلَب', "tha'lab", '🦊', 'Fox', 'Lomdi', 'लोमड़ी', 'لومڑی'),
  L('jim', 'ج', 'جِيم', 'Jeem', 'j', 'جَمَل', 'jamal', '🐪', 'Camel', 'Oont', 'ऊँट', 'اونٹ'),
  L('haa', 'ح', 'حَاء', 'Haa', 'h', 'حِصَان', 'hisaan', '🐴', 'Horse', 'Ghoda', 'घोड़ा', 'گھوڑا'),
  L('kha', 'خ', 'خَاء', 'Khaa', 'kh', 'خَرُوف', 'kharoof', '🐑', 'Sheep', 'Bhed', 'भेड़', 'بھیڑ'),
  L('dal', 'د', 'دَال', 'Daal', 'd', 'دُبّ', 'dubb', '🐻', 'Bear', 'Bhalu', 'भालू', 'بھالو'),
  L('dhal', 'ذ', 'ذَال', 'Dhaal', 'dh', 'ذُرَة', 'dhurah', '🌽', 'Corn', 'Makka', 'मक्का', 'مکئی'),
  L('ra', 'ر', 'رَاء', 'Raa', 'r', 'رَعْد', "ra'd", '⛈️', 'Thunder', 'Baadal ki garaj', 'बादल की गरज', 'بادل کی گرج'),
  L('zay', 'ز', 'زَاي', 'Zaay', 'z', 'زَرَافَة', 'zaraafah', '🦒', 'Giraffe', 'Jiraf', 'जिराफ़', 'زرافہ'),
  L('sin', 'س', 'سِين', 'Seen', 's', 'سَمَكَة', 'samakah', '🐟', 'Fish', 'Machhli', 'मछली', 'مچھلی'),
  L('shin', 'ش', 'شِين', 'Sheen', 'sh', 'شَمْس', 'shams', '☀️', 'Sun', 'Suraj', 'सूरज', 'سورج'),
  L('sad', 'ص', 'صَاد', 'Saad', 's (heavy)', 'صَقْر', 'saqr', '🦅', 'Falcon', 'Baaz', 'बाज़', 'باز'),
  L('dad', 'ض', 'ضَاد', 'Daad', 'd (heavy)', 'ضِفْدَع', "difda'", '🐸', 'Frog', 'Mendhak', 'मेंढक', 'مینڈک'),
  L('taa', 'ط', 'طَاء', 'Taa (heavy)', 't (heavy)', 'طَائِرَة', "taa'irah", '✈️', 'Aeroplane', 'Hawai jahaz', 'हवाई जहाज़', 'ہوائی جہاز'),
  L('zaa', 'ظ', 'ظَاء', 'Zaa (heavy)', 'z (heavy)', 'ظَرْف', 'zarf', '✉️', 'Envelope', 'Lifafa', 'लिफ़ाफ़ा', 'لفافہ'),
  L('ain', 'ع', 'عَيْن', "'Ain", "'a", 'عِنَب', "'inab", '🍇', 'Grapes', 'Angoor', 'अंगूर', 'انگور'),
  L('ghain', 'غ', 'غَيْن', 'Ghain', 'gh', 'غَيْمَة', 'ghaymah', '☁️', 'Cloud', 'Baadal', 'बादल', 'بادل'),
  L('fa', 'ف', 'فَاء', 'Faa', 'f', 'فِيل', 'feel', '🐘', 'Elephant', 'Haathi', 'हाथी', 'ہاتھی'),
  L('qaf', 'ق', 'قَاف', 'Qaaf', 'q', 'قَمَر', 'qamar', '🌙', 'Moon', 'Chaand', 'चाँद', 'چاند'),
  L('kaf', 'ك', 'كَاف', 'Kaaf', 'k', 'كِتَاب', 'kitaab', '📖', 'Book', 'Kitaab', 'किताब', 'کتاب'),
  L('lam', 'ل', 'لَام', 'Laam', 'l', 'لَيْمُون', 'laymoon', '🍋', 'Lemon', 'Nimbu', 'नींबू', 'لیموں'),
  L('mim', 'م', 'مِيم', 'Meem', 'm', 'مَوْز', 'mawz', '🍌', 'Banana', 'Kela', 'केला', 'کیلا'),
  L('nun', 'ن', 'نُون', 'Noon', 'n', 'نَحْلَة', 'nahlah', '🐝', 'Bee', 'Madhumakkhi', 'मधुमक्खी', 'شہد کی مکھی'),
  L('waw', 'و', 'وَاو', 'Waaw', 'w', 'وَرْدَة', 'wardah', '🌹', 'Rose', 'Gulab', 'गुलाब', 'گلاب'),
  L('ha', 'ه', 'هَاء', 'Haa (soft)', 'h (soft)', 'هَدِيَّة', 'hadiyyah', '🎁', 'Gift', 'Tohfa', 'तोहफ़ा', 'تحفہ'),
  L('ya', 'ي', 'يَاء', 'Yaa', 'y', 'يَد', 'yad', '✋', 'Hand', 'Haath', 'हाथ', 'ہاتھ'),
];

export const letterById = (id: string) => LETTERS.find((l) => l.id === id);
