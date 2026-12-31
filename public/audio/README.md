# Audio for Noor Kids

Every clip the app can play, with its exact file name. `scripts/generate_audio.py` generates them
(ElevenLabs for English/Hindi narration, edge-tts for Arabic and the rest) and they are bundled into the APK.
Replace any file with a human recording of the **same name** at any time; the generator never
overwrites a file it did not create.

> Generated file. Run the **Generate audio** workflow (Actions tab) or `npm run audio:generate` locally,
> `npm run audio:list` to refresh this README, and `npm run audio:check` to see what is missing.

| Content | Voice used by the generator |
| --- | --- |
| Arabic: letters, examples, duas, surahs, phrases | edge-tts `ar-SA-ZariyahNeural` (never ElevenLabs) |
| English/Hindi `buddy/`, `stories/`, `duas/meaning/` | ElevenLabs `eleven_multilingual_v2` (`ELEVENLABS_VOICE_ID`), stability 0.45, similarity 0.75 |
| Same clips without ElevenLabs credits | edge-tts `en-IN-NeerjaNeural`, `hi-IN-SwaraNeural` |
| Urdu | edge-tts `ur-PK-UzmaNeural` (ElevenLabs optional: Urdu is not an official multilingual v2 language) |

Which provider made each file is recorded in `.generated.json`.

Surah audio is real recitation (see Surahs below), not TTS.

**Recording tips for replacements:** mono MP3 (`.m4a/.ogg/.wav` also work), trimmed silence, even volume
(about −16 LUFS), natural pace (Slow mode plays at 0.8x with pitch preserved).

## Buddy (Noor the moon)

One file per language: `buddy/en/`, `buddy/hi/` (also used for Hinglish), `buddy/ur/`. An optional `buddy/<name>.mp3` is used for any language without its own file. The greeting with the child’s name plays `salam`.

| File | Content |
| --- | --- |
| `buddy/en/salam.mp3` | Noor (English) |
| `buddy/hi/salam.mp3` | Noor (Hindi) |
| `buddy/ur/salam.mp3` | Noor (Urdu) |
| `buddy/en/shabash.mp3` | Noor (English) |
| `buddy/hi/shabash.mp3` | Noor (Hindi) |
| `buddy/ur/shabash.mp3` | Noor (Urdu) |
| `buddy/en/subhanallah.mp3` | Noor (English) |
| `buddy/hi/subhanallah.mp3` | Noor (Hindi) |
| `buddy/ur/subhanallah.mp3` | Noor (Urdu) |
| `buddy/en/alhamdulillah.mp3` | Noor (English) |
| `buddy/hi/alhamdulillah.mp3` | Noor (Hindi) |
| `buddy/ur/alhamdulillah.mp3` | Noor (Urdu) |
| `buddy/en/try-again.mp3` | Noor (English) |
| `buddy/hi/try-again.mp3` | Noor (Hindi) |
| `buddy/ur/try-again.mp3` | Noor (Urdu) |
| `buddy/en/lets-learn.mp3` | Noor (English) |
| `buddy/hi/lets-learn.mp3` | Noor (Hindi) |
| `buddy/ur/lets-learn.mp3` | Noor (Urdu) |
| `buddy/en/bedtime.mp3` | Noor (English) |
| `buddy/hi/bedtime.mp3` | Noor (Hindi) |
| `buddy/ur/bedtime.mp3` | Noor (Urdu) |
| `buddy/en/good-night.mp3` | Noor (English) |
| `buddy/hi/good-night.mp3` | Noor (Hindi) |
| `buddy/ur/good-night.mp3` | Noor (Urdu) |

## Letters (Huroof-e-Tahajji)

Letter names, plus the example word for each letter in `letters/examples/`. The Slow button plays them at 0.8x.

| File | Content |
| --- | --- |
| `letters/alif.mp3` | ا  Alif |
| `letters/ba.mp3` | ب  Baa |
| `letters/ta.mp3` | ت  Taa |
| `letters/tha.mp3` | ث  Thaa |
| `letters/jim.mp3` | ج  Jeem |
| `letters/haa.mp3` | ح  Haa |
| `letters/kha.mp3` | خ  Khaa |
| `letters/dal.mp3` | د  Daal |
| `letters/dhal.mp3` | ذ  Dhaal |
| `letters/ra.mp3` | ر  Raa |
| `letters/zay.mp3` | ز  Zaay |
| `letters/sin.mp3` | س  Seen |
| `letters/shin.mp3` | ش  Sheen |
| `letters/sad.mp3` | ص  Saad |
| `letters/dad.mp3` | ض  Daad |
| `letters/taa.mp3` | ط  Taa (heavy) |
| `letters/zaa.mp3` | ظ  Zaa (heavy) |
| `letters/ain.mp3` | ع  'Ain |
| `letters/ghain.mp3` | غ  Ghain |
| `letters/fa.mp3` | ف  Faa |
| `letters/qaf.mp3` | ق  Qaaf |
| `letters/kaf.mp3` | ك  Kaaf |
| `letters/lam.mp3` | ل  Laam |
| `letters/mim.mp3` | م  Meem |
| `letters/nun.mp3` | ن  Noon |
| `letters/waw.mp3` | و  Waaw |
| `letters/ha.mp3` | ه  Haa (soft) |
| `letters/ya.mp3` | ي  Yaa |
| `letters/examples/alif.mp3` | Alif example: asad (Lion) |
| `letters/examples/ba.mp3` | Baa example: battah (Duck) |
| `letters/examples/ta.mp3` | Taa example: tuffaah (Apple) |
| `letters/examples/tha.mp3` | Thaa example: tha'lab (Fox) |
| `letters/examples/jim.mp3` | Jeem example: jamal (Camel) |
| `letters/examples/haa.mp3` | Haa example: hisaan (Horse) |
| `letters/examples/kha.mp3` | Khaa example: kharoof (Sheep) |
| `letters/examples/dal.mp3` | Daal example: dubb (Bear) |
| `letters/examples/dhal.mp3` | Dhaal example: dhurah (Corn) |
| `letters/examples/ra.mp3` | Raa example: ra'd (Thunder) |
| `letters/examples/zay.mp3` | Zaay example: zaraafah (Giraffe) |
| `letters/examples/sin.mp3` | Seen example: samakah (Fish) |
| `letters/examples/shin.mp3` | Sheen example: shams (Sun) |
| `letters/examples/sad.mp3` | Saad example: saqr (Falcon) |
| `letters/examples/dad.mp3` | Daad example: difda' (Frog) |
| `letters/examples/taa.mp3` | Taa (heavy) example: taa'irah (Aeroplane) |
| `letters/examples/zaa.mp3` | Zaa (heavy) example: zarf (Envelope) |
| `letters/examples/ain.mp3` | 'Ain example: 'inab (Grapes) |
| `letters/examples/ghain.mp3` | Ghain example: ghaymah (Cloud) |
| `letters/examples/fa.mp3` | Faa example: feel (Elephant) |
| `letters/examples/qaf.mp3` | Qaaf example: qamar (Moon) |
| `letters/examples/kaf.mp3` | Kaaf example: kitaab (Book) |
| `letters/examples/lam.mp3` | Laam example: laymoon (Lemon) |
| `letters/examples/mim.mp3` | Meem example: mawz (Banana) |
| `letters/examples/nun.mp3` | Noon example: nahlah (Bee) |
| `letters/examples/waw.mp3` | Waaw example: wardah (Rose) |
| `letters/examples/ha.mp3` | Haa (soft) example: hadiyyah (Gift) |
| `letters/examples/ya.mp3` | Yaa example: yad (Hand) |

## Duas

The Arabic dua in `duas/`, and its meaning per language in `duas/meaning/<lang>/`.

