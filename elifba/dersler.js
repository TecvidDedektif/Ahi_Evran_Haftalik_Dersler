/* Elif-Ba: Harekeler'den sonraki dersler (Hece okuma, Cezm …)

   Her derste örnek kelimeler Kur'an'dan alındı. Ses: Quran.com'un kelime kelime kaydı, doğrudan onların
   sunucusundan çalar (ses: '<sûre>-<âyet>-<kelime>' → audio.qurancdn.com/wbw/). Âyet sonundaki kelimeler durularak
   okunduğu için ("halak") harekesi tam duyulsun diye hepsi âyetin ortasından seçildi.
   Hece ve Cezm: metin quran-json 3.1.2 (Uthmani) ile karşılaştırıldı, sitenin yazımıyla (ۡ → ْ).
   Şedde, Tenvin, Med: metin Diyanet mushafının yazımıyla (kuran/ verisi), çocuklar camide bunu görür.

   yazi   Arapça kelime. Derste aranan harf süslü parantez içinde: cezmde sakin harf قُ{لْ}, şeddede şeddeli harf
          اِ{نَّ}, tenvinde tenvinli harf یَوْ{مً}ا, medde med harfi قَ{ا}لَ
   ses    ses dosyasının adı: <sûre>-<âyet>-<dosya no>. Dosya numarası kelimenin sırası DEĞİLDİR: Quran.com
          ۞ ve durak işaretlerini de sayar (Nûr 35'te 2. kelimenin sesi 3 numaralı dosya). Numarayı Quran.com'un
          kelime verisindeki audio_url'den al (api.qurancdn.com/api/qdc/verses/by_key/<sûre>:<âyet>?words=true).
   kaynak sûre ve âyet
   nl/tr  kelimenin anlamı (âyetteki anlamıyla)

   Hece dersinde kelimelerde sadece üstün, esre, ötre var (cezm, şedde, tenvin, uzatma yok);
   her harf bir hece olur ve hece sesi ses/hece/<harf>-<hareke>.mp3 dosyasından çalar. */
DERS.elifbaDersEkle({
  id: 'hece',
  kelimeler: [
    { yazi: 'لَكَ', ses: '94-1-3', kaynak: 'İnşirâh 1', nl: 'voor jou', tr: 'senin için' },
    { yazi: 'لَهُ', ses: '98-5-7', kaynak: 'Beyyine 5', nl: 'voor Hem', tr: 'O’na' },
    { yazi: 'فَعَلَ', ses: '105-1-4', kaynak: 'Fîl 1', nl: 'Hij deed', tr: 'yaptı' },
    { yazi: 'خَلَقَ', ses: '96-2-1', kaynak: 'Alak 2', nl: 'Hij schiep', tr: 'yarattı' },
    { yazi: 'جَعَلَ', ses: '2-22-2', kaynak: 'Bakara 22', nl: 'Hij maakte', tr: 'kıldı, yaptı' },
    { yazi: 'ذَهَبَ', ses: '2-17-10', kaynak: 'Bakara 17', nl: 'Hij nam weg', tr: 'giderdi, götürdü' },
    { yazi: 'كَتَبَ', ses: '6-12-11', kaynak: 'En’âm 12', nl: 'Hij schreef', tr: 'yazdı' },
    { yazi: 'خُلِقَ', ses: '86-6-1', kaynak: 'Târık 6', nl: 'hij werd geschapen', tr: 'yaratıldı' },
    { yazi: 'خَلَقَكَ', ses: '82-7-2', kaynak: 'İnfitâr 7', nl: 'Hij schiep jou', tr: 'seni yarattı' },
    { yazi: 'وَوَجَدَكَ', ses: '93-7-1', kaynak: 'Duhâ 7', nl: 'en Hij vond jou', tr: 've seni buldu' },
  ],
});

