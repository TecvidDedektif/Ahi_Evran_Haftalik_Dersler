# Sitedeki tek kelime seslerini (sûre-âyet-kelime) Quran.com kelime listesiyle karşılaştırır.
# Ses dosyasının numarası kelimenin sırasıdır (position); audio_url alanındaki numara bazen kayık, ona güvenme.
# Çalıştır: python3 araclar/ses/kelime_kontrol.py  (q/ klasörüne âyetleri indirir)
import re, json, subprocess, os, sys
os.makedirs('q', exist_ok=True)
R=os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..') + '/'
strip=lambda t: re.sub('[^\u0621-\u063a\u0641-\u064a]','',t.replace('ٱ','ا').replace('أ','ا').replace('إ','ا').replace('آ','ا').replace('ی','ي').replace('ى','ي').replace('ک','ك').replace('ۀ','ه').replace('ة','ه'))
def ayet(su,a):
    f='q/%s_%s.json'%(su,a)
    if not os.path.exists(f):
        subprocess.run(['curl','-sf','-m','30','-o',f,'https://api.qurancdn.com/api/qdc/verses/by_key/%s:%s?words=true&word_fields=text_uthmani'%(su,a)])
    return [x for x in json.load(open(f))['verse']['words'] if x['char_type_name']=='word']
cift=[]
# elifba
s=open(R+'elifba/dersler.js').read()
for yazi, ses in re.findall(r"yazi: '([^']+)', ses: '(\d+-\d+-\d+)'", s): cift.append(('elifba',yazi,ses))
# KELIME_SES 3 parçalı
t=open(R+'tecvid/sesler.js').read()
for yazi, ses in re.findall(r'"([^"]+)":\s*"(\d+-\d+-\d+)"', t): cift.append(('sesler',yazi,ses))
# hafta dosyaları ve diğerleri: ses: 'a-b-c'
import glob
for f in glob.glob(R+'haftalar/*.js')+glob.glob(R+'tecvid/*.js')+glob.glob(R+'ezber/*.js'):
    if f.endswith('sesler.js'): continue
    for yazi, ses in re.findall(r"yazi: '([^']+)'[^}]*?ses: '(\d+-\d+-\d+)'", open(f).read()): cift.append((os.path.basename(f),yazi,ses))
print(len(cift),'kelime')
yanlis=[]
for kaynak,yazi,ses in cift:
    su,a,w=map(int,ses.split('-'))
    try: ws=ayet(su,a)
    except Exception as e: print('HATA',ses,e); continue
    h=strip(yazi.replace('{','').replace('}',''))
    poz={x['position']:strip(x['text_uthmani']) for x in ws}
    if poz.get(w)==h: continue
    adaylar=[p for p,tx in poz.items() if tx==h]
    yanlis.append((kaynak,yazi,ses,poz.get(w),adaylar))
for y in yanlis: print(y)
print(len(yanlis),'yanlış')
json.dump(yanlis,open('yanlis.json','w'),ensure_ascii=False)