| File | Content |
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
| `duas/meaning/en/waking-up.mp3` | Waking Up: meaning (English) |
| `duas/meaning/hi/waking-up.mp3` | Waking Up: meaning (Hindi) |
| `duas/meaning/ur/waking-up.mp3` | Waking Up: meaning (Urdu) |
| `duas/meaning/en/sleeping.mp3` | Before Sleeping: meaning (English) |
| `duas/meaning/hi/sleeping.mp3` | Before Sleeping: meaning (Hindi) |
| `duas/meaning/ur/sleeping.mp3` | Before Sleeping: meaning (Urdu) |
| `duas/meaning/en/before-eating.mp3` | Before Eating: meaning (English) |
| `duas/meaning/hi/before-eating.mp3` | Before Eating: meaning (Hindi) |
| `duas/meaning/ur/before-eating.mp3` | Before Eating: meaning (Urdu) |
| `duas/meaning/en/after-eating.mp3` | After Eating: meaning (English) |
| `duas/meaning/hi/after-eating.mp3` | After Eating: meaning (Hindi) |
| `duas/meaning/ur/after-eating.mp3` | After Eating: meaning (Urdu) |
| `duas/meaning/en/entering-washroom.mp3` | Entering the Washroom: meaning (English) |
| `duas/meaning/hi/entering-washroom.mp3` | Entering the Washroom: meaning (Hindi) |
| `duas/meaning/ur/entering-washroom.mp3` | Entering the Washroom: meaning (Urdu) |
| `duas/meaning/en/leaving-washroom.mp3` | Leaving the Washroom: meaning (English) |
| `duas/meaning/hi/leaving-washroom.mp3` | Leaving the Washroom: meaning (Hindi) |
| `duas/meaning/ur/leaving-washroom.mp3` | Leaving the Washroom: meaning (Urdu) |
| `duas/meaning/en/travelling.mp3` | Travelling: meaning (English) |
| `duas/meaning/hi/travelling.mp3` | Travelling: meaning (Hindi) |
| `duas/meaning/ur/travelling.mp3` | Travelling: meaning (Urdu) |
| `duas/meaning/en/leaving-home.mp3` | Leaving Home: meaning (English) |
| `duas/meaning/hi/leaving-home.mp3` | Leaving Home: meaning (Hindi) |
| `duas/meaning/ur/leaving-home.mp3` | Leaving Home: meaning (Urdu) |
| `duas/meaning/en/entering-masjid.mp3` | Entering the Masjid: meaning (English) |
| `duas/meaning/hi/entering-masjid.mp3` | Entering the Masjid: meaning (Hindi) |
| `duas/meaning/ur/entering-masjid.mp3` | Entering the Masjid: meaning (Urdu) |
| `duas/meaning/en/more-knowledge.mp3` | For More Knowledge: meaning (English) |
| `duas/meaning/hi/more-knowledge.mp3` | For More Knowledge: meaning (Hindi) |
| `duas/meaning/ur/more-knowledge.mp3` | For More Knowledge: meaning (Urdu) |
| `duas/meaning/en/for-parents.mp3` | For Parents: meaning (English) |
| `duas/meaning/hi/for-parents.mp3` | For Parents: meaning (Hindi) |
| `duas/meaning/ur/for-parents.mp3` | For Parents: meaning (Urdu) |
| `duas/meaning/en/after-sneezing.mp3` | After Sneezing: meaning (English) |
| `duas/meaning/hi/after-sneezing.mp3` | After Sneezing: meaning (Hindi) |
| `duas/meaning/ur/after-sneezing.mp3` | After Sneezing: meaning (Urdu) |

## Surahs

Real Qari recitations from EveryAyah, fetched by `scripts/fetch_qari.py` (default: Husary Muallim) and marked `qari` in `.generated.json` so the TTS generators never touch them. One file per ayah; Ayat-ul-Kursi’s recitation is `surahs/kursi.mp3` (one ayah, played for "Play all" and Bedtime), while `surahs/kursi/NN` are the generated phrase clips. A hand-placed `surahs/<surah>.mp3` always wins for "Play all".

| File | Content |
| --- | --- |
| `surahs/fatiha/01.mp3` | Al-Fatiha 1: Bismillāhir-Raḥmānir-Raḥīm |
| `surahs/fatiha/02.mp3` | Al-Fatiha 2: Al-ḥamdu lillāhi Rabbil-ʿālamīn |
| `surahs/fatiha/03.mp3` | Al-Fatiha 3: Ar-Raḥmānir-Raḥīm |
| `surahs/fatiha/04.mp3` | Al-Fatiha 4: Māliki yawmid-dīn |
| `surahs/fatiha/05.mp3` | Al-Fatiha 5: Iyyāka naʿbudu wa iyyāka nastaʿīn |
| `surahs/fatiha/06.mp3` | Al-Fatiha 6: Ihdinaṣ-ṣirāṭal-mustaqīm |
| `surahs/fatiha/07.mp3` | Al-Fatiha 7: Ṣirāṭal-ladhīna anʿamta ʿalayhim, ghayril-maghḍūbi ʿalayhim wa laḍ-ḍāllīn |
| `surahs/ikhlas/01.mp3` | Al-Ikhlas 1: Qul huwallāhu aḥad |
| `surahs/ikhlas/02.mp3` | Al-Ikhlas 2: Allāhuṣ-ṣamad |
| `surahs/ikhlas/03.mp3` | Al-Ikhlas 3: Lam yalid wa lam yūlad |
| `surahs/ikhlas/04.mp3` | Al-Ikhlas 4: Wa lam yakul-lahū kufuwan aḥad |
| `surahs/falaq/01.mp3` | Al-Falaq 1: Qul aʿūdhu bi Rabbil-falaq |
| `surahs/falaq/02.mp3` | Al-Falaq 2: Min sharri mā khalaq |
| `surahs/falaq/03.mp3` | Al-Falaq 3: Wa min sharri ghāsiqin idhā waqab |
| `surahs/falaq/04.mp3` | Al-Falaq 4: Wa min sharrin-naffāthāti fil-ʿuqad |
| `surahs/falaq/05.mp3` | Al-Falaq 5: Wa min sharri ḥāsidin idhā ḥasad |
| `surahs/nas/01.mp3` | An-Nas 1: Qul aʿūdhu bi Rabbin-nās |
| `surahs/nas/02.mp3` | An-Nas 2: Malikin-nās |
| `surahs/nas/03.mp3` | An-Nas 3: Ilāhin-nās |
| `surahs/nas/04.mp3` | An-Nas 4: Min sharril-waswāsil-khannās |
| `surahs/nas/05.mp3` | An-Nas 5: Alladhī yuwaswisu fī ṣudūrin-nās |
| `surahs/nas/06.mp3` | An-Nas 6: Minal-jinnati wan-nās |
| `surahs/kawthar/01.mp3` | Al-Kawthar 1: Innā aʿṭaynākal-kawthar |
| `surahs/kawthar/02.mp3` | Al-Kawthar 2: Faṣalli li Rabbika wanḥar |
| `surahs/kawthar/03.mp3` | Al-Kawthar 3: Inna shāniʾaka huwal-abtar |
| `surahs/asr/01.mp3` | Al-Asr 1: Wal-ʿaṣr |
| `surahs/asr/02.mp3` | Al-Asr 2: Innal-insāna lafī khusr |
| `surahs/asr/03.mp3` | Al-Asr 3: Illal-ladhīna āmanū wa ʿamiluṣ-ṣāliḥāti wa tawāṣaw bil-ḥaqqi wa tawāṣaw biṣ-ṣabr |
| `surahs/kafirun/01.mp3` | Al-Kafirun 1: Qul yā ayyuhal-kāfirūn |
| `surahs/kafirun/02.mp3` | Al-Kafirun 2: Lā aʿbudu mā taʿbudūn |
| `surahs/kafirun/03.mp3` | Al-Kafirun 3: Wa lā antum ʿābidūna mā aʿbud |
| `surahs/kafirun/04.mp3` | Al-Kafirun 4: Wa lā ana ʿābidum-mā ʿabadtum |
| `surahs/kafirun/05.mp3` | Al-Kafirun 5: Wa lā antum ʿābidūna mā aʿbud |
| `surahs/kafirun/06.mp3` | Al-Kafirun 6: Lakum dīnukum wa liya dīn |
| `surahs/nasr/01.mp3` | An-Nasr 1: Idhā jāʾa naṣrullāhi wal-fatḥ |
| `surahs/nasr/02.mp3` | An-Nasr 2: Wa raʾaytan-nāsa yadkhulūna fī dīnillāhi afwājā |
| `surahs/nasr/03.mp3` | An-Nasr 3: Fasabbiḥ biḥamdi Rabbika wastaghfirh, innahū kāna tawwābā |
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

Narration of each page per language; `moral.mp3` is the closing lesson page. Hinglish uses the Hindi narration.

