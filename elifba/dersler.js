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