DERS.elifbaDersEkle({
  id: 'cezm',
  kelimeler: [
    { yazi: 'قُ{لْ}', ses: '112-1-1', kaynak: 'İhlâs 1', nl: 'zeg', tr: 'de ki' },
    { yazi: 'لَ{مْ}', ses: '112-3-1', kaynak: 'İhlâs 3', nl: 'niet', tr: 'değil (…madı)' },
    { yazi: 'هَ{لْ}', ses: '88-1-1', kaynak: 'Gâşiye 1', nl: 'vraagwoord: is het …?', tr: 'soru sorar: … mi?' },
    { yazi: 'قَ{دْ}', ses: '87-14-1', kaynak: 'A’lâ 14', nl: 'voorzeker', tr: 'muhakkak' },
    { yazi: 'بَ{لْ}', ses: '85-21-1', kaynak: 'Bürûc 21', nl: 'nee, maar', tr: 'hayır, bilakis' },
    { yazi: 'قُ{مْ}', ses: '74-2-1', kaynak: 'Müddessir 2', nl: 'sta op', tr: 'kalk' },
    { yazi: 'أَلَ{مْ}', ses: '105-1-1', kaynak: 'Fîl 1', nl: 'heb je niet …?', tr: '… madın mı?' },
    { yazi: 'نَ{شْ}رَ{حْ}', ses: '94-1-2', kaynak: 'İnşirâh 1', nl: 'Wij openen', tr: 'açarız, genişletiriz' },
    { yazi: 'أَ{فْ}لَحَ', ses: '87-14-2', kaynak: 'A’lâ 14', nl: 'hij is geslaagd', tr: 'kurtuldu' },
    { yazi: 'أَ{عْ}بُدُ', ses: '109-2-2', kaynak: 'Kâfirûn 2', nl: 'ik aanbid', tr: 'ibadet ederim' },
  ],
});

// 6. ders: şeddeli harf iki kere okunur: önce sakin (önceki harfle), sonra kendi harekesiyle. اِنَّ = اِنْ + نَ
DERS.elifbaDersEkle({
  id: 'sedde',
  kelimeler: [
    { yazi: 'اِ{نَّ}', ses: '103-2-1', kaynak: 'Asr 2', nl: 'voorwaar', tr: 'muhakkak' },
    { yazi: 'ثُ{مَّ}', ses: '82-18-1', kaynak: 'İnfitâr 18', nl: 'daarna', tr: 'sonra' },
    { yazi: 'رَ{بِّ}', ses: '1-2-3', kaynak: 'Fâtiha 2', nl: 'Heer (van)', tr: 'Rabbi' },
    { yazi: 'شَ{رِّ}', ses: '113-2-2', kaynak: 'Felak 2', nl: 'het kwaad (van)', tr: 'kötülüğü' },
    { yazi: 'فَصَ{لِّ}', ses: '108-2-1', kaynak: 'Kevser 2', nl: 'bid dan', tr: 'namaz kıl' },
    { yazi: 'لِرَ{بِّ}كَ', ses: '108-2-2', kaynak: 'Kevser 2', nl: 'voor je Heer', tr: 'Rabbin için' },
    { yazi: 'تَ{بَّ}تْ', ses: '111-1-1', kaynak: 'Tebbet 1', nl: 'vergaan zijn', tr: 'kurusun' },
    { yazi: 'عَ{لَّ}مَ', ses: '96-4-2', kaynak: 'Alak 4', nl: 'Hij leerde', tr: 'öğretti' },
    { yazi: 'كَ{ذَّ}بَ', ses: '75-32-2', kaynak: 'Kıyâme 32', nl: 'hij loochende', tr: 'yalanladı' },
    { yazi: 'كُ{لِّ}', ses: '2-20-26', kaynak: 'Bakara 20', nl: 'elk', tr: 'her' },
  ],
});