| File | Content |
| --- | --- |
| `stories/amin/en/01.mp3` | The Trustworthy Boy ﷺ (English) page 1 |
| `stories/amin/en/02.mp3` | The Trustworthy Boy ﷺ (English) page 2 |
| `stories/amin/en/03.mp3` | The Trustworthy Boy ﷺ (English) page 3 |
| `stories/amin/en/04.mp3` | The Trustworthy Boy ﷺ (English) page 4 |
| `stories/amin/en/05.mp3` | The Trustworthy Boy ﷺ (English) page 5 |
| `stories/amin/en/moral.mp3` | The Trustworthy Boy ﷺ (English) lesson |
| `stories/amin/hi/01.mp3` | The Trustworthy Boy ﷺ (Hindi) page 1 |
| `stories/amin/hi/02.mp3` | The Trustworthy Boy ﷺ (Hindi) page 2 |
| `stories/amin/hi/03.mp3` | The Trustworthy Boy ﷺ (Hindi) page 3 |
| `stories/amin/hi/04.mp3` | The Trustworthy Boy ﷺ (Hindi) page 4 |
| `stories/amin/hi/05.mp3` | The Trustworthy Boy ﷺ (Hindi) page 5 |
| `stories/amin/hi/moral.mp3` | The Trustworthy Boy ﷺ (Hindi) lesson |
| `stories/amin/ur/01.mp3` | The Trustworthy Boy ﷺ (Urdu) page 1 |
| `stories/amin/ur/02.mp3` | The Trustworthy Boy ﷺ (Urdu) page 2 |
| `stories/amin/ur/03.mp3` | The Trustworthy Boy ﷺ (Urdu) page 3 |
| `stories/amin/ur/04.mp3` | The Trustworthy Boy ﷺ (Urdu) page 4 |
| `stories/amin/ur/05.mp3` | The Trustworthy Boy ﷺ (Urdu) page 5 |
| `stories/amin/ur/moral.mp3` | The Trustworthy Boy ﷺ (Urdu) lesson |
| `stories/nuh/en/01.mp3` | Prophet Nuh (AS) and the Ark (English) page 1 |
| `stories/nuh/en/02.mp3` | Prophet Nuh (AS) and the Ark (English) page 2 |
| `stories/nuh/en/03.mp3` | Prophet Nuh (AS) and the Ark (English) page 3 |
| `stories/nuh/en/04.mp3` | Prophet Nuh (AS) and the Ark (English) page 4 |
| `stories/nuh/en/05.mp3` | Prophet Nuh (AS) and the Ark (English) page 5 |
| `stories/nuh/en/moral.mp3` | Prophet Nuh (AS) and the Ark (English) lesson |
| `stories/nuh/hi/01.mp3` | Prophet Nuh (AS) and the Ark (Hindi) page 1 |
| `stories/nuh/hi/02.mp3` | Prophet Nuh (AS) and the Ark (Hindi) page 2 |
| `stories/nuh/hi/03.mp3` | Prophet Nuh (AS) and the Ark (Hindi) page 3 |
| `stories/nuh/hi/04.mp3` | Prophet Nuh (AS) and the Ark (Hindi) page 4 |
| `stories/nuh/hi/05.mp3` | Prophet Nuh (AS) and the Ark (Hindi) page 5 |
| `stories/nuh/hi/moral.mp3` | Prophet Nuh (AS) and the Ark (Hindi) lesson |
| `stories/nuh/ur/01.mp3` | Prophet Nuh (AS) and the Ark (Urdu) page 1 |
| `stories/nuh/ur/02.mp3` | Prophet Nuh (AS) and the Ark (Urdu) page 2 |
| `stories/nuh/ur/03.mp3` | Prophet Nuh (AS) and the Ark (Urdu) page 3 |
| `stories/nuh/ur/04.mp3` | Prophet Nuh (AS) and the Ark (Urdu) page 4 |
| `stories/nuh/ur/05.mp3` | Prophet Nuh (AS) and the Ark (Urdu) page 5 |
| `stories/nuh/ur/moral.mp3` | Prophet Nuh (AS) and the Ark (Urdu) lesson |
| `stories/yunus/en/01.mp3` | Prophet Yunus (AS) and the Whale (English) page 1 |
| `stories/yunus/en/02.mp3` | Prophet Yunus (AS) and the Whale (English) page 2 |
| `stories/yunus/en/03.mp3` | Prophet Yunus (AS) and the Whale (English) page 3 |
| `stories/yunus/en/04.mp3` | Prophet Yunus (AS) and the Whale (English) page 4 |
| `stories/yunus/en/05.mp3` | Prophet Yunus (AS) and the Whale (English) page 5 |
| `stories/yunus/en/06.mp3` | Prophet Yunus (AS) and the Whale (English) page 6 |
| `stories/yunus/en/moral.mp3` | Prophet Yunus (AS) and the Whale (English) lesson |
| `stories/yunus/hi/01.mp3` | Prophet Yunus (AS) and the Whale (Hindi) page 1 |
| `stories/yunus/hi/02.mp3` | Prophet Yunus (AS) and the Whale (Hindi) page 2 |
| `stories/yunus/hi/03.mp3` | Prophet Yunus (AS) and the Whale (Hindi) page 3 |
| `stories/yunus/hi/04.mp3` | Prophet Yunus (AS) and the Whale (Hindi) page 4 |
| `stories/yunus/hi/05.mp3` | Prophet Yunus (AS) and the Whale (Hindi) page 5 |
| `stories/yunus/hi/06.mp3` | Prophet Yunus (AS) and the Whale (Hindi) page 6 |
| `stories/yunus/hi/moral.mp3` | Prophet Yunus (AS) and the Whale (Hindi) lesson |
| `stories/yunus/ur/01.mp3` | Prophet Yunus (AS) and the Whale (Urdu) page 1 |
| `stories/yunus/ur/02.mp3` | Prophet Yunus (AS) and the Whale (Urdu) page 2 |
| `stories/yunus/ur/03.mp3` | Prophet Yunus (AS) and the Whale (Urdu) page 3 |
| `stories/yunus/ur/04.mp3` | Prophet Yunus (AS) and the Whale (Urdu) page 4 |
| `stories/yunus/ur/05.mp3` | Prophet Yunus (AS) and the Whale (Urdu) page 5 |
| `stories/yunus/ur/06.mp3` | Prophet Yunus (AS) and the Whale (Urdu) page 6 |
| `stories/yunus/ur/moral.mp3` | Prophet Yunus (AS) and the Whale (Urdu) lesson |
| `stories/ibrahim/en/01.mp3` | Prophet Ibrahim (AS) and the Sky (English) page 1 |
| `stories/ibrahim/en/02.mp3` | Prophet Ibrahim (AS) and the Sky (English) page 2 |
| `stories/ibrahim/en/03.mp3` | Prophet Ibrahim (AS) and the Sky (English) page 3 |
| `stories/ibrahim/en/04.mp3` | Prophet Ibrahim (AS) and the Sky (English) page 4 |
| `stories/ibrahim/en/05.mp3` | Prophet Ibrahim (AS) and the Sky (English) page 5 |
| `stories/ibrahim/en/moral.mp3` | Prophet Ibrahim (AS) and the Sky (English) lesson |
| `stories/ibrahim/hi/01.mp3` | Prophet Ibrahim (AS) and the Sky (Hindi) page 1 |
| `stories/ibrahim/hi/02.mp3` | Prophet Ibrahim (AS) and the Sky (Hindi) page 2 |
| `stories/ibrahim/hi/03.mp3` | Prophet Ibrahim (AS) and the Sky (Hindi) page 3 |
| `stories/ibrahim/hi/04.mp3` | Prophet Ibrahim (AS) and the Sky (Hindi) page 4 |
| `stories/ibrahim/hi/05.mp3` | Prophet Ibrahim (AS) and the Sky (Hindi) page 5 |
| `stories/ibrahim/hi/moral.mp3` | Prophet Ibrahim (AS) and the Sky (Hindi) lesson |
| `stories/ibrahim/ur/01.mp3` | Prophet Ibrahim (AS) and the Sky (Urdu) page 1 |
| `stories/ibrahim/ur/02.mp3` | Prophet Ibrahim (AS) and the Sky (Urdu) page 2 |
| `stories/ibrahim/ur/03.mp3` | Prophet Ibrahim (AS) and the Sky (Urdu) page 3 |
| `stories/ibrahim/ur/04.mp3` | Prophet Ibrahim (AS) and the Sky (Urdu) page 4 |
| `stories/ibrahim/ur/05.mp3` | Prophet Ibrahim (AS) and the Sky (Urdu) page 5 |
| `stories/ibrahim/ur/moral.mp3` | Prophet Ibrahim (AS) and the Sky (Urdu) lesson |
| `stories/masud/en/01.mp3` | The Honest Shepherd Boy (English) page 1 |
| `stories/masud/en/02.mp3` | The Honest Shepherd Boy (English) page 2 |
| `stories/masud/en/03.mp3` | The Honest Shepherd Boy (English) page 3 |
| `stories/masud/en/04.mp3` | The Honest Shepherd Boy (English) page 4 |
| `stories/masud/en/05.mp3` | The Honest Shepherd Boy (English) page 5 |
| `stories/masud/en/moral.mp3` | The Honest Shepherd Boy (English) lesson |
| `stories/masud/hi/01.mp3` | The Honest Shepherd Boy (Hindi) page 1 |
| `stories/masud/hi/02.mp3` | The Honest Shepherd Boy (Hindi) page 2 |
| `stories/masud/hi/03.mp3` | The Honest Shepherd Boy (Hindi) page 3 |
| `stories/masud/hi/04.mp3` | The Honest Shepherd Boy (Hindi) page 4 |
| `stories/masud/hi/05.mp3` | The Honest Shepherd Boy (Hindi) page 5 |
| `stories/masud/hi/moral.mp3` | The Honest Shepherd Boy (Hindi) lesson |
| `stories/masud/ur/01.mp3` | The Honest Shepherd Boy (Urdu) page 1 |
| `stories/masud/ur/02.mp3` | The Honest Shepherd Boy (Urdu) page 2 |
| `stories/masud/ur/03.mp3` | The Honest Shepherd Boy (Urdu) page 3 |
| `stories/masud/ur/04.mp3` | The Honest Shepherd Boy (Urdu) page 4 |
| `stories/masud/ur/05.mp3` | The Honest Shepherd Boy (Urdu) page 5 |
| `stories/masud/ur/moral.mp3` | The Honest Shepherd Boy (Urdu) lesson |
| `stories/camel/en/01.mp3` | The Crying Camel (English) page 1 |
| `stories/camel/en/02.mp3` | The Crying Camel (English) page 2 |
| `stories/camel/en/03.mp3` | The Crying Camel (English) page 3 |
| `stories/camel/en/04.mp3` | The Crying Camel (English) page 4 |
| `stories/camel/en/05.mp3` | The Crying Camel (English) page 5 |
| `stories/camel/en/moral.mp3` | The Crying Camel (English) lesson |
| `stories/camel/hi/01.mp3` | The Crying Camel (Hindi) page 1 |
| `stories/camel/hi/02.mp3` | The Crying Camel (Hindi) page 2 |
| `stories/camel/hi/03.mp3` | The Crying Camel (Hindi) page 3 |
| `stories/camel/hi/04.mp3` | The Crying Camel (Hindi) page 4 |
| `stories/camel/hi/05.mp3` | The Crying Camel (Hindi) page 5 |
| `stories/camel/hi/moral.mp3` | The Crying Camel (Hindi) lesson |
| `stories/camel/ur/01.mp3` | The Crying Camel (Urdu) page 1 |
| `stories/camel/ur/02.mp3` | The Crying Camel (Urdu) page 2 |
| `stories/camel/ur/03.mp3` | The Crying Camel (Urdu) page 3 |
| `stories/camel/ur/04.mp3` | The Crying Camel (Urdu) page 4 |
| `stories/camel/ur/05.mp3` | The Crying Camel (Urdu) page 5 |
| `stories/camel/ur/moral.mp3` | The Crying Camel (Urdu) lesson |
| `stories/sunnah-sleep/en/01.mp3` | Sleeping the Sunnah Way (English) page 1 |
| `stories/sunnah-sleep/en/02.mp3` | Sleeping the Sunnah Way (English) page 2 |
| `stories/sunnah-sleep/en/03.mp3` | Sleeping the Sunnah Way (English) page 3 |
| `stories/sunnah-sleep/en/04.mp3` | Sleeping the Sunnah Way (English) page 4 |
| `stories/sunnah-sleep/en/05.mp3` | Sleeping the Sunnah Way (English) page 5 |
| `stories/sunnah-sleep/en/moral.mp3` | Sleeping the Sunnah Way (English) lesson |
| `stories/sunnah-sleep/hi/01.mp3` | Sleeping the Sunnah Way (Hindi) page 1 |
| `stories/sunnah-sleep/hi/02.mp3` | Sleeping the Sunnah Way (Hindi) page 2 |
| `stories/sunnah-sleep/hi/03.mp3` | Sleeping the Sunnah Way (Hindi) page 3 |
| `stories/sunnah-sleep/hi/04.mp3` | Sleeping the Sunnah Way (Hindi) page 4 |
| `stories/sunnah-sleep/hi/05.mp3` | Sleeping the Sunnah Way (Hindi) page 5 |
| `stories/sunnah-sleep/hi/moral.mp3` | Sleeping the Sunnah Way (Hindi) lesson |
| `stories/sunnah-sleep/ur/01.mp3` | Sleeping the Sunnah Way (Urdu) page 1 |
| `stories/sunnah-sleep/ur/02.mp3` | Sleeping the Sunnah Way (Urdu) page 2 |
| `stories/sunnah-sleep/ur/03.mp3` | Sleeping the Sunnah Way (Urdu) page 3 |
| `stories/sunnah-sleep/ur/04.mp3` | Sleeping the Sunnah Way (Urdu) page 4 |
| `stories/sunnah-sleep/ur/05.mp3` | Sleeping the Sunnah Way (Urdu) page 5 |
| `stories/sunnah-sleep/ur/moral.mp3` | Sleeping the Sunnah Way (Urdu) lesson |

