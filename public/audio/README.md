# Bundled audio for Noor Kids

Drop recordings into this folder using the exact file names below. The app picks them up at
build time and plays them instead of the text-to-speech voice. Anything not recorded yet falls
back to the most natural voice on the device, so you can add files gradually.

> This file is generated. After changing app content, run `node scripts/audio-files.mjs`.
> To see which files are still missing, run `node scripts/audio-files.mjs --check`.

## Recording tips

- **Format:** `.mp3` (mono, 44.1 kHz, 96–128 kbps is plenty). `.m4a`, `.ogg` and `.wav` also work; `.mp3` wins if several exist.
- **Names:** lowercase, exactly as listed. Folders matter.
- **Trim silence** at the start and end; the app adds its own pauses between clips.
- **Even volume** across files (normalise to about −16 LUFS).
- **Slow mode** plays recordings at 0.8x with the pitch preserved, so record at a natural pace.
- Quran and dua audio should be recorded by a qualified Qari (or reviewed by one if AI-generated).
- After adding files: `npm run build` (or restart `npm run dev`), then `npx cap sync android`.
  Everything is bundled into the APK and works offline.

## Buddy (Noor the moon)

Put a file in `buddy/` to use it for every language. To record a language-specific version, put it in `buddy/<lang>/` (`en`, `hing`, `hi`, `ur`); that one wins for that language. The greeting with the child’s name uses `salam` (names cannot be pre-recorded).

| File | What to record |
| --- | --- |
| `buddy/salam.mp3` | Assalamu Alaikum! I am Noor. |
| `buddy/shabash.mp3` | MashaAllah, Shabash! |
| `buddy/subhanallah.mp3` | SubhanAllah, well done! |
| `buddy/alhamdulillah.mp3` | Alhamdulillah, you did it! |
| `buddy/try-again.mp3` | Good try! You can do it! |
| `buddy/lets-learn.mp3` | What shall we learn today? |

## Letters (Huroof-e-Tahajji)

The letter name as a Qari would teach it in Qaida. The Slow button plays it at 0.8x.

| File | What to record |
| --- | --- |
| `letters/alif.mp3` | ا  Alif (أَلِف) |
| `letters/ba.mp3` | ب  Baa (بَاء) |
| `letters/ta.mp3` | ت  Taa (تَاء) |
| `letters/tha.mp3` | ث  Thaa (ثَاء) |
| `letters/jim.mp3` | ج  Jeem (جِيم) |
| `letters/haa.mp3` | ح  Haa (حَاء) |
| `letters/kha.mp3` | خ  Khaa (خَاء) |
| `letters/dal.mp3` | د  Daal (دَال) |
| `letters/dhal.mp3` | ذ  Dhaal (ذَال) |
| `letters/ra.mp3` | ر  Raa (رَاء) |
| `letters/zay.mp3` | ز  Zaay (زَاي) |
| `letters/sin.mp3` | س  Seen (سِين) |
| `letters/shin.mp3` | ش  Sheen (شِين) |
| `letters/sad.mp3` | ص  Saad (صَاد) |
| `letters/dad.mp3` | ض  Daad (ضَاد) |
| `letters/taa.mp3` | ط  Taa (heavy) (طَاء) |
| `letters/zaa.mp3` | ظ  Zaa (heavy) (ظَاء) |
| `letters/ain.mp3` | ع  'Ain (عَيْن) |
| `letters/ghain.mp3` | غ  Ghain (غَيْن) |
| `letters/fa.mp3` | ف  Faa (فَاء) |
| `letters/qaf.mp3` | ق  Qaaf (قَاف) |
| `letters/kaf.mp3` | ك  Kaaf (كَاف) |
| `letters/lam.mp3` | ل  Laam (لَام) |
| `letters/mim.mp3` | م  Meem (مِيم) |
| `letters/nun.mp3` | ن  Noon (نُون) |
| `letters/waw.mp3` | و  Waaw (وَاو) |
| `letters/ha.mp3` | ه  Haa (soft) (هَاء) |
| `letters/ya.mp3` | ي  Yaa (يَاء) |

## Duas

Arabic only. The Repeat button replays the same file up to 3 times.

| File | What to record |
| --- | --- |
| `duas/waking-up.mp3` | Waking Up |
| `duas/sleeping.mp3` | Before Sleeping |
| `duas/before-eating.mp3` | Before Eating |
| `duas/after-eating.mp3` | After Eating |
| `duas/entering-washroom.mp3` | Entering the Washroom |
| `duas/leaving-washroom.mp3` | Leaving the Washroom |
| `duas/travelling.mp3` | Travelling |
| `duas/leaving-home.mp3` | Leaving Home |
| `duas/entering-masjid.mp3` | Entering the Masjid |
| `duas/more-knowledge.mp3` | For More Knowledge |
| `duas/for-parents.mp3` | For Parents |
| `duas/after-sneezing.mp3` | After Sneezing |

## Surahs

One file per ayah (`01`, `02` …) enables ayah highlighting. If you only have one recording of the whole surah, name it `surahs/<surah>.mp3` instead; it is used for "Play all". Do not include the Bismillah in ayah files, except Al-Fatiha `01` (it is ayah 1 there).