// 7. ders: tenvin. İki üstün, iki esre, iki ötre: harfin sonuna "n" sesi gelir. İki üstünden sonraki elif okunmaz.
DERS.elifbaDersEkle({
  id: 'tenvin',
  kelimeler: [
    { yazi: 'یَوْ{مً}ا', ses: '2-48-2', kaynak: 'Bakara 48', nl: 'een dag', tr: 'bir gün' },
    { yazi: 'خَیْ{رً}ا', ses: '99-7-5', kaynak: 'Zilzâl 7', nl: 'goed', tr: 'hayır, iyilik' },
    { yazi: 'قَوْ{مً}ا', ses: '3-86-4', kaynak: 'Âl-i İmrân 86', nl: 'een volk', tr: 'bir topluluk' },
    { yazi: 'كُفُ{وً}ا', ses: '112-4-4', kaynak: 'İhlâs 4', nl: 'gelijke', tr: 'denk' },
    { yazi: 'نَفْ{سٍ}', ses: '2-48-7', kaynak: 'Bakara 48', nl: '(voor) iemand', tr: '(bir) nefis' },
    { yazi: 'یَوْ{مٍ}', ses: '90-14-4', kaynak: 'Beled 14', nl: '(op) een dag', tr: '(bir) günde' },
    { yazi: 'هُمَزَ{ةٍ}', ses: '104-1-3', kaynak: 'Hümeze 1', nl: 'wie anderen bespot', tr: 'arkadan çekiştiren' },
    { yazi: 'ذَرَّ{ةٍ}', ses: '99-7-4', kaynak: 'Zilzâl 7', nl: 'een stofje', tr: 'zerre' },
    { yazi: 'خَیْ{رٌ}', ses: '97-3-3', kaynak: 'Kadr 3', nl: 'beter', tr: 'daha hayırlı' },
    { yazi: 'نَفْ{سٌ}', ses: '2-48-5', kaynak: 'Bakara 48', nl: 'iemand', tr: '(bir) nefis' },
    { yazi: 'وَیْ{لٌ}', ses: '104-1-1', kaynak: 'Hümeze 1', nl: 'wee', tr: 'vay hâline' },
    { yazi: 'سُرُ{رٌ}', ses: '88-13-2', kaynak: 'Gâşiye 13', nl: 'tronen', tr: 'tahtlar' },
  ],
});

// 8. ders: med harfleri. Üstünden sonra elif, ötreden sonra vav, esreden sonra ye: 1 elif uzatılır.
// Diyanet mushafında yeden önceki esre çoğu zaman dik yazılır (ٖ, âsar): فٖی
DERS.elifbaDersEkle({
  id: 'med',
  kelimeler: [
    { yazi: 'قَ{ا}لَ', ses: '2-30-2', kaynak: 'Bakara 30', nl: 'hij zei', tr: 'dedi' },
    { yazi: 'كَ{ا}نَ', ses: '2-75-7', kaynak: 'Bakara 75', nl: 'hij was', tr: 'idi' },
    { yazi: 'لَنَ{ا}', ses: '2-61-10', kaynak: 'Bakara 61', nl: 'voor ons', tr: 'bize' },
    { yazi: 'یَقُ{و}لُ', ses: '2-8-4', kaynak: 'Bakara 8', nl: 'hij zegt', tr: 'der' },
    { yazi: 'دُ{و}نِ', ses: '2-23-16', kaynak: 'Bakara 23', nl: 'behalve', tr: 'başka' },
    { yazi: 'یَدْعُ{و}نَ', ses: '2-221-30', kaynak: 'Bakara 221', nl: 'zij roepen', tr: 'çağırırlar' },
    { yazi: 'تَجْرٖ{ی}', ses: '2-25-9', kaynak: 'Bakara 25', nl: 'stroomt', tr: 'akar' },
    { yazi: 'قٖ{ی}لَ', ses: '2-11-2', kaynak: 'Bakara 11', nl: 'er werd gezegd', tr: 'denildi' },
    { yazi: 'سَبٖ{ی}لِ', ses: '2-154-6', kaynak: 'Bakara 154', nl: 'de weg (van)', tr: 'yolu(nda)' },
    { yazi: 'یُرٖ{ی}دُ', ses: '2-185-31', kaynak: 'Bakara 185', nl: 'Hij wil', tr: 'diler' },
  ],
});