## Ayah meanings

The simple meaning of each ayah (and each Ayat-ul-Kursi phrase), per language, in `surahs/meaning/<lang>/<surah>/NN`. Played by the speaker button under each ayah.

| File | Content |
| --- | --- |
| `surahs/meaning/en/fatiha/01.mp3` | Al-Fatiha 1: meaning (English) |
| `surahs/meaning/en/fatiha/02.mp3` | Al-Fatiha 2: meaning (English) |
| `surahs/meaning/en/fatiha/03.mp3` | Al-Fatiha 3: meaning (English) |
| `surahs/meaning/en/fatiha/04.mp3` | Al-Fatiha 4: meaning (English) |
| `surahs/meaning/en/fatiha/05.mp3` | Al-Fatiha 5: meaning (English) |
| `surahs/meaning/en/fatiha/06.mp3` | Al-Fatiha 6: meaning (English) |
| `surahs/meaning/en/fatiha/07.mp3` | Al-Fatiha 7: meaning (English) |
| `surahs/meaning/hi/fatiha/01.mp3` | Al-Fatiha 1: meaning (Hindi) |
| `surahs/meaning/hi/fatiha/02.mp3` | Al-Fatiha 2: meaning (Hindi) |
| `surahs/meaning/hi/fatiha/03.mp3` | Al-Fatiha 3: meaning (Hindi) |
| `surahs/meaning/hi/fatiha/04.mp3` | Al-Fatiha 4: meaning (Hindi) |
| `surahs/meaning/hi/fatiha/05.mp3` | Al-Fatiha 5: meaning (Hindi) |
| `surahs/meaning/hi/fatiha/06.mp3` | Al-Fatiha 6: meaning (Hindi) |
| `surahs/meaning/hi/fatiha/07.mp3` | Al-Fatiha 7: meaning (Hindi) |
| `surahs/meaning/ur/fatiha/01.mp3` | Al-Fatiha 1: meaning (Urdu) |
| `surahs/meaning/ur/fatiha/02.mp3` | Al-Fatiha 2: meaning (Urdu) |
| `surahs/meaning/ur/fatiha/03.mp3` | Al-Fatiha 3: meaning (Urdu) |
| `surahs/meaning/ur/fatiha/04.mp3` | Al-Fatiha 4: meaning (Urdu) |
| `surahs/meaning/ur/fatiha/05.mp3` | Al-Fatiha 5: meaning (Urdu) |
| `surahs/meaning/ur/fatiha/06.mp3` | Al-Fatiha 6: meaning (Urdu) |
| `surahs/meaning/ur/fatiha/07.mp3` | Al-Fatiha 7: meaning (Urdu) |
| `surahs/meaning/en/ikhlas/01.mp3` | Al-Ikhlas 1: meaning (English) |
| `surahs/meaning/en/ikhlas/02.mp3` | Al-Ikhlas 2: meaning (English) |
| `surahs/meaning/en/ikhlas/03.mp3` | Al-Ikhlas 3: meaning (English) |
| `surahs/meaning/en/ikhlas/04.mp3` | Al-Ikhlas 4: meaning (English) |
| `surahs/meaning/hi/ikhlas/01.mp3` | Al-Ikhlas 1: meaning (Hindi) |
| `surahs/meaning/hi/ikhlas/02.mp3` | Al-Ikhlas 2: meaning (Hindi) |
| `surahs/meaning/hi/ikhlas/03.mp3` | Al-Ikhlas 3: meaning (Hindi) |
| `surahs/meaning/hi/ikhlas/04.mp3` | Al-Ikhlas 4: meaning (Hindi) |
| `surahs/meaning/ur/ikhlas/01.mp3` | Al-Ikhlas 1: meaning (Urdu) |
| `surahs/meaning/ur/ikhlas/02.mp3` | Al-Ikhlas 2: meaning (Urdu) |
| `surahs/meaning/ur/ikhlas/03.mp3` | Al-Ikhlas 3: meaning (Urdu) |
| `surahs/meaning/ur/ikhlas/04.mp3` | Al-Ikhlas 4: meaning (Urdu) |
| `surahs/meaning/en/falaq/01.mp3` | Al-Falaq 1: meaning (English) |
| `surahs/meaning/en/falaq/02.mp3` | Al-Falaq 2: meaning (English) |
| `surahs/meaning/en/falaq/03.mp3` | Al-Falaq 3: meaning (English) |
| `surahs/meaning/en/falaq/04.mp3` | Al-Falaq 4: meaning (English) |
| `surahs/meaning/en/falaq/05.mp3` | Al-Falaq 5: meaning (English) |
| `surahs/meaning/hi/falaq/01.mp3` | Al-Falaq 1: meaning (Hindi) |
| `surahs/meaning/hi/falaq/02.mp3` | Al-Falaq 2: meaning (Hindi) |
| `surahs/meaning/hi/falaq/03.mp3` | Al-Falaq 3: meaning (Hindi) |
| `surahs/meaning/hi/falaq/04.mp3` | Al-Falaq 4: meaning (Hindi) |
| `surahs/meaning/hi/falaq/05.mp3` | Al-Falaq 5: meaning (Hindi) |
| `surahs/meaning/ur/falaq/01.mp3` | Al-Falaq 1: meaning (Urdu) |
| `surahs/meaning/ur/falaq/02.mp3` | Al-Falaq 2: meaning (Urdu) |
| `surahs/meaning/ur/falaq/03.mp3` | Al-Falaq 3: meaning (Urdu) |
| `surahs/meaning/ur/falaq/04.mp3` | Al-Falaq 4: meaning (Urdu) |
| `surahs/meaning/ur/falaq/05.mp3` | Al-Falaq 5: meaning (Urdu) |
| `surahs/meaning/en/nas/01.mp3` | An-Nas 1: meaning (English) |
| `surahs/meaning/en/nas/02.mp3` | An-Nas 2: meaning (English) |
| `surahs/meaning/en/nas/03.mp3` | An-Nas 3: meaning (English) |
| `surahs/meaning/en/nas/04.mp3` | An-Nas 4: meaning (English) |
| `surahs/meaning/en/nas/05.mp3` | An-Nas 5: meaning (English) |
| `surahs/meaning/en/nas/06.mp3` | An-Nas 6: meaning (English) |
| `surahs/meaning/hi/nas/01.mp3` | An-Nas 1: meaning (Hindi) |
| `surahs/meaning/hi/nas/02.mp3` | An-Nas 2: meaning (Hindi) |
| `surahs/meaning/hi/nas/03.mp3` | An-Nas 3: meaning (Hindi) |
| `surahs/meaning/hi/nas/04.mp3` | An-Nas 4: meaning (Hindi) |
| `surahs/meaning/hi/nas/05.mp3` | An-Nas 5: meaning (Hindi) |
| `surahs/meaning/hi/nas/06.mp3` | An-Nas 6: meaning (Hindi) |
| `surahs/meaning/ur/nas/01.mp3` | An-Nas 1: meaning (Urdu) |
| `surahs/meaning/ur/nas/02.mp3` | An-Nas 2: meaning (Urdu) |
| `surahs/meaning/ur/nas/03.mp3` | An-Nas 3: meaning (Urdu) |
| `surahs/meaning/ur/nas/04.mp3` | An-Nas 4: meaning (Urdu) |
| `surahs/meaning/ur/nas/05.mp3` | An-Nas 5: meaning (Urdu) |
| `surahs/meaning/ur/nas/06.mp3` | An-Nas 6: meaning (Urdu) |
| `surahs/meaning/en/kawthar/01.mp3` | Al-Kawthar 1: meaning (English) |
| `surahs/meaning/en/kawthar/02.mp3` | Al-Kawthar 2: meaning (English) |
| `surahs/meaning/en/kawthar/03.mp3` | Al-Kawthar 3: meaning (English) |
| `surahs/meaning/hi/kawthar/01.mp3` | Al-Kawthar 1: meaning (Hindi) |
| `surahs/meaning/hi/kawthar/02.mp3` | Al-Kawthar 2: meaning (Hindi) |
| `surahs/meaning/hi/kawthar/03.mp3` | Al-Kawthar 3: meaning (Hindi) |
| `surahs/meaning/ur/kawthar/01.mp3` | Al-Kawthar 1: meaning (Urdu) |
| `surahs/meaning/ur/kawthar/02.mp3` | Al-Kawthar 2: meaning (Urdu) |
| `surahs/meaning/ur/kawthar/03.mp3` | Al-Kawthar 3: meaning (Urdu) |
| `surahs/meaning/en/asr/01.mp3` | Al-Asr 1: meaning (English) |
| `surahs/meaning/en/asr/02.mp3` | Al-Asr 2: meaning (English) |
| `surahs/meaning/en/asr/03.mp3` | Al-Asr 3: meaning (English) |
| `surahs/meaning/hi/asr/01.mp3` | Al-Asr 1: meaning (Hindi) |
| `surahs/meaning/hi/asr/02.mp3` | Al-Asr 2: meaning (Hindi) |
| `surahs/meaning/hi/asr/03.mp3` | Al-Asr 3: meaning (Hindi) |
| `surahs/meaning/ur/asr/01.mp3` | Al-Asr 1: meaning (Urdu) |
| `surahs/meaning/ur/asr/02.mp3` | Al-Asr 2: meaning (Urdu) |
| `surahs/meaning/ur/asr/03.mp3` | Al-Asr 3: meaning (Urdu) |
| `surahs/meaning/en/kafirun/01.mp3` | Al-Kafirun 1: meaning (English) |
| `surahs/meaning/en/kafirun/02.mp3` | Al-Kafirun 2: meaning (English) |
| `surahs/meaning/en/kafirun/03.mp3` | Al-Kafirun 3: meaning (English) |
| `surahs/meaning/en/kafirun/04.mp3` | Al-Kafirun 4: meaning (English) |
| `surahs/meaning/en/kafirun/05.mp3` | Al-Kafirun 5: meaning (English) |
| `surahs/meaning/en/kafirun/06.mp3` | Al-Kafirun 6: meaning (English) |
| `surahs/meaning/hi/kafirun/01.mp3` | Al-Kafirun 1: meaning (Hindi) |
| `surahs/meaning/hi/kafirun/02.mp3` | Al-Kafirun 2: meaning (Hindi) |
| `surahs/meaning/hi/kafirun/03.mp3` | Al-Kafirun 3: meaning (Hindi) |
| `surahs/meaning/hi/kafirun/04.mp3` | Al-Kafirun 4: meaning (Hindi) |
| `surahs/meaning/hi/kafirun/05.mp3` | Al-Kafirun 5: meaning (Hindi) |
| `surahs/meaning/hi/kafirun/06.mp3` | Al-Kafirun 6: meaning (Hindi) |
| `surahs/meaning/ur/kafirun/01.mp3` | Al-Kafirun 1: meaning (Urdu) |
| `surahs/meaning/ur/kafirun/02.mp3` | Al-Kafirun 2: meaning (Urdu) |
| `surahs/meaning/ur/kafirun/03.mp3` | Al-Kafirun 3: meaning (Urdu) |
| `surahs/meaning/ur/kafirun/04.mp3` | Al-Kafirun 4: meaning (Urdu) |
| `surahs/meaning/ur/kafirun/05.mp3` | Al-Kafirun 5: meaning (Urdu) |
| `surahs/meaning/ur/kafirun/06.mp3` | Al-Kafirun 6: meaning (Urdu) |
| `surahs/meaning/en/nasr/01.mp3` | An-Nasr 1: meaning (English) |
| `surahs/meaning/en/nasr/02.mp3` | An-Nasr 2: meaning (English) |
| `surahs/meaning/en/nasr/03.mp3` | An-Nasr 3: meaning (English) |
| `surahs/meaning/hi/nasr/01.mp3` | An-Nasr 1: meaning (Hindi) |
| `surahs/meaning/hi/nasr/02.mp3` | An-Nasr 2: meaning (Hindi) |
| `surahs/meaning/hi/nasr/03.mp3` | An-Nasr 3: meaning (Hindi) |
| `surahs/meaning/ur/nasr/01.mp3` | An-Nasr 1: meaning (Urdu) |
| `surahs/meaning/ur/nasr/02.mp3` | An-Nasr 2: meaning (Urdu) |
| `surahs/meaning/ur/nasr/03.mp3` | An-Nasr 3: meaning (Urdu) |
| `surahs/meaning/en/kursi/01.mp3` | Ayat-ul-Kursi 1: meaning (English) |
| `surahs/meaning/en/kursi/02.mp3` | Ayat-ul-Kursi 2: meaning (English) |
| `surahs/meaning/en/kursi/03.mp3` | Ayat-ul-Kursi 3: meaning (English) |
| `surahs/meaning/en/kursi/04.mp3` | Ayat-ul-Kursi 4: meaning (English) |
| `surahs/meaning/en/kursi/05.mp3` | Ayat-ul-Kursi 5: meaning (English) |
| `surahs/meaning/en/kursi/06.mp3` | Ayat-ul-Kursi 6: meaning (English) |
| `surahs/meaning/en/kursi/07.mp3` | Ayat-ul-Kursi 7: meaning (English) |
| `surahs/meaning/en/kursi/08.mp3` | Ayat-ul-Kursi 8: meaning (English) |
| `surahs/meaning/en/kursi/09.mp3` | Ayat-ul-Kursi 9: meaning (English) |
| `surahs/meaning/hi/kursi/01.mp3` | Ayat-ul-Kursi 1: meaning (Hindi) |
| `surahs/meaning/hi/kursi/02.mp3` | Ayat-ul-Kursi 2: meaning (Hindi) |
| `surahs/meaning/hi/kursi/03.mp3` | Ayat-ul-Kursi 3: meaning (Hindi) |
| `surahs/meaning/hi/kursi/04.mp3` | Ayat-ul-Kursi 4: meaning (Hindi) |
| `surahs/meaning/hi/kursi/05.mp3` | Ayat-ul-Kursi 5: meaning (Hindi) |
| `surahs/meaning/hi/kursi/06.mp3` | Ayat-ul-Kursi 6: meaning (Hindi) |
| `surahs/meaning/hi/kursi/07.mp3` | Ayat-ul-Kursi 7: meaning (Hindi) |
| `surahs/meaning/hi/kursi/08.mp3` | Ayat-ul-Kursi 8: meaning (Hindi) |
| `surahs/meaning/hi/kursi/09.mp3` | Ayat-ul-Kursi 9: meaning (Hindi) |
| `surahs/meaning/ur/kursi/01.mp3` | Ayat-ul-Kursi 1: meaning (Urdu) |
| `surahs/meaning/ur/kursi/02.mp3` | Ayat-ul-Kursi 2: meaning (Urdu) |
| `surahs/meaning/ur/kursi/03.mp3` | Ayat-ul-Kursi 3: meaning (Urdu) |
| `surahs/meaning/ur/kursi/04.mp3` | Ayat-ul-Kursi 4: meaning (Urdu) |
| `surahs/meaning/ur/kursi/05.mp3` | Ayat-ul-Kursi 5: meaning (Urdu) |
| `surahs/meaning/ur/kursi/06.mp3` | Ayat-ul-Kursi 6: meaning (Urdu) |
| `surahs/meaning/ur/kursi/07.mp3` | Ayat-ul-Kursi 7: meaning (Urdu) |
| `surahs/meaning/ur/kursi/08.mp3` | Ayat-ul-Kursi 8: meaning (Urdu) |
| `surahs/meaning/ur/kursi/09.mp3` | Ayat-ul-Kursi 9: meaning (Urdu) |

