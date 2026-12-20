/* ============================================================
   Sınıflar (Ahi Evran Camii)

   Her sınıfın kısa kodu (CS1), adı, hocası ve yaş grubu var.
   Ad, hoca adı ve "açık mı" yönetici sayfasından (#/yonetici) da değişir;
   orada yazılan sunucudaki bilgi buradakinin üstüne geçer.

   Veri:
     CS1 (Mecit Hoca'nın sınıfı) eskisi gibi kökte durur: ogrenciler/, haftalar/, ezberler/ ...
     Diğer sınıflar kendi klasöründe: siniflar/<KOD>/ogrenciler/, siniflar/<KOD>/haftalar/ ...
     Böylece hiçbir veri taşınmadı, CS1'in girişleri olduğu gibi çalışır.

   gunFark: haftalar cumartesi 13:00'te açılır; pazar sınıfı için 1 gün sonra açılır.
   grup:    haftalar/liste.js'teki yaş grubu ('10-15' ya da '7-9').
   cami:    ileride başka bir cami katılırsa diye; şimdilik tek cami.
   ============================================================ */

window.SINIF_AYAR = {
  cami: { id: 'ahi-evran', ad: 'Ahi Evran Camii' },
  kokSinif: 'CS1',            // verisi kökte duran sınıf
  siniflar: [
    { id: 'CS1', nl: 'Zaterdagochtend 1', tr: 'Cumartesi sabah 1', hoca: 'Mecit Hoca', grup: '10-15', gunFark: 0, acik: true },
    { id: 'CS2', nl: 'Zaterdagochtend 2', tr: 'Cumartesi sabah 2', hoca: '', grup: '10-15', gunFark: 0, acik: false },
    { id: 'PS1', nl: 'Zondagochtend 1', tr: 'Pazar sabah 1', hoca: '', grup: '10-15', gunFark: 1, acik: false },
    { id: 'PS2', nl: 'Zondagochtend 2', tr: 'Pazar sabah 2', hoca: '', grup: '10-15', gunFark: 1, acik: false },
  ],
};