// 9. ders: çeker (ٰ) ve âsar (ٖ): harf üstünle/esreyle okunur, 1 elif uzatılır. Çekerli harften sonraki ى ya da و okunmaz.
//    grup: ye (ye şeklinde yazılan elif), vav (vav şeklinde), asar (dik esre); boş: çeker
DERS.elifbaDersEkle({
  id: 'ceker',
  kelimeler: [
    { yazi: '{ذٰ}لِكَ', ses: '2-2-1', kaynak: 'Bakara 2', nl: 'dat', tr: 'o, şu' },
    { yazi: '{هٰ}ذَا', ses: '2-25-22', kaynak: 'Bakara 25', nl: 'dit', tr: 'bu' },
    { yazi: 'اِ{لٰ}هَ', ses: '2-255-3', kaynak: 'Bakara 255', nl: 'god', tr: 'ilah' },
    { yazi: 'وَ{لٰ}كِنْ', ses: '2-12-5', kaynak: 'Bakara 12', nl: 'maar', tr: 'fakat' },
    { yazi: 'كَ{ذٰ}لِكَ', ses: '2-73-5', kaynak: 'Bakara 73', nl: 'zo', tr: 'böylece' },
    { yazi: '{هٰ}ذِهِ', ses: '2-35-14', kaynak: 'Bakara 35', nl: 'deze', tr: 'bu' },
    { yazi: 'عَ{لٰ}ى', ses: '2-5-2', kaynak: 'Bakara 5', nl: 'op', tr: 'üzerinde', grup: 'ye' },
    { yazi: 'حَ{تّٰ}ى', ses: '2-55-7', kaynak: 'Bakara 55', nl: 'totdat', tr: '-e kadar', grup: 'ye' },
    { yazi: 'مُو{سٰ}ى', ses: '2-54-3', kaynak: 'Bakara 54', nl: 'Mûsâ', tr: 'Hz. Mûsâ', grup: 'ye' },
    { yazi: 'بَ{لٰ}ى', ses: '2-81-1', kaynak: 'Bakara 81', nl: 'jazeker', tr: 'evet, öyle', grup: 'ye' },
    { yazi: 'الصَّلٰوةَ', ses: '2-3-5', kaynak: 'Bakara 3', nl: 'het gebed', tr: 'namaz', grup: 'vav' },
    { yazi: 'قٖیلَ', ses: '2-11-2', kaynak: 'Bakara 11', nl: 'er werd gezegd', tr: 'denildi', grup: 'asar' }
  ],
});

// 10. ders: elif-lâm takısı. Lâmı cezimliyse kamerî (lâm okunur), değilse şemsî (lâm okunmaz, sonraki harf şeddeli).
DERS.elifbaDersEkle({
  id: 'taki',
  kelimeler: [
    { yazi: 'ا{لْ}اَرْضِ', ses: '2-29-7', kaynak: 'Bakara 29', nl: 'de aarde', tr: 'yeryüzü' },
    { yazi: 'ا{لْ}عِلْمِ', ses: '2-247-36', kaynak: 'Bakara 247', nl: 'de kennis', tr: 'ilim' },
    { yazi: 'ا{لْ}حَقُّ', ses: '2-26-19', kaynak: 'Bakara 26', nl: 'de waarheid', tr: 'hak, gerçek' },
    { yazi: 'ا{لْ}بَحْرِ', ses: '2-164-13', kaynak: 'Bakara 164', nl: 'de zee', tr: 'deniz' },
    { yazi: 'ا{لْ}یَوْمَ', ses: '2-249-42', kaynak: 'Bakara 249', nl: 'vandaag', tr: 'bugün' },
    { yazi: 'ا{لْ}جَنَّةِ', ses: '2-221-37', kaynak: 'Bakara 221', nl: 'het paradijs', tr: 'cennet' },
    { yazi: 'ا{ل}نَّاسِ', ses: '2-8-2', kaynak: 'Bakara 8', nl: 'de mensen', tr: 'insanlar' },
    { yazi: 'ا{ل}صَّلٰوةَ', ses: '2-3-5', kaynak: 'Bakara 3', nl: 'het gebed', tr: 'namaz' },
    { yazi: 'ا{ل}دُّنْیَا', ses: '2-86-5', kaynak: 'Bakara 86', nl: 'de wereld', tr: 'dünya' },
    { yazi: 'ا{ل}شَّمْسَ', ses: '6-78-3', kaynak: 'En’âm 78', nl: 'de zon', tr: 'güneş' },
    { yazi: 'ا{ل}رَّسُولُ', ses: '2-143-10', kaynak: 'Bakara 143', nl: 'de Profeet', tr: 'Peygamber' },
    { yazi: 'ا{ل}ذِّكْرِ', ses: '16-43-12', kaynak: 'Nahl 43', nl: 'de herinnering', tr: 'zikir, kitap' }
  ],
});