## Wudu & Salah instructions

Each step’s title and instruction, read when the step opens.

| File | Content |
| --- | --- |
| `guides/en/wudu-01.mp3` | How to Make Wudu, step 1: Intention & Bismillah (English) |
| `guides/en/wudu-02.mp3` | How to Make Wudu, step 2: Wash Hands (English) |
| `guides/en/wudu-03.mp3` | How to Make Wudu, step 3: Rinse Mouth (English) |
| `guides/en/wudu-04.mp3` | How to Make Wudu, step 4: Clean Nose (English) |
| `guides/en/wudu-05.mp3` | How to Make Wudu, step 5: Wash Face (English) |
| `guides/en/wudu-06.mp3` | How to Make Wudu, step 6: Wash Arms (English) |
| `guides/en/wudu-07.mp3` | How to Make Wudu, step 7: Wipe Head (English) |
| `guides/en/wudu-08.mp3` | How to Make Wudu, step 8: Wipe Ears (English) |
| `guides/en/wudu-09.mp3` | How to Make Wudu, step 9: Wash Feet (English) |
| `guides/en/wudu-10.mp3` | How to Make Wudu, step 10: Dua after Wudu (English) |
| `guides/hi/wudu-01.mp3` | How to Make Wudu, step 1: Intention & Bismillah (Hindi) |
| `guides/hi/wudu-02.mp3` | How to Make Wudu, step 2: Wash Hands (Hindi) |
| `guides/hi/wudu-03.mp3` | How to Make Wudu, step 3: Rinse Mouth (Hindi) |
| `guides/hi/wudu-04.mp3` | How to Make Wudu, step 4: Clean Nose (Hindi) |
| `guides/hi/wudu-05.mp3` | How to Make Wudu, step 5: Wash Face (Hindi) |
| `guides/hi/wudu-06.mp3` | How to Make Wudu, step 6: Wash Arms (Hindi) |
| `guides/hi/wudu-07.mp3` | How to Make Wudu, step 7: Wipe Head (Hindi) |
| `guides/hi/wudu-08.mp3` | How to Make Wudu, step 8: Wipe Ears (Hindi) |
| `guides/hi/wudu-09.mp3` | How to Make Wudu, step 9: Wash Feet (Hindi) |
| `guides/hi/wudu-10.mp3` | How to Make Wudu, step 10: Dua after Wudu (Hindi) |
| `guides/ur/wudu-01.mp3` | How to Make Wudu, step 1: Intention & Bismillah (Urdu) |
| `guides/ur/wudu-02.mp3` | How to Make Wudu, step 2: Wash Hands (Urdu) |
| `guides/ur/wudu-03.mp3` | How to Make Wudu, step 3: Rinse Mouth (Urdu) |
| `guides/ur/wudu-04.mp3` | How to Make Wudu, step 4: Clean Nose (Urdu) |
| `guides/ur/wudu-05.mp3` | How to Make Wudu, step 5: Wash Face (Urdu) |
| `guides/ur/wudu-06.mp3` | How to Make Wudu, step 6: Wash Arms (Urdu) |
| `guides/ur/wudu-07.mp3` | How to Make Wudu, step 7: Wipe Head (Urdu) |
| `guides/ur/wudu-08.mp3` | How to Make Wudu, step 8: Wipe Ears (Urdu) |
| `guides/ur/wudu-09.mp3` | How to Make Wudu, step 9: Wash Feet (Urdu) |
| `guides/ur/wudu-10.mp3` | How to Make Wudu, step 10: Dua after Wudu (Urdu) |
| `guides/en/salah-01.mp3` | How to Pray 2 Rakat, step 1: Face the Qiblah (English) |
| `guides/en/salah-02.mp3` | How to Pray 2 Rakat, step 2: Takbir (English) |
| `guides/en/salah-03.mp3` | How to Pray 2 Rakat, step 3: Qiyam (Standing) (English) |
| `guides/en/salah-04.mp3` | How to Pray 2 Rakat, step 4: Ruku (Bowing) (English) |
| `guides/en/salah-05.mp3` | How to Pray 2 Rakat, step 5: Stand Up Again (English) |
| `guides/en/salah-06.mp3` | How to Pray 2 Rakat, step 6: Sajdah (Prostration) (English) |
| `guides/en/salah-07.mp3` | How to Pray 2 Rakat, step 7: Sit for a Moment (English) |
| `guides/en/salah-08.mp3` | How to Pray 2 Rakat, step 8: Second Rakat (English) |
| `guides/en/salah-09.mp3` | How to Pray 2 Rakat, step 9: Tashahhud (Sitting) (English) |
| `guides/en/salah-10.mp3` | How to Pray 2 Rakat, step 10: Salam (English) |
| `guides/hi/salah-01.mp3` | How to Pray 2 Rakat, step 1: Face the Qiblah (Hindi) |
| `guides/hi/salah-02.mp3` | How to Pray 2 Rakat, step 2: Takbir (Hindi) |
| `guides/hi/salah-03.mp3` | How to Pray 2 Rakat, step 3: Qiyam (Standing) (Hindi) |
| `guides/hi/salah-04.mp3` | How to Pray 2 Rakat, step 4: Ruku (Bowing) (Hindi) |
| `guides/hi/salah-05.mp3` | How to Pray 2 Rakat, step 5: Stand Up Again (Hindi) |
| `guides/hi/salah-06.mp3` | How to Pray 2 Rakat, step 6: Sajdah (Prostration) (Hindi) |
| `guides/hi/salah-07.mp3` | How to Pray 2 Rakat, step 7: Sit for a Moment (Hindi) |
| `guides/hi/salah-08.mp3` | How to Pray 2 Rakat, step 8: Second Rakat (Hindi) |
| `guides/hi/salah-09.mp3` | How to Pray 2 Rakat, step 9: Tashahhud (Sitting) (Hindi) |
| `guides/hi/salah-10.mp3` | How to Pray 2 Rakat, step 10: Salam (Hindi) |
| `guides/ur/salah-01.mp3` | How to Pray 2 Rakat, step 1: Face the Qiblah (Urdu) |
| `guides/ur/salah-02.mp3` | How to Pray 2 Rakat, step 2: Takbir (Urdu) |
| `guides/ur/salah-03.mp3` | How to Pray 2 Rakat, step 3: Qiyam (Standing) (Urdu) |
| `guides/ur/salah-04.mp3` | How to Pray 2 Rakat, step 4: Ruku (Bowing) (Urdu) |
| `guides/ur/salah-05.mp3` | How to Pray 2 Rakat, step 5: Stand Up Again (Urdu) |
| `guides/ur/salah-06.mp3` | How to Pray 2 Rakat, step 6: Sajdah (Prostration) (Urdu) |
| `guides/ur/salah-07.mp3` | How to Pray 2 Rakat, step 7: Sit for a Moment (Urdu) |
| `guides/ur/salah-08.mp3` | How to Pray 2 Rakat, step 8: Second Rakat (Urdu) |
| `guides/ur/salah-09.mp3` | How to Pray 2 Rakat, step 9: Tashahhud (Sitting) (Urdu) |
| `guides/ur/salah-10.mp3` | How to Pray 2 Rakat, step 10: Salam (Urdu) |