| File | What to record |
| --- | --- |
| `surahs/fatiha.mp3` | Al-Fatiha: whole surah (optional alternative to the ayah files) |
| `surahs/fatiha/01.mp3` | Al-Fatiha 1: Bismillāhir-Raḥmānir-Raḥīm |
| `surahs/fatiha/02.mp3` | Al-Fatiha 2: Al-ḥamdu lillāhi Rabbil-ʿālamīn |
| `surahs/fatiha/03.mp3` | Al-Fatiha 3: Ar-Raḥmānir-Raḥīm |
| `surahs/fatiha/04.mp3` | Al-Fatiha 4: Māliki yawmid-dīn |
| `surahs/fatiha/05.mp3` | Al-Fatiha 5: Iyyāka naʿbudu wa iyyāka nastaʿīn |
| `surahs/fatiha/06.mp3` | Al-Fatiha 6: Ihdinaṣ-ṣirāṭal-mustaqīm |
| `surahs/fatiha/07.mp3` | Al-Fatiha 7: Ṣirāṭal-ladhīna anʿamta ʿalayhim, ghayril-maghḍūbi ʿalayhim wa laḍ-ḍāllīn |
| `surahs/ikhlas.mp3` | Al-Ikhlas: whole surah (optional alternative to the ayah files) |
| `surahs/ikhlas/01.mp3` | Al-Ikhlas 1: Qul huwallāhu aḥad |
| `surahs/ikhlas/02.mp3` | Al-Ikhlas 2: Allāhuṣ-ṣamad |
| `surahs/ikhlas/03.mp3` | Al-Ikhlas 3: Lam yalid wa lam yūlad |
| `surahs/ikhlas/04.mp3` | Al-Ikhlas 4: Wa lam yakul-lahū kufuwan aḥad |
| `surahs/falaq.mp3` | Al-Falaq: whole surah (optional alternative to the ayah files) |
| `surahs/falaq/01.mp3` | Al-Falaq 1: Qul aʿūdhu bi Rabbil-falaq |
| `surahs/falaq/02.mp3` | Al-Falaq 2: Min sharri mā khalaq |
| `surahs/falaq/03.mp3` | Al-Falaq 3: Wa min sharri ghāsiqin idhā waqab |
| `surahs/falaq/04.mp3` | Al-Falaq 4: Wa min sharrin-naffāthāti fil-ʿuqad |
| `surahs/falaq/05.mp3` | Al-Falaq 5: Wa min sharri ḥāsidin idhā ḥasad |
| `surahs/nas.mp3` | An-Nas: whole surah (optional alternative to the ayah files) |
| `surahs/nas/01.mp3` | An-Nas 1: Qul aʿūdhu bi Rabbin-nās |
| `surahs/nas/02.mp3` | An-Nas 2: Malikin-nās |
| `surahs/nas/03.mp3` | An-Nas 3: Ilāhin-nās |
| `surahs/nas/04.mp3` | An-Nas 4: Min sharril-waswāsil-khannās |
| `surahs/nas/05.mp3` | An-Nas 5: Alladhī yuwaswisu fī ṣudūrin-nās |
| `surahs/nas/06.mp3` | An-Nas 6: Minal-jinnati wan-nās |
| `surahs/kawthar.mp3` | Al-Kawthar: whole surah (optional alternative to the ayah files) |
| `surahs/kawthar/01.mp3` | Al-Kawthar 1: Innā aʿṭaynākal-kawthar |
| `surahs/kawthar/02.mp3` | Al-Kawthar 2: Faṣalli li Rabbika wanḥar |
| `surahs/kawthar/03.mp3` | Al-Kawthar 3: Inna shāniʾaka huwal-abtar |
| `surahs/asr.mp3` | Al-Asr: whole surah (optional alternative to the ayah files) |
| `surahs/asr/01.mp3` | Al-Asr 1: Wal-ʿaṣr |
| `surahs/asr/02.mp3` | Al-Asr 2: Innal-insāna lafī khusr |
| `surahs/asr/03.mp3` | Al-Asr 3: Illal-ladhīna āmanū wa ʿamiluṣ-ṣāliḥāti wa tawāṣaw bil-ḥaqqi wa tawāṣaw biṣ-ṣabr |
| `surahs/kafirun.mp3` | Al-Kafirun: whole surah (optional alternative to the ayah files) |
| `surahs/kafirun/01.mp3` | Al-Kafirun 1: Qul yā ayyuhal-kāfirūn |
| `surahs/kafirun/02.mp3` | Al-Kafirun 2: Lā aʿbudu mā taʿbudūn |
| `surahs/kafirun/03.mp3` | Al-Kafirun 3: Wa lā antum ʿābidūna mā aʿbud |
| `surahs/kafirun/04.mp3` | Al-Kafirun 4: Wa lā ana ʿābidum-mā ʿabadtum |
| `surahs/kafirun/05.mp3` | Al-Kafirun 5: Wa lā antum ʿābidūna mā aʿbud |
| `surahs/kafirun/06.mp3` | Al-Kafirun 6: Lakum dīnukum wa liya dīn |
| `surahs/nasr.mp3` | An-Nasr: whole surah (optional alternative to the ayah files) |
| `surahs/nasr/01.mp3` | An-Nasr 1: Idhā jāʾa naṣrullāhi wal-fatḥ |
| `surahs/nasr/02.mp3` | An-Nasr 2: Wa raʾaytan-nāsa yadkhulūna fī dīnillāhi afwājā |
| `surahs/nasr/03.mp3` | An-Nasr 3: Fasabbiḥ biḥamdi Rabbika wastaghfirh, innahū kāna tawwābā |
| `surahs/kursi.mp3` | Ayat-ul-Kursi: whole surah (optional alternative to the ayah files) |
| `surahs/kursi/01.mp3` | Ayat-ul-Kursi 1: Allāhu lā ilāha illā huwal-Ḥayyul-Qayyūm |
| `surahs/kursi/02.mp3` | Ayat-ul-Kursi 2: Lā taʾkhudhuhū sinatuw-wa lā nawm |
| `surahs/kursi/03.mp3` | Ayat-ul-Kursi 3: Lahū mā fis-samāwāti wa mā fil-arḍ |
| `surahs/kursi/04.mp3` | Ayat-ul-Kursi 4: Man dhal-ladhī yashfaʿu ʿindahū illā bi-idhnih |
| `surahs/kursi/05.mp3` | Ayat-ul-Kursi 5: Yaʿlamu mā bayna aydīhim wa mā khalfahum |
| `surahs/kursi/06.mp3` | Ayat-ul-Kursi 6: Wa lā yuḥīṭūna bishayʾim-min ʿilmihī illā bimā shāʾ |
| `surahs/kursi/07.mp3` | Ayat-ul-Kursi 7: Wasiʿa kursiyyuhus-samāwāti wal-arḍ |
| `surahs/kursi/08.mp3` | Ayat-ul-Kursi 8: Wa lā yaʾūduhū ḥifẓuhumā |
| `surahs/kursi/09.mp3` | Ayat-ul-Kursi 9: Wa huwal-ʿAliyyul-ʿAẓīm |

## Stories

