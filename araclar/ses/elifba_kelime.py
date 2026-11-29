# Elif-Ba derslerinin (Hece okuma, Cezm …) örnek kelimeleri: Quran.com'un kelime kelime kaydından,
# kes2.py'deki "tek kelime" yoluyla aynı biçimde (mono 64 kbps, aynı gürlük, tepe -1 dB, yumuşak açılış/kapanış).
#
#   python3 elifba_kelime.py ../../ses/kelime 96:2:1 105:1:4 …        (sûre:âyet:kelime)
#
# Kelime numarası, durak işaretleri sayılmadan âyetteki gerçek sırasıdır (wbw_indir.py'deki gibi).
# Âyet sonundaki kelimeler durarak okunur ("halak", "el-kâria"); harekesi tam duyulsun diye Elif-Ba'da
# âyetin ortasındaki kelimeler seçildi. Her satırda kaydın uçlarındaki gürlük yazar: "son" -8 dB'den yüksekse
# kayıt kesik bitiyor olabilir, o kelimenin başka bir geçişini seç.
import sys, os, subprocess, numpy as np
from analiz_ortak import ozellik
from kenar import sig, wbw_olc

# kes2.py'deki ayarların aynısı (kes2.py içe aktarılınca bütün kelimeleri baştan kestiği için buraya kopyalandı)
def acilis(db):  return 0.015 if db <= -30 else 0.04 if db <= -18 else 0.08
def kapanis(db): return 0.03 if db <= -30 else 0.08 if db <= -18 else 0.15
def yaz(kaynak, a, sure, cikis, fi, fo):
    s = sig(kaynak, a, sure)
    E, _ = ozellik(s); tepe = 20 * np.log10(np.abs(s).max() + 1e-9)
    ortalama = E[E > E.max() - 20].mean()
    kazanc = min(-15.0 - ortalama, -1.0 - tepe)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', '%.3f' % a, '-t', '%.3f' % sure, '-i', kaynak, '-ac', '1', '-ar', '44100',
                    '-af', 'volume=%.2fdB,afade=t=in:d=%.3f:curve=qsin,afade=t=out:st=%.3f:d=%.3f:curve=qsin' % (kazanc, fi, max(0, sure - fo), fo),
                    '-codec:a', 'libmp3lame', '-b:a', '64k', '-map_metadata', '-1', '-id3v2_version', '0', cikis], check=True)

cikis = sys.argv[1]
os.makedirs(cikis, exist_ok=True); os.makedirs('wbw', exist_ok=True)
for k in sys.argv[2:]:
    s, a, n = (int(x) for x in k.split(':'))
    w = 'wbw/%03d_%03d_%03d.mp3' % (s, a, n)
    if not os.path.exists(w) or os.path.getsize(w) < 2000:
        r = subprocess.run(['curl', '-s', '-o', w, '-w', '%{http_code}', 'https://audio.qurancdn.com/' + w], capture_output=True, text=True).stdout
        if r != '200': print(k, 'indirilemedi', r); continue
    wb, ws = wbw_olc(w)
    x = sig(w); E, _ = ozellik(x); tepe = E.max()
    taban = np.percentile(E, 3); esik = min(tepe - 25, max(tepe - 40, taban + 8))
    ses = np.where(E > esik)[0]
    bas = max(0, ses[0] * 0.01 - 0.03); son = min(len(E) * 0.01 + 0.015, (ses[-1] + 1) * 0.01 + 0.06)
    bE = float(E[ses[0]:ses[0] + 3].mean() - tepe) if ses[0] > 2 else float(E[:3].mean() - tepe)
    sE = ws if (ses[-1] + 1) * 0.01 + 0.06 >= len(E) * 0.01 else -40.0
    fi, fo = acilis(min(bE, -30) if ses[0] > 2 else bE), kapanis(sE)
    yaz(w, bas, son - bas, os.path.join(cikis, '%d-%d-%d.mp3' % (s, a, n)), fi, fo)
    print('%-9s %.2f s  baş %5.1f dB  son %5.1f dB%s' % (k, son - bas, wb, ws, '  ← SONU KESİK OLABİLİR' if ws > -8 else ''))