## Good manners cards

The explanation on the back of each card, read when it flips.

| File | Content |
| --- | --- |
| `adab/en/salam.mp3` | Say Salam (English) |
| `adab/hi/salam.mp3` | Say Salam (Hindi) |
| `adab/ur/salam.mp3` | Say Salam (Urdu) |
| `adab/en/parents.mp3` | Respect Parents (English) |
| `adab/hi/parents.mp3` | Respect Parents (Hindi) |
| `adab/ur/parents.mp3` | Respect Parents (Urdu) |
| `adab/en/honesty.mp3` | Always Be Honest (English) |
| `adab/hi/honesty.mp3` | Always Be Honest (Hindi) |
| `adab/ur/honesty.mp3` | Always Be Honest (Urdu) |
| `adab/en/kindness.mp3` | Be Kind (English) |
| `adab/hi/kindness.mp3` | Be Kind (Hindi) |
| `adab/ur/kindness.mp3` | Be Kind (Urdu) |
| `adab/en/sharing.mp3` | Share with Others (English) |
| `adab/hi/sharing.mp3` | Share with Others (Hindi) |
| `adab/ur/sharing.mp3` | Share with Others (Urdu) |
| `adab/en/thanks.mp3` | Say Thank You (English) |
| `adab/hi/thanks.mp3` | Say Thank You (Hindi) |
| `adab/ur/thanks.mp3` | Say Thank You (Urdu) |
| `adab/en/right-hand.mp3` | Eat with Right Hand (English) |
| `adab/hi/right-hand.mp3` | Eat with Right Hand (Hindi) |
| `adab/ur/right-hand.mp3` | Eat with Right Hand (Urdu) |
| `adab/en/clean.mp3` | Stay Clean (English) |
| `adab/hi/clean.mp3` | Stay Clean (Hindi) |
| `adab/ur/clean.mp3` | Stay Clean (Urdu) |
| `adab/en/animals.mp3` | Love Animals (English) |
| `adab/hi/animals.mp3` | Love Animals (Hindi) |
| `adab/ur/animals.mp3` | Love Animals (Urdu) |
| `adab/en/smile.mp3` | Smile! (English) |
| `adab/hi/smile.mp3` | Smile! (Hindi) |
| `adab/ur/smile.mp3` | Smile! (Urdu) |