// 11. ders: zamir ve Lafzatullah. grup: uzun (zamir uzatılır), kisa (önceki harf sakin, uzatılmaz), kalin / ince (Lafzatullah)
DERS.elifbaDersEkle({
  id: 'zamir',
  kelimeler: [
    { yazi: 'بِ{هٖ}', ses: '2-22-13', kaynak: 'Bakara 22', nl: 'daarmee', tr: 'onunla', grup: 'uzun' },
    { yazi: 'رَبِّ{هٖ}', ses: '2-37-4', kaynak: 'Bakara 37', nl: 'zijn Heer', tr: 'Rabbi', grup: 'uzun' },
    { yazi: 'لَ{هُ}', ses: '2-255-15', kaynak: 'Bakara 255', nl: 'van Hem', tr: 'O’nundur', grup: 'uzun' },
    { yazi: 'اَنَّ{هُ}', ses: '3-18-3', kaynak: 'Âl-i İmrân 18', nl: 'dat Hij', tr: 'O’nun', grup: 'uzun' },
    { yazi: 'عَلَیْ{هِ}', ses: '2-158-16', kaynak: 'Bakara 158', nl: 'voor hem', tr: 'ona', grup: 'kisa' },
    { yazi: 'مِنْ{هُ}', ses: '2-60-12', kaynak: 'Bakara 60', nl: 'eruit', tr: 'ondan', grup: 'kisa' },
    { yazi: 'اَل{لّٰ}هُ', ses: '2-255-1', kaynak: 'Bakara 255', nl: 'Allah', tr: 'Allah', grup: 'kalin' },
    { yazi: 'وَال{لّٰ}هُ', ses: '2-19-18', kaynak: 'Bakara 19', nl: 'en Allah', tr: 'Allah ise', grup: 'kalin' },
    { yazi: 'فَال{لّٰ}هُ', ses: '2-113-25', kaynak: 'Bakara 113', nl: 'dan Allah', tr: 'Allah ise', grup: 'kalin' },
    { yazi: 'تَال{لّٰ}هِ', ses: '12-73-2', kaynak: 'Yûsuf 73', nl: 'bij Allah', tr: 'Allah’a andolsun', grup: 'kalin' },
    { yazi: 'ال{لّٰ}هُمَّ', ses: '3-26-2', kaynak: 'Âl-i İmrân 26', nl: 'o Allah', tr: 'Allah’ım', grup: 'kalin' },
    { yazi: 'لِ{لّٰ}هِ', ses: '1-2-2', kaynak: 'Fâtiha 2', nl: 'voor Allah', tr: 'Allah’a', grup: 'ince' },
    { yazi: 'بِال{لّٰ}هِ', ses: '2-8-6', kaynak: 'Bakara 8', nl: 'in Allah', tr: 'Allah’a', grup: 'ince' },
    { yazi: 'وَلِ{لّٰ}هِ', ses: '2-115-1', kaynak: 'Bakara 115', nl: 'van Allah', tr: 'Allah’ındır', grup: 'ince' },
    { yazi: 'فَلِ{لّٰ}هِ', ses: '13-42-6', kaynak: 'Ra’d 42', nl: 'van Allah', tr: 'Allah’ındır', grup: 'ince' },
    { yazi: 'اَبِال{لّٰ}هِ', ses: '9-65-10', kaynak: 'Tevbe 65', nl: 'met Allah?', tr: 'Allah ile mi?', grup: 'ince' }
  ],
});

// 12. ders: hurûf-ı mukattaa. Harflerin adı okunur; ٓ olan harf 4 elif, ٰ olan 1 elif uzatılır.
DERS.elifbaDersEkle({
  id: 'mukattaa',
  kelimeler: [
    { yazi: 'الٓمٓ', ses: '2-1-1', kaynak: 'Bakara 1' },
    { yazi: 'یٰسٓ', ses: '36-1-1', kaynak: 'Yâsîn 1' },
    { yazi: 'طٰهٰ', ses: '20-1-1', kaynak: 'Tâhâ 1' },
    { yazi: 'حٰمٓ', ses: '40-1-1', kaynak: 'Mü’min 1' },
    { yazi: 'صٓ', ses: '38-1-1', kaynak: 'Sâd 1' },
    { yazi: 'قٓ', ses: '50-1-1', kaynak: 'Kâf 1' },
    { yazi: 'نٓ', ses: '68-1-1', kaynak: 'Kalem 1' },
    { yazi: 'كٓهٰیٰعٓصٓ', ses: '19-1-1', kaynak: 'Meryem 1' },
    { yazi: 'طٰسٓمٓ', ses: '26-1-1', kaynak: 'Şuarâ 1' },
    { yazi: 'الٓرٰ', ses: '10-1-1', kaynak: 'Yûnus 1' },
    { yazi: 'طٰسٓ', ses: '27-1-1', kaynak: 'Neml 1' },
    { yazi: 'عٓسٓقٓ', ses: '42-2-1', kaynak: 'Şûrâ 2' }
  ],
});

