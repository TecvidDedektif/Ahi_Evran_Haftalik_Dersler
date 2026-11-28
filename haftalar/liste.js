/* ============================================================
   Yaş grupları ve haftaların sırası (eskiden yeniye).
   Gruplar Hollanda Diyanet Vakfı eğitim portalındaki gibi: 7–9, 10–12, 13–15 yaş.
   Yeni hafta: haftalar/ klasörüne dosyasını ekle, adını grubunun listesine yaz.
     13–15:  'hafta-13'          (dosya: haftalar/hafta-13.js)
     7–9:    '7-9-hafta-13'      (dosya: haftalar/7-9-hafta-13.js)
     10–12:  '10-12-hafta-13'    (dosya: haftalar/10-12-hafta-13.js)
   Kur'an ve ezber planı 7–15 yaş için ortak: küçüklerin haftası bu konuları
   13–15'in aynı haftasından alır (hafta dosyasında ortak: {...}).
   Ana sayfada çocuk grubunu bir kez seçer; en yeni hafta en üstte görünür.
   ============================================================ */

DERS.gruplar([
  { id: '7-9', ad: { nl: '7–9 jaar', tr: '7–9 yaş' }, haftalar: [
    '7-9-hafta-12',
  ] },
  { id: '10-12', ad: { nl: '10–12 jaar', tr: '10–12 yaş' }, haftalar: [
  ] },
  { id: '13-15', ad: { nl: '13–15 jaar', tr: '13–15 yaş' }, haftalar: [
    'hafta-10',
    'hafta-11',
    'hafta-12',
  ] },
]);