## Quiz questions

Trivia questions (`trivia-<id>`) and dua-quiz questions (`dua-<dua>`).

| File | Content |
| --- | --- |
| `quiz/en/trivia-creator.mp3` | Trivia: Who made the sun and the moon? (English) |
| `quiz/hi/trivia-creator.mp3` | Trivia: Who made the sun and the moon? (Hindi) |
| `quiz/ur/trivia-creator.mp3` | Trivia: Who made the sun and the moon? (Urdu) |
| `quiz/en/trivia-before-eat.mp3` | Trivia: What do we say before eating? (English) |
| `quiz/hi/trivia-before-eat.mp3` | Trivia: What do we say before eating? (Hindi) |
| `quiz/ur/trivia-before-eat.mp3` | Trivia: What do we say before eating? (Urdu) |
| `quiz/en/trivia-greet.mp3` | Trivia: What do we say when we meet someone? (English) |
| `quiz/hi/trivia-greet.mp3` | Trivia: What do we say when we meet someone? (Hindi) |
| `quiz/ur/trivia-greet.mp3` | Trivia: What do we say when we meet someone? (Urdu) |
| `quiz/en/trivia-sneeze.mp3` | Trivia: What do we say after we sneeze? (English) |
| `quiz/hi/trivia-sneeze.mp3` | Trivia: What do we say after we sneeze? (Hindi) |
| `quiz/ur/trivia-sneeze.mp3` | Trivia: What do we say after we sneeze? (Urdu) |
| `quiz/en/trivia-book.mp3` | Trivia: What is the name of our holy book? (English) |
| `quiz/hi/trivia-book.mp3` | Trivia: What is the name of our holy book? (Hindi) |
| `quiz/ur/trivia-book.mp3` | Trivia: What is the name of our holy book? (Urdu) |
| `quiz/en/trivia-prayers.mp3` | Trivia: How many times do we pray every day? (English) |
| `quiz/hi/trivia-prayers.mp3` | Trivia: How many times do we pray every day? (Hindi) |
| `quiz/ur/trivia-prayers.mp3` | Trivia: How many times do we pray every day? (Urdu) |
| `quiz/en/trivia-fasting.mp3` | Trivia: In which month do Muslims fast? (English) |
| `quiz/hi/trivia-fasting.mp3` | Trivia: In which month do Muslims fast? (Hindi) |
| `quiz/ur/trivia-fasting.mp3` | Trivia: In which month do Muslims fast? (Urdu) |
| `quiz/en/trivia-whale.mp3` | Trivia: Prophet Yunus (AS) was inside which animal? (English) |
| `quiz/hi/trivia-whale.mp3` | Trivia: Prophet Yunus (AS) was inside which animal? (Hindi) |
| `quiz/ur/trivia-whale.mp3` | Trivia: Prophet Yunus (AS) was inside which animal? (Urdu) |
| `quiz/en/trivia-ark.mp3` | Trivia: Which Prophet built the big Ark? (English) |
| `quiz/hi/trivia-ark.mp3` | Trivia: Which Prophet built the big Ark? (Hindi) |
| `quiz/ur/trivia-ark.mp3` | Trivia: Which Prophet built the big Ark? (Urdu) |
| `quiz/en/trivia-camel.mp3` | Trivia: The Prophet ﷺ was kind to a crying… (English) |
| `quiz/hi/trivia-camel.mp3` | Trivia: The Prophet ﷺ was kind to a crying… (Hindi) |
| `quiz/ur/trivia-camel.mp3` | Trivia: The Prophet ﷺ was kind to a crying… (Urdu) |
| `quiz/en/trivia-amin.mp3` | Trivia: People called the Prophet ﷺ Al-Amin. What does it mean? (English) |
| `quiz/hi/trivia-amin.mp3` | Trivia: People called the Prophet ﷺ Al-Amin. What does it mean? (Hindi) |
| `quiz/ur/trivia-amin.mp3` | Trivia: People called the Prophet ﷺ Al-Amin. What does it mean? (Urdu) |
| `quiz/en/trivia-first-surah.mp3` | Trivia: Which is the first surah of the Quran? (English) |
| `quiz/hi/trivia-first-surah.mp3` | Trivia: Which is the first surah of the Quran? (Hindi) |
| `quiz/ur/trivia-first-surah.mp3` | Trivia: Which is the first surah of the Quran? (Urdu) |
| `quiz/en/trivia-last-surah.mp3` | Trivia: Which is the last surah of the Quran? (English) |
| `quiz/hi/trivia-last-surah.mp3` | Trivia: Which is the last surah of the Quran? (Hindi) |
| `quiz/ur/trivia-last-surah.mp3` | Trivia: Which is the last surah of the Quran? (Urdu) |
| `quiz/en/trivia-before-salah.mp3` | Trivia: What do we do before Salah? (English) |
| `quiz/hi/trivia-before-salah.mp3` | Trivia: What do we do before Salah? (Hindi) |
| `quiz/ur/trivia-before-salah.mp3` | Trivia: What do we do before Salah? (Urdu) |
| `quiz/en/trivia-fajr.mp3` | Trivia: How many fard rakat are in Fajr? (English) |
| `quiz/hi/trivia-fajr.mp3` | Trivia: How many fard rakat are in Fajr? (Hindi) |
| `quiz/ur/trivia-fajr.mp3` | Trivia: How many fard rakat are in Fajr? (Urdu) |
| `quiz/en/trivia-born.mp3` | Trivia: In which city was the Prophet ﷺ born? (English) |
| `quiz/hi/trivia-born.mp3` | Trivia: In which city was the Prophet ﷺ born? (Hindi) |
| `quiz/ur/trivia-born.mp3` | Trivia: In which city was the Prophet ﷺ born? (Urdu) |
| `quiz/en/trivia-fire.mp3` | Trivia: What did Allah tell the fire for Ibrahim (AS)? (English) |
| `quiz/hi/trivia-fire.mp3` | Trivia: What did Allah tell the fire for Ibrahim (AS)? (Hindi) |
| `quiz/ur/trivia-fire.mp3` | Trivia: What did Allah tell the fire for Ibrahim (AS)? (Urdu) |
| `quiz/en/trivia-eid-after.mp3` | Trivia: Which Eid comes right after Ramadan? (English) |
| `quiz/hi/trivia-eid-after.mp3` | Trivia: Which Eid comes right after Ramadan? (Hindi) |
| `quiz/ur/trivia-eid-after.mp3` | Trivia: Which Eid comes right after Ramadan? (Urdu) |
| `quiz/en/trivia-first-month.mp3` | Trivia: What is the first month of the Islamic year? (English) |
| `quiz/hi/trivia-first-month.mp3` | Trivia: What is the first month of the Islamic year? (Hindi) |
| `quiz/ur/trivia-first-month.mp3` | Trivia: What is the first month of the Islamic year? (Urdu) |
| `quiz/en/trivia-sajdah.mp3` | Trivia: What do we say in sajdah? (English) |
| `quiz/hi/trivia-sajdah.mp3` | Trivia: What do we say in sajdah? (Hindi) |
| `quiz/ur/trivia-sajdah.mp3` | Trivia: What do we say in sajdah? (Urdu) |
| `quiz/en/trivia-ruku.mp3` | Trivia: What do we say in ruku? (English) |
| `quiz/hi/trivia-ruku.mp3` | Trivia: What do we say in ruku? (Hindi) |
| `quiz/ur/trivia-ruku.mp3` | Trivia: What do we say in ruku? (Urdu) |
| `quiz/en/trivia-letters.mp3` | Trivia: How many letters are in the Arabic alphabet? (English) |
| `quiz/hi/trivia-letters.mp3` | Trivia: How many letters are in the Arabic alphabet? (Hindi) |
| `quiz/ur/trivia-letters.mp3` | Trivia: How many letters are in the Arabic alphabet? (Urdu) |
| `quiz/en/trivia-kursi.mp3` | Trivia: Ayat-ul-Kursi is in which surah? (English) |
| `quiz/hi/trivia-kursi.mp3` | Trivia: Ayat-ul-Kursi is in which surah? (Hindi) |
| `quiz/ur/trivia-kursi.mp3` | Trivia: Ayat-ul-Kursi is in which surah? (Urdu) |
| `quiz/en/trivia-shepherd.mp3` | Trivia: Who was the honest shepherd boy? (English) |
| `quiz/hi/trivia-shepherd.mp3` | Trivia: Who was the honest shepherd boy? (Hindi) |
| `quiz/ur/trivia-shepherd.mp3` | Trivia: Who was the honest shepherd boy? (Urdu) |
| `quiz/en/dua-waking-up.mp3` | Dua quiz: When you wake up (English) |
| `quiz/hi/dua-waking-up.mp3` | Dua quiz: When you wake up (Hindi) |
| `quiz/ur/dua-waking-up.mp3` | Dua quiz: When you wake up (Urdu) |
| `quiz/en/dua-sleeping.mp3` | Dua quiz: Before you sleep (English) |
| `quiz/hi/dua-sleeping.mp3` | Dua quiz: Before you sleep (Hindi) |
| `quiz/ur/dua-sleeping.mp3` | Dua quiz: Before you sleep (Urdu) |
| `quiz/en/dua-before-eating.mp3` | Dua quiz: Before you eat (English) |
| `quiz/hi/dua-before-eating.mp3` | Dua quiz: Before you eat (Hindi) |
| `quiz/ur/dua-before-eating.mp3` | Dua quiz: Before you eat (Urdu) |
| `quiz/en/dua-after-eating.mp3` | Dua quiz: After you finish eating (English) |
| `quiz/hi/dua-after-eating.mp3` | Dua quiz: After you finish eating (Hindi) |
| `quiz/ur/dua-after-eating.mp3` | Dua quiz: After you finish eating (Urdu) |
| `quiz/en/dua-entering-washroom.mp3` | Dua quiz: Before going into the washroom (English) |
| `quiz/hi/dua-entering-washroom.mp3` | Dua quiz: Before going into the washroom (Hindi) |
| `quiz/ur/dua-entering-washroom.mp3` | Dua quiz: Before going into the washroom (Urdu) |
| `quiz/en/dua-leaving-washroom.mp3` | Dua quiz: After coming out of the washroom (English) |
| `quiz/hi/dua-leaving-washroom.mp3` | Dua quiz: After coming out of the washroom (Hindi) |
| `quiz/ur/dua-leaving-washroom.mp3` | Dua quiz: After coming out of the washroom (Urdu) |
| `quiz/en/dua-travelling.mp3` | Dua quiz: When you sit in a car, bus or plane (English) |
| `quiz/hi/dua-travelling.mp3` | Dua quiz: When you sit in a car, bus or plane (Hindi) |
| `quiz/ur/dua-travelling.mp3` | Dua quiz: When you sit in a car, bus or plane (Urdu) |
| `quiz/en/dua-leaving-home.mp3` | Dua quiz: When you go out of the house (English) |
| `quiz/hi/dua-leaving-home.mp3` | Dua quiz: When you go out of the house (Hindi) |
| `quiz/ur/dua-leaving-home.mp3` | Dua quiz: When you go out of the house (Urdu) |
| `quiz/en/dua-entering-masjid.mp3` | Dua quiz: When you enter the masjid (English) |
| `quiz/hi/dua-entering-masjid.mp3` | Dua quiz: When you enter the masjid (Hindi) |
| `quiz/ur/dua-entering-masjid.mp3` | Dua quiz: When you enter the masjid (Urdu) |
| `quiz/en/dua-more-knowledge.mp3` | Dua quiz: Before you study (English) |
| `quiz/hi/dua-more-knowledge.mp3` | Dua quiz: Before you study (Hindi) |
| `quiz/ur/dua-more-knowledge.mp3` | Dua quiz: Before you study (Urdu) |
| `quiz/en/dua-for-parents.mp3` | Dua quiz: To pray for your mum and dad (English) |
| `quiz/hi/dua-for-parents.mp3` | Dua quiz: To pray for your mum and dad (Hindi) |
| `quiz/ur/dua-for-parents.mp3` | Dua quiz: To pray for your mum and dad (Urdu) |
| `quiz/en/dua-after-sneezing.mp3` | Dua quiz: When you sneeze (English) |
| `quiz/hi/dua-after-sneezing.mp3` | Dua quiz: When you sneeze (Hindi) |
| `quiz/ur/dua-after-sneezing.mp3` | Dua quiz: When you sneeze (Urdu) |