Narration of each page in each language. `moral.mp3` is the closing lesson page (say "Lesson." first). Record only the languages you need; missing ones use the voice fallback.

| File | What to record |
| --- | --- |
| `stories/amin/en/01.mp3` | The Trustworthy Boy ﷺ (English) page 1: Long ago, in the city of Makkah, a very special baby was born. His nam… |
| `stories/amin/en/02.mp3` | The Trustworthy Boy ﷺ (English) page 2: As a baby he lived in the desert with a kind lady named Halimah. Her h… |
| `stories/amin/en/03.mp3` | The Trustworthy Boy ﷺ (English) page 3: He grew up with his loving grandfather, and then with his kind uncle A… |
| `stories/amin/en/04.mp3` | The Trustworthy Boy ﷺ (English) page 4: As a boy he looked after sheep on the hills. He was gentle, patient an… |
| `stories/amin/en/05.mp3` | The Trustworthy Boy ﷺ (English) page 5: He never told a lie and always kept his promises. Everyone called him … |
| `stories/amin/en/moral.mp3` | The Trustworthy Boy ﷺ (English) lesson: Be honest and keep your promises, just like our Prophet ﷺ. |
| `stories/amin/hing/01.mp3` | The Trustworthy Boy ﷺ (Hinglish) page 1: Bahut pehle, Makkah shehar mein, ek bahut khaas bachcha paida hua. Unk… |
| `stories/amin/hing/02.mp3` | The Trustworthy Boy ﷺ (Hinglish) page 2: Bachpan mein woh registan mein ek meharbaan khatoon Halimah ke paas ra… |
| `stories/amin/hing/03.mp3` | The Trustworthy Boy ﷺ (Hinglish) page 3: Woh apne pyaare dada ke saath, phir apne meharbaan chacha Abu Talib ke… |
| `stories/amin/hing/04.mp3` | The Trustworthy Boy ﷺ (Hinglish) page 4: Bachpan mein woh pahadon par bhedein charaate the. Woh narm, sabr wale… |
| `stories/amin/hing/05.mp3` | The Trustworthy Boy ﷺ (Hinglish) page 5: Unhone kabhi jhooth nahin bola aur hamesha wada nibhaya. Sab unhein Al… |
| `stories/amin/hing/moral.mp3` | The Trustworthy Boy ﷺ (Hinglish) lesson: Sach bolo aur wada nibhao, bilkul hamare Nabi ﷺ ki tarah. |
| `stories/amin/hi/01.mp3` | The Trustworthy Boy ﷺ (Hindi) page 1: बहुत पहले, मक्का शहर में, एक बहुत ख़ास बच्चा पैदा हुआ। उनका नाम था मुह… |
| `stories/amin/hi/02.mp3` | The Trustworthy Boy ﷺ (Hindi) page 2: बचपन में वह रेगिस्तान में एक मेहरबान ख़ातून हलीमा के पास रहे। उनके घर … |
| `stories/amin/hi/03.mp3` | The Trustworthy Boy ﷺ (Hindi) page 3: वह अपने प्यारे दादा के साथ, फिर अपने मेहरबान चाचा अबू तालिब के साथ बड़… |
| `stories/amin/hi/04.mp3` | The Trustworthy Boy ﷺ (Hindi) page 4: बचपन में वह पहाड़ों पर भेड़ें चराते थे। वह नरम, सब्र वाले और मेहनती थे… |
| `stories/amin/hi/05.mp3` | The Trustworthy Boy ﷺ (Hindi) page 5: उन्होंने कभी झूठ नहीं बोला और हमेशा वादा निभाया। सब उन्हें अल-अमीन कहत… |
| `stories/amin/hi/moral.mp3` | The Trustworthy Boy ﷺ (Hindi) lesson: सच बोलो और वादा निभाओ, बिल्कुल हमारे नबी ﷺ की तरह। |
| `stories/amin/ur/01.mp3` | The Trustworthy Boy ﷺ (Urdu) page 1: بہت پہلے، مکہ شہر میں ایک بہت خاص بچہ پیدا ہوا۔ ان کا نام محمد ﷺ تھا۔ |
| `stories/amin/ur/02.mp3` | The Trustworthy Boy ﷺ (Urdu) page 2: بچپن میں وہ صحرا میں ایک مہربان خاتون حلیمہ کے پاس رہے۔ ان کے گھر میں … |
| `stories/amin/ur/03.mp3` | The Trustworthy Boy ﷺ (Urdu) page 3: وہ اپنے پیارے دادا کے ساتھ، پھر اپنے مہربان چچا ابو طالب کے ساتھ بڑے ہ… |
| `stories/amin/ur/04.mp3` | The Trustworthy Boy ﷺ (Urdu) page 4: بچپن میں وہ پہاڑوں پر بکریاں چراتے تھے۔ وہ نرم دل، صابر اور محنتی تھے۔ |
| `stories/amin/ur/05.mp3` | The Trustworthy Boy ﷺ (Urdu) page 5: انہوں نے کبھی جھوٹ نہیں بولا اور ہمیشہ وعدہ نبھایا۔ سب انہیں الامین کہ… |
| `stories/amin/ur/moral.mp3` | The Trustworthy Boy ﷺ (Urdu) lesson: سچ بولو اور وعدہ نبھاؤ، بالکل ہمارے نبی ﷺ کی طرح۔ |
| `stories/nuh/en/01.mp3` | Prophet Nuh (AS) and the Ark (English) page 1: Prophet Nuh (AS) told his people for many, many years: "Worship only A… |
| `stories/nuh/en/02.mp3` | Prophet Nuh (AS) and the Ark (English) page 2: Most people did not listen. They even laughed at him. But Nuh (AS) sta… |
| `stories/nuh/en/03.mp3` | Prophet Nuh (AS) and the Ark (English) page 3: Allah told Nuh (AS) to build a big boat called the Ark. He built it on… |
| `stories/nuh/en/04.mp3` | Prophet Nuh (AS) and the Ark (English) page 4: The believers came aboard with pairs of animals. Then heavy rain fell … |
| `stories/nuh/en/05.mp3` | Prophet Nuh (AS) and the Ark (English) page 5: Allah kept everyone on the Ark safe. The water went down and the Ark r… |
| `stories/nuh/en/moral.mp3` | Prophet Nuh (AS) and the Ark (English) lesson: Obey Allah and be patient, even when others laugh. |
| `stories/nuh/hing/01.mp3` | Prophet Nuh (AS) and the Ark (Hinglish) page 1: Hazrat Nuh (AS) ne bahut saalon tak apni qaum se kaha: "Sirf Allah ki … |
| `stories/nuh/hing/02.mp3` | Prophet Nuh (AS) and the Ark (Hinglish) page 2: Zyada tar logon ne nahin suna. Woh un par hanste bhi the. Lekin Nuh (A… |
| `stories/nuh/hing/03.mp3` | Prophet Nuh (AS) and the Ark (Hinglish) page 3: Allah ne Nuh (AS) ko ek badi kashti banane ka hukm diya. Unhone use so… |
| `stories/nuh/hing/04.mp3` | Prophet Nuh (AS) and the Ark (Hinglish) page 4: Imaan wale jaanwaron ke jodon ke saath kashti mein sawaar hue. Phir te… |
| `stories/nuh/hing/05.mp3` | Prophet Nuh (AS) and the Ark (Hinglish) page 5: Allah ne kashti mein sab ko mehfooz rakha. Paani utar gaya aur kashti … |
| `stories/nuh/hing/moral.mp3` | Prophet Nuh (AS) and the Ark (Hinglish) lesson: Allah ka hukm maano aur sabr karo, chahe log hansein. |
| `stories/nuh/hi/01.mp3` | Prophet Nuh (AS) and the Ark (Hindi) page 1: हज़रत नूह (अ.स.) ने बहुत सालों तक अपनी क़ौम से कहा: "सिर्फ़ अल्लाह की … |
| `stories/nuh/hi/02.mp3` | Prophet Nuh (AS) and the Ark (Hindi) page 2: ज़्यादातर लोगों ने नहीं सुना। वे उन पर हँसते भी थे। लेकिन नूह (अ.स.) न… |
| `stories/nuh/hi/03.mp3` | Prophet Nuh (AS) and the Ark (Hindi) page 3: अल्लाह ने नूह (अ.स.) को एक बड़ी कश्ती बनाने का हुक्म दिया। उन्होंने उस… |
| `stories/nuh/hi/04.mp3` | Prophet Nuh (AS) and the Ark (Hindi) page 4: ईमान वाले जानवरों के जोड़ों के साथ कश्ती में सवार हुए। फिर तेज़ बारिश … |
| `stories/nuh/hi/05.mp3` | Prophet Nuh (AS) and the Ark (Hindi) page 5: अल्लाह ने कश्ती में सबको महफ़ूज़ रखा। पानी उतर गया और कश्ती एक पहाड़ प… |
| `stories/nuh/hi/moral.mp3` | Prophet Nuh (AS) and the Ark (Hindi) lesson: अल्लाह का हुक्म मानो और सब्र करो, चाहे लोग हँसें। |
| `stories/nuh/ur/01.mp3` | Prophet Nuh (AS) and the Ark (Urdu) page 1: حضرت نوح علیہ السلام نے بہت سالوں تک اپنی قوم سے کہا: "صرف اللہ کی عبا… |
| `stories/nuh/ur/02.mp3` | Prophet Nuh (AS) and the Ark (Urdu) page 2: زیادہ تر لوگوں نے نہیں سنا۔ وہ ان پر ہنستے بھی تھے۔ لیکن نوح علیہ السل… |
| `stories/nuh/ur/03.mp3` | Prophet Nuh (AS) and the Ark (Urdu) page 3: اللہ نے نوح علیہ السلام کو ایک بڑی کشتی بنانے کا حکم دیا۔ انہوں نے اسے… |
| `stories/nuh/ur/04.mp3` | Prophet Nuh (AS) and the Ark (Urdu) page 4: ایمان والے جانوروں کے جوڑوں کے ساتھ کشتی میں سوار ہوئے۔ پھر تیز بارش ہ… |
| `stories/nuh/ur/05.mp3` | Prophet Nuh (AS) and the Ark (Urdu) page 5: اللہ نے کشتی میں سب کو محفوظ رکھا۔ پانی اتر گیا اور کشتی ایک پہاڑ پر ٹ… |
| `stories/nuh/ur/moral.mp3` | Prophet Nuh (AS) and the Ark (Urdu) lesson: اللہ کا حکم مانو اور صبر کرو، چاہے لوگ ہنسیں۔ |
| `stories/yunus/en/01.mp3` | Prophet Yunus (AS) and the Whale (English) page 1: Prophet Yunus (AS) called his people to Allah, but they would not list… |
| `stories/yunus/en/02.mp3` | Prophet Yunus (AS) and the Whale (English) page 2: Feeling upset, he left the town before Allah told him to, and got on a… |
| `stories/yunus/en/03.mp3` | Prophet Yunus (AS) and the Whale (English) page 3: A big storm came and Yunus (AS) went into the sea. A huge whale swallo… |
| `stories/yunus/en/04.mp3` | Prophet Yunus (AS) and the Whale (English) page 4: Inside the dark whale he prayed: "Lā ilāha illā anta, subḥānaka, innī … |
| `stories/yunus/en/05.mp3` | Prophet Yunus (AS) and the Whale (English) page 5: Allah forgave him. The whale placed him on the shore, and Allah grew a… |
| `stories/yunus/en/06.mp3` | Prophet Yunus (AS) and the Whale (English) page 6: When he went back home, all his people had believed in Allah! |
| `stories/yunus/en/moral.mp3` | Prophet Yunus (AS) and the Whale (English) lesson: When we make a mistake, we say sorry to Allah. He always listens. |
| `stories/yunus/hing/01.mp3` | Prophet Yunus (AS) and the Whale (Hinglish) page 1: Hazrat Yunus (AS) ne apni qaum ko Allah ki taraf bulaya, lekin unhone … |
| `stories/yunus/hing/02.mp3` | Prophet Yunus (AS) and the Whale (Hinglish) page 2: Pareshaan ho kar woh Allah ke hukm se pehle hi shehar chhod kar ek jah… |
| `stories/yunus/hing/03.mp3` | Prophet Yunus (AS) and the Whale (Hinglish) page 3: Ek bada toofan aaya aur Yunus (AS) samandar mein chale gaye. Ek bahut … |
| `stories/yunus/hing/04.mp3` | Prophet Yunus (AS) and the Whale (Hinglish) page 4: Andheri machhli ke pet mein unhone dua ki: "La ilaha illa anta, subhan… |
| `stories/yunus/hing/05.mp3` | Prophet Yunus (AS) and the Whale (Hinglish) page 5: Allah ne unhein maaf kar diya. Machhli ne unhein kinaare par chhod diy… |
| `stories/yunus/hing/06.mp3` | Prophet Yunus (AS) and the Whale (Hinglish) page 6: Jab woh ghar laute, to unki poori qaum Allah par imaan le aayi thi! |
| `stories/yunus/hing/moral.mp3` | Prophet Yunus (AS) and the Whale (Hinglish) lesson: Jab hum ghalti karein, to Allah se maafi maangein. Woh hamesha sunta hai. |
| `stories/yunus/hi/01.mp3` | Prophet Yunus (AS) and the Whale (Hindi) page 1: हज़रत यूनुस (अ.स.) ने अपनी क़ौम को अल्लाह की तरफ़ बुलाया, लेकिन उन्हों… |
| `stories/yunus/hi/02.mp3` | Prophet Yunus (AS) and the Whale (Hindi) page 2: परेशान होकर वह अल्लाह के हुक्म से पहले ही शहर छोड़कर एक जहाज़ में बैठ … |
| `stories/yunus/hi/03.mp3` | Prophet Yunus (AS) and the Whale (Hindi) page 3: एक बड़ा तूफ़ान आया और यूनुस (अ.स.) समंदर में चले गए। एक बहुत बड़ी मछली… |
| `stories/yunus/hi/04.mp3` | Prophet Yunus (AS) and the Whale (Hindi) page 4: अँधेरी मछली के पेट में उन्होंने दुआ की: "ला इलाहा इल्ला अन्ता, सुब्हान… |
| `stories/yunus/hi/05.mp3` | Prophet Yunus (AS) and the Whale (Hindi) page 5: अल्लाह ने उन्हें माफ़ कर दिया। मछली ने उन्हें किनारे पर छोड़ दिया, और … |
| `stories/yunus/hi/06.mp3` | Prophet Yunus (AS) and the Whale (Hindi) page 6: जब वह घर लौटे, तो उनकी पूरी क़ौम अल्लाह पर ईमान ले आई थी! |
| `stories/yunus/hi/moral.mp3` | Prophet Yunus (AS) and the Whale (Hindi) lesson: जब हम ग़लती करें, तो अल्लाह से माफ़ी माँगें। वह हमेशा सुनता है। |
| `stories/yunus/ur/01.mp3` | Prophet Yunus (AS) and the Whale (Urdu) page 1: حضرت یونس علیہ السلام نے اپنی قوم کو اللہ کی طرف بلایا، لیکن انہوں نے … |
| `stories/yunus/ur/02.mp3` | Prophet Yunus (AS) and the Whale (Urdu) page 2: پریشان ہو کر وہ اللہ کے حکم سے پہلے ہی شہر چھوڑ کر ایک کشتی میں سوار ہ… |
| `stories/yunus/ur/03.mp3` | Prophet Yunus (AS) and the Whale (Urdu) page 3: ایک بڑا طوفان آیا اور یونس علیہ السلام سمندر میں چلے گئے۔ ایک بہت بڑی … |
| `stories/yunus/ur/04.mp3` | Prophet Yunus (AS) and the Whale (Urdu) page 4: اندھیری مچھلی کے پیٹ میں انہوں نے دعا کی: "لَا إِلَٰهَ إِلَّا أَنتَ سُ… |
| `stories/yunus/ur/05.mp3` | Prophet Yunus (AS) and the Whale (Urdu) page 5: اللہ نے انہیں معاف کر دیا۔ مچھلی نے انہیں کنارے پر چھوڑ دیا، اور اللہ … |
| `stories/yunus/ur/06.mp3` | Prophet Yunus (AS) and the Whale (Urdu) page 6: جب وہ گھر لوٹے تو ان کی پوری قوم اللہ پر ایمان لے آئی تھی! |
| `stories/yunus/ur/moral.mp3` | Prophet Yunus (AS) and the Whale (Urdu) lesson: جب ہم غلطی کریں تو اللہ سے معافی مانگیں۔ وہ ہمیشہ سنتا ہے۔ |
| `stories/ibrahim/en/01.mp3` | Prophet Ibrahim (AS) and the Sky (English) page 1: Young Ibrahim (AS) looked at the night sky and saw a shining star. "Is… |
| `stories/ibrahim/en/02.mp3` | Prophet Ibrahim (AS) and the Sky (English) page 2: Then he saw the big, bright moon. But the moon went away too. |
| `stories/ibrahim/en/03.mp3` | Prophet Ibrahim (AS) and the Sky (English) page 3: In the morning the huge sun came up. But in the evening, the sun set a… |
| `stories/ibrahim/en/04.mp3` | Prophet Ibrahim (AS) and the Sky (English) page 4: Ibrahim (AS) said: "I turn only to Allah, who made the stars, the moon… |
| `stories/ibrahim/en/05.mp3` | Prophet Ibrahim (AS) and the Sky (English) page 5: Later, some people threw him into a big fire. Allah said: "O fire, be … |
| `stories/ibrahim/en/moral.mp3` | Prophet Ibrahim (AS) and the Sky (English) lesson: Allah made everything. Trust Him always. |
| `stories/ibrahim/hing/01.mp3` | Prophet Ibrahim (AS) and the Sky (Hinglish) page 1: Nau-jawan Ibrahim (AS) ne raat ke aasmaan mein ek chamakta sitara dekh… |
| `stories/ibrahim/hing/02.mp3` | Prophet Ibrahim (AS) and the Sky (Hinglish) page 2: Phir unhone bada roshan chaand dekha. Lekin chaand bhi chala gaya. |
| `stories/ibrahim/hing/03.mp3` | Prophet Ibrahim (AS) and the Sky (Hinglish) page 3: Subah bahut bada suraj nikla. Lekin shaam ko suraj bhi doob gaya. |
| `stories/ibrahim/hing/04.mp3` | Prophet Ibrahim (AS) and the Sky (Hinglish) page 4: Ibrahim (AS) ne kaha: "Main sirf Allah ki taraf rukh karta hoon, jisne… |
| `stories/ibrahim/hing/05.mp3` | Prophet Ibrahim (AS) and the Sky (Hinglish) page 5: Baad mein kuch logon ne unhein badi aag mein daal diya. Allah ne farma… |
| `stories/ibrahim/hing/moral.mp3` | Prophet Ibrahim (AS) and the Sky (Hinglish) lesson: Allah ne sab kuch banaya. Hamesha Us par bharosa karo. |
| `stories/ibrahim/hi/01.mp3` | Prophet Ibrahim (AS) and the Sky (Hindi) page 1: नौजवान इब्राहीम (अ.स.) ने रात के आसमान में एक चमकता सितारा देखा। "क्या… |
| `stories/ibrahim/hi/02.mp3` | Prophet Ibrahim (AS) and the Sky (Hindi) page 2: फिर उन्होंने बड़ा रोशन चाँद देखा। लेकिन चाँद भी चला गया। |
| `stories/ibrahim/hi/03.mp3` | Prophet Ibrahim (AS) and the Sky (Hindi) page 3: सुबह बहुत बड़ा सूरज निकला। लेकिन शाम को सूरज भी डूब गया। |
| `stories/ibrahim/hi/04.mp3` | Prophet Ibrahim (AS) and the Sky (Hindi) page 4: इब्राहीम (अ.स.) ने कहा: "मैं सिर्फ़ अल्लाह की तरफ़ रुख़ करता हूँ, जिसन… |
| `stories/ibrahim/hi/05.mp3` | Prophet Ibrahim (AS) and the Sky (Hindi) page 5: बाद में कुछ लोगों ने उन्हें बड़ी आग में डाल दिया। अल्लाह ने फ़रमाया: "… |
| `stories/ibrahim/hi/moral.mp3` | Prophet Ibrahim (AS) and the Sky (Hindi) lesson: अल्लाह ने सब कुछ बनाया। हमेशा उस पर भरोसा करो। |
| `stories/ibrahim/ur/01.mp3` | Prophet Ibrahim (AS) and the Sky (Urdu) page 1: نوجوان ابراہیم علیہ السلام نے رات کے آسمان میں ایک چمکتا ستارہ دیکھا۔ … |
| `stories/ibrahim/ur/02.mp3` | Prophet Ibrahim (AS) and the Sky (Urdu) page 2: پھر انہوں نے بڑا روشن چاند دیکھا۔ لیکن چاند بھی چلا گیا۔ |
| `stories/ibrahim/ur/03.mp3` | Prophet Ibrahim (AS) and the Sky (Urdu) page 3: صبح بہت بڑا سورج نکلا۔ لیکن شام کو سورج بھی ڈوب گیا۔ |
| `stories/ibrahim/ur/04.mp3` | Prophet Ibrahim (AS) and the Sky (Urdu) page 4: ابراہیم علیہ السلام نے کہا: "میں صرف اللہ کی طرف رخ کرتا ہوں جس نے ستا… |
| `stories/ibrahim/ur/05.mp3` | Prophet Ibrahim (AS) and the Sky (Urdu) page 5: بعد میں کچھ لوگوں نے انہیں بڑی آگ میں ڈال دیا۔ اللہ نے فرمایا: "اے آگ،… |
| `stories/ibrahim/ur/moral.mp3` | Prophet Ibrahim (AS) and the Sky (Urdu) lesson: اللہ نے سب کچھ بنایا۔ ہمیشہ اسی پر بھروسہ کرو۔ |
| `stories/masud/en/01.mp3` | The Honest Shepherd Boy (English) page 1: A young boy named Abdullah ibn Masʿud (RA) looked after sheep for a ma… |
| `stories/masud/en/02.mp3` | The Honest Shepherd Boy (English) page 2: One hot day, the Prophet ﷺ and Abu Bakr (RA) passed by and asked: "You… |
| `stories/masud/en/03.mp3` | The Honest Shepherd Boy (English) page 3: Abdullah said: "Yes, but these sheep are not mine. They were trusted t… |
| `stories/masud/en/04.mp3` | The Honest Shepherd Boy (English) page 4: The Prophet ﷺ loved his honesty. He asked for a young sheep that had n… |
| `stories/masud/en/05.mp3` | The Honest Shepherd Boy (English) page 5: Abdullah (RA) became a Muslim and one of the greatest teachers of the … |
| `stories/masud/en/moral.mp3` | The Honest Shepherd Boy (English) lesson: Be honest with things that belong to others. |
| `stories/masud/hing/01.mp3` | The Honest Shepherd Boy (Hinglish) page 1: Abdullah ibn Masood (RA) naam ka ek ladka Makkah mein ek aadmi ki bhed… |
| `stories/masud/hing/02.mp3` | The Honest Shepherd Boy (Hinglish) page 2: Ek garam din, Nabi ﷺ aur Abu Bakr (RA) wahan se guzre aur poochha: "Ae… |
| `stories/masud/hing/03.mp3` | The Honest Shepherd Boy (Hinglish) page 3: Abdullah ne kaha: "Haan, lekin yeh bhedein meri nahin hain. Yeh mujhe … |
| `stories/masud/hing/04.mp3` | The Honest Shepherd Boy (Hinglish) page 4: Nabi ﷺ ko uski imaandaari bahut pasand aayi. Unhone ek chhoti bhed man… |
| `stories/masud/hing/05.mp3` | The Honest Shepherd Boy (Hinglish) page 5: Abdullah (RA) Musalman hue aur Quran ke sab se bade ustaadon mein se e… |
| `stories/masud/hing/moral.mp3` | The Honest Shepherd Boy (Hinglish) lesson: Doosron ki cheezon mein imaandaar raho. |
| `stories/masud/hi/01.mp3` | The Honest Shepherd Boy (Hindi) page 1: अब्दुल्लाह इब्न मसऊद (र.अ.) नाम का एक लड़का मक्का में एक आदमी की भेड़े… |
| `stories/masud/hi/02.mp3` | The Honest Shepherd Boy (Hindi) page 2: एक गरम दिन, नबी ﷺ और अबू बक्र (र.अ.) वहाँ से गुज़रे और पूछा: "ऐ लड़के,… |
| `stories/masud/hi/03.mp3` | The Honest Shepherd Boy (Hindi) page 3: अब्दुल्लाह ने कहा: "हाँ, लेकिन ये भेड़ें मेरी नहीं हैं। ये मुझे अमानत … |
| `stories/masud/hi/04.mp3` | The Honest Shepherd Boy (Hindi) page 4: नबी ﷺ को उसकी ईमानदारी बहुत पसंद आई। उन्होंने एक छोटी भेड़ मँगवाई जिसक… |
| `stories/masud/hi/05.mp3` | The Honest Shepherd Boy (Hindi) page 5: अब्दुल्लाह (र.अ.) मुसलमान हुए और क़ुरआन के सबसे बड़े उस्तादों में से ए… |
| `stories/masud/hi/moral.mp3` | The Honest Shepherd Boy (Hindi) lesson: दूसरों की चीज़ों में ईमानदार रहो। |
| `stories/masud/ur/01.mp3` | The Honest Shepherd Boy (Urdu) page 1: عبداللہ بن مسعود رضی اللہ عنہ نام کا ایک لڑکا مکہ میں ایک آدمی کی بکری… |
| `stories/masud/ur/02.mp3` | The Honest Shepherd Boy (Urdu) page 2: ایک گرم دن نبی ﷺ اور ابو بکر رضی اللہ عنہ وہاں سے گزرے اور پوچھا: "اے … |
| `stories/masud/ur/03.mp3` | The Honest Shepherd Boy (Urdu) page 3: عبداللہ نے کہا: "جی ہاں، لیکن یہ بکریاں میری نہیں ہیں۔ یہ میرے پاس اما… |
| `stories/masud/ur/04.mp3` | The Honest Shepherd Boy (Urdu) page 4: نبی ﷺ کو اس کی ایمانداری بہت پسند آئی۔ آپ ﷺ نے ایک چھوٹی بکری منگوائی … |
| `stories/masud/ur/05.mp3` | The Honest Shepherd Boy (Urdu) page 5: عبداللہ رضی اللہ عنہ مسلمان ہوئے اور قرآن کے سب سے بڑے استادوں میں سے … |
| `stories/masud/ur/moral.mp3` | The Honest Shepherd Boy (Urdu) lesson: دوسروں کی چیزوں میں ایماندار رہو۔ |
| `stories/camel/en/01.mp3` | The Crying Camel (English) page 1: One day, the Prophet ﷺ walked into a garden in Madinah. |
| `stories/camel/en/02.mp3` | The Crying Camel (English) page 2: There was a camel in the garden. When it saw the Prophet ﷺ, it began t… |
| `stories/camel/en/03.mp3` | The Crying Camel (English) page 3: The Prophet ﷺ went to it and gently stroked its head, and the camel be… |
| `stories/camel/en/04.mp3` | The Crying Camel (English) page 4: He asked who owned the camel and told the young owner: "Fear Allah abo… |
| `stories/camel/en/05.mp3` | The Crying Camel (English) page 5: Animals have feelings too. Allah made them, and He wants us to feed th… |
| `stories/camel/en/moral.mp3` | The Crying Camel (English) lesson: Be gentle and kind to every animal. |
| `stories/camel/hing/01.mp3` | The Crying Camel (Hinglish) page 1: Ek din Nabi ﷺ Madinah ke ek baagh mein tashreef le gaye. |
| `stories/camel/hing/02.mp3` | The Crying Camel (Hinglish) page 2: Baagh mein ek oont tha. Jab usne Nabi ﷺ ko dekha, to woh rone laga. |
| `stories/camel/hing/03.mp3` | The Crying Camel (Hinglish) page 3: Nabi ﷺ uske paas gaye aur pyaar se uske sar par haath phera, aur oont … |
| `stories/camel/hing/04.mp3` | The Crying Camel (Hinglish) page 4: Unhone poochha yeh oont kiska hai, aur uske jawaan maalik se kaha: "Is… |
| `stories/camel/hing/05.mp3` | The Crying Camel (Hinglish) page 5: Jaanwaron ke bhi ehsaasaat hote hain. Allah ne unhein banaya hai aur W… |
| `stories/camel/hing/moral.mp3` | The Crying Camel (Hinglish) lesson: Har jaanwar ke saath narmi aur pyaar karo. |
| `stories/camel/hi/01.mp3` | The Crying Camel (Hindi) page 1: एक दिन नबी ﷺ मदीना के एक बाग़ में तशरीफ़ ले गए। |
| `stories/camel/hi/02.mp3` | The Crying Camel (Hindi) page 2: बाग़ में एक ऊँट था। जब उसने नबी ﷺ को देखा, तो वह रोने लगा। |
| `stories/camel/hi/03.mp3` | The Crying Camel (Hindi) page 3: नबी ﷺ उसके पास गए और प्यार से उसके सर पर हाथ फेरा, और ऊँट चुप हो गया। |
| `stories/camel/hi/04.mp3` | The Crying Camel (Hindi) page 4: उन्होंने पूछा यह ऊँट किसका है, और उसके जवान मालिक से कहा: "इस जानवर के… |
| `stories/camel/hi/05.mp3` | The Crying Camel (Hindi) page 5: जानवरों के भी एहसासात होते हैं। अल्लाह ने उन्हें बनाया है और वह चाहता … |
| `stories/camel/hi/moral.mp3` | The Crying Camel (Hindi) lesson: हर जानवर के साथ नरमी और प्यार करो। |
| `stories/camel/ur/01.mp3` | The Crying Camel (Urdu) page 1: ایک دن نبی ﷺ مدینہ کے ایک باغ میں تشریف لے گئے۔ |
| `stories/camel/ur/02.mp3` | The Crying Camel (Urdu) page 2: باغ میں ایک اونٹ تھا۔ جب اس نے نبی ﷺ کو دیکھا تو وہ رونے لگا۔ |
| `stories/camel/ur/03.mp3` | The Crying Camel (Urdu) page 3: نبی ﷺ اس کے پاس گئے اور پیار سے اس کے سر پر ہاتھ پھیرا، اور اونٹ پرسکو… |
| `stories/camel/ur/04.mp3` | The Crying Camel (Urdu) page 4: آپ ﷺ نے پوچھا یہ اونٹ کس کا ہے، اور اس کے نوجوان مالک سے فرمایا: "اس ج… |
| `stories/camel/ur/05.mp3` | The Crying Camel (Urdu) page 5: جانوروں کے بھی احساسات ہوتے ہیں۔ اللہ نے انہیں بنایا ہے اور وہ چاہتا ہ… |
| `stories/camel/ur/moral.mp3` | The Crying Camel (Urdu) lesson: ہر جانور کے ساتھ نرمی اور پیار کرو۔ |
| `stories/sunnah-sleep/en/01.mp3` | Sleeping the Sunnah Way (English) page 1: When the night came, the Prophet ﷺ got ready for bed. |
| `stories/sunnah-sleep/en/02.mp3` | Sleeping the Sunnah Way (English) page 2: He made wudu, so he went to sleep clean and fresh. |
| `stories/sunnah-sleep/en/03.mp3` | Sleeping the Sunnah Way (English) page 3: He dusted his bed, lay down on his right side, and put his right hand … |
| `stories/sunnah-sleep/en/04.mp3` | Sleeping the Sunnah Way (English) page 4: He recited the three Quls, blew softly into his hands, and wiped them … |
| `stories/sunnah-sleep/en/05.mp3` | Sleeping the Sunnah Way (English) page 5: Then he said: "Allāhumma bismika amūtu wa aḥyā." Now you can do it too… |
| `stories/sunnah-sleep/en/moral.mp3` | Sleeping the Sunnah Way (English) lesson: Sleep the Sunnah way: with wudu, Quran and a dua. |
| `stories/sunnah-sleep/hing/01.mp3` | Sleeping the Sunnah Way (Hinglish) page 1: Jab raat aati, to Nabi ﷺ sone ki tayyari karte. |
| `stories/sunnah-sleep/hing/02.mp3` | Sleeping the Sunnah Way (Hinglish) page 2: Woh wuzu karte, taake paak saaf ho kar soyein. |
| `stories/sunnah-sleep/hing/03.mp3` | Sleeping the Sunnah Way (Hinglish) page 3: Woh apna bistar jhaadte, daayein karwat lete, aur daayaan haath gaal k… |
| `stories/sunnah-sleep/hing/04.mp3` | Sleeping the Sunnah Way (Hinglish) page 4: Woh teeno Qul padhte, haathon mein halka sa phoonkte, aur unhein apne … |
| `stories/sunnah-sleep/hing/05.mp3` | Sleeping the Sunnah Way (Hinglish) page 5: Phir farmaate: "Allahumma bismika amootu wa ahya." Ab tum bhi aisa kar… |
| `stories/sunnah-sleep/hing/moral.mp3` | Sleeping the Sunnah Way (Hinglish) lesson: Sunnat tareeqe se so: wuzu, Quran aur dua ke saath. |
| `stories/sunnah-sleep/hi/01.mp3` | Sleeping the Sunnah Way (Hindi) page 1: जब रात आती, तो नबी ﷺ सोने की तैयारी करते। |
| `stories/sunnah-sleep/hi/02.mp3` | Sleeping the Sunnah Way (Hindi) page 2: वह वुज़ू करते, ताकि पाक-साफ़ होकर सोएँ। |
| `stories/sunnah-sleep/hi/03.mp3` | Sleeping the Sunnah Way (Hindi) page 3: वह अपना बिस्तर झाड़ते, दाईं करवट लेटते, और दायाँ हाथ गाल के नीचे रखते। |
| `stories/sunnah-sleep/hi/04.mp3` | Sleeping the Sunnah Way (Hindi) page 4: वह तीनों क़ुल पढ़ते, हाथों में हल्का सा फूँकते, और उन्हें अपने जिस्म प… |
| `stories/sunnah-sleep/hi/05.mp3` | Sleeping the Sunnah Way (Hindi) page 5: फिर फ़रमाते: "अल्लाहुम्मा बिस्मिका अमूतु व अहया।" अब तुम भी ऐसा करो। श… |
| `stories/sunnah-sleep/hi/moral.mp3` | Sleeping the Sunnah Way (Hindi) lesson: सुन्नत तरीक़े से सो: वुज़ू, क़ुरआन और दुआ के साथ। |
| `stories/sunnah-sleep/ur/01.mp3` | Sleeping the Sunnah Way (Urdu) page 1: جب رات آتی تو نبی ﷺ سونے کی تیاری کرتے۔ |
| `stories/sunnah-sleep/ur/02.mp3` | Sleeping the Sunnah Way (Urdu) page 2: آپ ﷺ وضو کرتے تاکہ پاک صاف ہو کر سوئیں۔ |
| `stories/sunnah-sleep/ur/03.mp3` | Sleeping the Sunnah Way (Urdu) page 3: آپ ﷺ اپنا بستر جھاڑتے، دائیں کروٹ لیٹتے اور دایاں ہاتھ گال کے نیچے رکھ… |
| `stories/sunnah-sleep/ur/04.mp3` | Sleeping the Sunnah Way (Urdu) page 4: آپ ﷺ تینوں قل پڑھتے، ہاتھوں میں ہلکا سا پھونکتے اور انہیں اپنے جسم پر … |
| `stories/sunnah-sleep/ur/05.mp3` | Sleeping the Sunnah Way (Urdu) page 5: پھر فرماتے: "اَللّٰهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا"۔ اب تم بھی ایسا … |
| `stories/sunnah-sleep/ur/moral.mp3` | Sleeping the Sunnah Way (Urdu) lesson: سنت طریقے سے سوؤ: وضو، قرآن اور دعا کے ساتھ۔ |

## Not pre-recorded

Meanings, Wudu/Salah step instructions, adab cards, quiz questions and special-day cards are
spoken by the voice fallback in the child's chosen language.