// 13. ders: Fâtiha. Âyet âyet, kelime kelime (Diyanet yazımı). Mealler bizim çevirimizdir.
DERS.elifbaDersEkle({
  id: 'fatiha',
  ayetler: [
    { nl: 'In de naam van Allah, de Barmhartige, de Genadevolle.', tr: 'Rahmân ve Rahîm olan Allah’ın adıyla.', kelimeler: [{ yazi: 'بِسْمِ', ses: '1-1-1' }, { yazi: 'اللّٰهِ', ses: '1-1-2' }, { yazi: 'الرَّحْمٰنِ', ses: '1-1-3' }, { yazi: 'الرَّحٖیمِ', ses: '1-1-4' }] },
    { nl: 'Alle lof is voor Allah, de Heer van de werelden.', tr: 'Hamd, âlemlerin Rabbi Allah’a mahsustur.', kelimeler: [{ yazi: 'اَلْحَمْدُ', ses: '1-2-1' }, { yazi: 'لِلّٰهِ', ses: '1-2-2' }, { yazi: 'رَبِّ', ses: '1-2-3' }, { yazi: 'الْعَالَمٖینَ', ses: '1-2-4' }] },
    { nl: 'De Barmhartige, de Genadevolle.', tr: 'O, Rahmân’dır, Rahîm’dir.', kelimeler: [{ yazi: 'اَلرَّحْمٰنِ', ses: '1-3-1' }, { yazi: 'الرَّحٖیمِ', ses: '1-3-2' }] },
    { nl: 'Heer van de Dag des Oordeels.', tr: 'Din gününün sahibidir.', kelimeler: [{ yazi: 'مَالِكِ', ses: '1-4-1' }, { yazi: 'یَوْمِ', ses: '1-4-2' }, { yazi: 'الدّٖینِ', ses: '1-4-3' }] },
    { nl: 'U alleen aanbidden wij, en U alleen vragen wij om hulp.', tr: 'Yalnız sana kulluk eder, yalnız senden yardım dileriz.', kelimeler: [{ yazi: 'اِیَّاكَ', ses: '1-5-1' }, { yazi: 'نَعْبُدُ', ses: '1-5-2' }, { yazi: 'وَاِیَّاكَ', ses: '1-5-3' }, { yazi: 'نَسْتَعٖینُ', ses: '1-5-4' }] },
    { nl: 'Leid ons op het rechte pad,', tr: 'Bizi doğru yola ilet,', kelimeler: [{ yazi: 'اِهْدِنَا', ses: '1-6-1' }, { yazi: 'الصِّرَاطَ', ses: '1-6-2' }, { yazi: 'الْمُسْتَقٖیمَ', ses: '1-6-3' }] },
    { nl: 'het pad van hen aan wie U gunsten gaf, niet van hen op wie toorn rust, en niet van de dwalenden.', tr: 'nimet verdiklerinin yoluna; gazaba uğrayanların ve sapıtanların yoluna değil.', kelimeler: [{ yazi: 'صِرَاطَ', ses: '1-7-1' }, { yazi: 'الَّذٖینَ', ses: '1-7-2' }, { yazi: 'اَنْعَمْتَ', ses: '1-7-3' }, { yazi: 'عَلَیْهِمْ', ses: '1-7-4' }, { yazi: 'غَیْرِ', ses: '1-7-5' }, { yazi: 'الْمَغْضُوبِ', ses: '1-7-6' }, { yazi: 'عَلَیْهِمْ', ses: '1-7-7' }, { yazi: 'وَلَا', ses: '1-7-8' }, { yazi: 'الضَّٓالّٖینَ', ses: '1-7-9' }] }
  ],
});
