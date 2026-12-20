"""Kur'an okuma sayfasının verisini hazırlar: kuran/cuz-01.json … cuz-30.json ve kuran/dizin.js

Kaynak: github.com/alperenugus/Kuran (CC BY 4.0), Diyanet mushafının yazımı ve basılı sayfa numaraları.
Kullanım: git clone --depth 1 https://github.com/alperenugus/Kuran /tmp/kuran
          python3 araclar/kuran/hazirla.py /tmp/kuran/kuran.json kuran
"""
import json, sys
from tecvid import bul, sikistir
kaynak, hedef = sys.argv[1], sys.argv[2]
K = json.load(open(kaynak, encoding='utf-8'))
cuz = {}
toplam = 0
for s in K['surahs']:
    assert len(s['ayahs']) == s['ayah_count']
    for a in s['ayahs']:
        p = a['printed_page']
        j = min(30, (p - 1) // 20 + 1)
        assert j == a['juz'], (s['number'], a['ayah'])      # her cüz sayfa başında başlar
        # [sûre, âyet, metin, secde mi, tecvid: '3,2t1,4m' = öncekinin sonundan uzaklık, uzunluk, kural kodu]
        satir = [s['number'], a['ayah'], a['text_unicode'], 1 if a['sajda'] else 0, sikistir(bul(a['text_unicode']))]
        cuz.setdefault(j, {}).setdefault(str(p), []).append(satir)
        toplam += 1
assert toplam == 6236 and sum(len(v) for v in cuz.values()) == 604
for j, v in cuz.items():
    json.dump(v, open('%s/cuz-%02d.json' % (hedef, j), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
sureler = [[s['name_turkish'], s['name_arabic_unicode'], s['ayah_count'], s['ayahs'][0]['printed_page'], 1 if s['besmele'] else 0] for s in K['surahs']]
with open(hedef + '/dizin.js', 'w', encoding='utf-8') as f:
    f.write("// Sûre listesi: [ad, Arapça adı, âyet sayısı, Diyanet mushafında başladığı sayfa, besmele]. araclar/kuran/hazirla.py yazar, elle değiştirme.\n")
    f.write('window.KURAN_DIZIN = ' + json.dumps(sureler, ensure_ascii=False).replace('], [', '],\n  [') + ';\n')
    f.write('window.KURAN_DIZIN.besmele = ' + json.dumps(K['surahs'][0]['ayahs'][0]['text_unicode'], ensure_ascii=False) + ';\n')
print(toplam, 'âyet,', sum(len(v) for v in cuz.values()), 'sayfa')