## Special days

The whole card (title and points) for Ramadan, both Eids and Muharram.

| File | Content |
| --- | --- |
| `special/en/ramadan.mp3` | Ramzan Mubarak! (English) |
| `special/hi/ramadan.mp3` | Ramzan Mubarak! (Hindi) |
| `special/ur/ramadan.mp3` | Ramzan Mubarak! (Urdu) |
| `special/en/eid-fitr.mp3` | Eid-ul-Fitr Mubarak! (English) |
| `special/hi/eid-fitr.mp3` | Eid-ul-Fitr Mubarak! (Hindi) |
| `special/ur/eid-fitr.mp3` | Eid-ul-Fitr Mubarak! (Urdu) |
| `special/en/eid-adha.mp3` | Eid-ul-Adha Mubarak! (English) |
| `special/hi/eid-adha.mp3` | Eid-ul-Adha Mubarak! (Hindi) |
| `special/ur/eid-adha.mp3` | Eid-ul-Adha Mubarak! (Urdu) |
| `special/en/muharram.mp3` | Islamic New Year (English) |
| `special/hi/muharram.mp3` | Islamic New Year (Hindi) |
| `special/ur/muharram.mp3` | Islamic New Year (Urdu) |

## Phrases

Arabic phrases from the manners cards (`adab-…`) and the Wudu/Salah guide steps (`wudu-NN`, `salah-NN`).

| File | Content |
| --- | --- |
| `phrases/adab-salam.mp3` | Say Salam: Assalāmu ʿalaykum |
| `phrases/adab-thanks.mp3` | Say Thank You: Jazākallāhu khayran |
| `phrases/wudu-01.mp3` | How to Make Wudu, step 1: Bismillāh |
| `phrases/wudu-10.mp3` | How to Make Wudu, step 10: Ashhadu an lā ilāha illallāhu waḥdahū lā sharīka lah, wa ashhadu anna Muḥammadan ʿabduhū wa rasūluh |
| `phrases/salah-02.mp3` | How to Pray 2 Rakat, step 2: Allāhu Akbar |
| `phrases/salah-03.mp3` | How to Pray 2 Rakat, step 3: Al-ḥamdu lillāhi Rabbil-ʿālamīn … |
| `phrases/salah-04.mp3` | How to Pray 2 Rakat, step 4: Subḥāna Rabbiyal-ʿAẓīm |
| `phrases/salah-05.mp3` | How to Pray 2 Rakat, step 5: Samiʿallāhu liman ḥamidah, Rabbanā lakal-ḥamd |
| `phrases/salah-06.mp3` | How to Pray 2 Rakat, step 6: Subḥāna Rabbiyal-Aʿlā |
| `phrases/salah-07.mp3` | How to Pray 2 Rakat, step 7: Rabbighfir lī |
| `phrases/salah-09.mp3` | How to Pray 2 Rakat, step 9: At-taḥiyyātu lillāhi waṣ-ṣalawātu waṭ-ṭayyibāt, as-salāmu ʿalayka ayyuhan-nabiyyu wa raḥmatullāhi wa barakātuh, as-salāmu ʿalaynā wa ʿalā ʿibādillāhiṣ-ṣāliḥīn, ashhadu an lā ilāha illallāh, wa ashhadu anna Muḥammadan ʿabduhū wa rasūluh |
| `phrases/salah-10.mp3` | How to Pray 2 Rakat, step 10: Assalāmu ʿalaykum wa raḥmatullāh |

## Spoken by the device voice

Nothing on any screen. The device voice is only a last resort if a file above is missing.
