"""Tecvid kurallarını tam harekeli Diyanet metninden bulur.

bul(metin) -> [(baş, son, kod)]  (karakter aralıkları, üst üste binmez)
Kodlar (js/dersler.js içindeki KT ile aynı):
  t tabiî  s muttasıl  f munfasıl  l lâzım  a ârız  n lîn
  g gunne (şeddeli nun/mim)  m idgâm-ı maal gunne  p idgâm-ı misleyn (mim)
  i ihfâ  d dudak ihfâsı  b iklâb
  k kalkale (suğrâ)  K kalkale (kübrâ)
  r idgâm-ı bilâ gunne  e idgâm-ı şemsiyye  y diğer idgâmlar (misleyn, mütecâniseyn, mütekāribeyn)
Âyet sonunda ve vakf-ı lâzımda (mim) durulur sayılır; diğer duraklarda devam edilir sayılır.
"""
import unicodedata

USTUN, OTRE, ESRE, SEDDE, CEZM, MED = '\u064e', '\u064f', '\u0650', '\u0651', '\u0652', '\u0653'
TENVIN = '\u064b\u064c\u064d'
CEKER, UZUN_ESRE, HEMZE_UST = '\u0670', '\u0656', '\u0654'
KASR, UZAT = '\u08d1', '\u08d2'            # kasr: kısa oku (uzatma); med: uzat
HAREKE = USTUN + OTRE + ESRE + TENVIN + CEKER + UZUN_ESRE + '\u06ea'
VAKF_LAZIM, SEKTE = '\u06d8', '\u06dc'
YE = 'یىي'
IHFA = set('تثجدذزسشصضطظفقك')
KALKALE = set('قطبجد')
MUTECANIS = {('د', 'ت'), ('ت', 'د'), ('ت', 'ط'), ('ط', 'ت'), ('ذ', 'ظ'), ('ث', 'ذ'), ('ب', 'م'), ('ل', 'ر'), ('ق', 'ك')}


class Harf:
    __slots__ = ('h', 'i', 'b', 's', 'k')

    def __init__(self, h, b, k):
        self.h, self.b, self.s, self.i, self.k = h, b, b + 1, '', k

    def var(self, isaretler):
        return any(c in self.i for c in isaretler)


def harfler(t):
    l, kelime = [], 0
    for n, c in enumerate(t):
        if c == ' ':
            kelime += 1
        elif unicodedata.category(c) == 'Mn':
            l[-1].i += c
            l[-1].s = n + 1
        elif c == '\u200c':
            l[-1].s = n + 1
        else:
            l.append(Harf(c, n, kelime))
    return l


def hemze(x):
    return x.h in 'ءأإؤئ' or HEMZE_UST in x.i or (x.h == 'ا' and x.var(HAREKE + CEZM))


def yalin(x):                                  # üstünde okunuş işareti olmayan harf
    return not x.var(HAREKE + CEZM + SEDDE + MED + KASR + UZAT)


def bul(t):
    H = harfler(t)
    n = len(H)
    kod = [None] * n

    def boya(i, j, k, ustune=False):
        for x in range(i, j):
            if ustune or kod[x] is None:
                kod[x] = k

    def son_mu(i):                             # i. harften sonra durulur mu (arada yalın harf olabilir)
        j = i + 1
        while j < n and H[j].k == H[i].k:
            if not yalin(H[j]):
                return False
            j += 1
        return j == n or any(VAKF_LAZIM in H[x].i for x in range(i, j))

    def vasl(i):                               # kelime başındaki okunmayan elif
        return i < n and H[i].h == 'ا' and yalin(H[i]) and (i == 0 or H[i - 1].k != H[i].k)

    def sonraki(i):                            # okunan sonraki harf (tenvin elifi ve yalın harfler atlanır), duraktan öteye geçmez
        if son_mu(i):
            return None
        j = i + 1
        while j < n and H[j].k == H[i].k and H[j].h in 'ا' + YE and yalin(H[j]) and H[i].var(TENVIN):
            j += 1
        return j if j < n else None

    # Lafzatullah: harfleri bölünmez
    allah = set()
    for i in range(n - 2):
        if H[i].h == 'ل' and H[i + 1].h == 'ل' and H[i + 1].var(SEDDE) and CEKER in H[i + 1].i and H[i + 2].h == 'ه' and H[i].k == H[i + 2].k \
                and (i + 3 == n or H[i + 3].k != H[i].k or H[i + 3].h == 'م'):
            allah.update((i, i + 1, i + 2))

    # ---- Medler ----
    uzun = [None] * n                          # i: uzatılan harf -> uzatma harfinden sonraki harfin sırası
    for i, x in enumerate(H):
        if x.h == '\u0640' and not x.i:
            continue
        ic = [y for y in (H[i + 1:i + 3]) if y.k == x.k]
        if MED in x.i and not x.var(HAREKE):   # hurûf-ı mukattaa: الٓمٓ
            boya(i, i + 1, 'l')
            continue
        if KASR in x.i:
            continue
        j = None
        if CEKER in x.i or UZUN_ESRE in x.i or '\u06ea' in x.i:
            j = i + 1
            if ic and yalin(ic[0]) and (ic[0].h in (YE if x.var(UZUN_ESRE + '\u06ea') else YE + 'و')):
                j = i + 2
            elif ic and CEKER in x.i and x.h != 'ا' and ic[0].h == 'ا' and yalin(ic[0]):
                j = i + 2
        elif UZAT in x.i:
            j = i + 1
        elif ic and x.var(USTUN) and ic[0].h == 'ا' and yalin(ic[0]):
            y = ic[1] if len(ic) > 1 else None
            if MED in x.i or not (y and (y.var(CEZM + SEDDE) or (y.h == 'ل' and yalin(y)))):
                j = i + 2
        elif ic and x.var(OTRE) and ic[0].h == 'و' and (yalin(ic[0]) or (UZAT in ic[0].i and not ic[0].var(HAREKE + CEZM + SEDDE))):
            j = i + 2
        elif ic and x.var(ESRE) and ic[0].h in YE and yalin(ic[0]):
            j = i + 2
        elif MED in x.i:
            j = i + 1
        elif x.h == 'ه' and x.var(OTRE) and i and not ic and not H[i - 1].var(CEZM) and H[i - 1].var(USTUN + OTRE + ESRE) and H[i - 1].k == x.k \
                and i + 1 < n and not vasl(i + 1) and not son_mu(i):
            kelime = ''.join(y.h for y in H if y.k == x.k)
            if kelime not in ('نفقه', 'فواكه') and not (kelime == 'یرضه'):
                j = i + 1                       # zamir: لَهُ (uzatılır, mushafta işareti yoktur)
        if j is None:
            continue
        k = j                                   # okunan sonraki harf
        ayni = k < n and H[k].k == x.k
        if ayni and H[k].h == 'ا' and yalin(H[k]):     # قَالُوا: çoğul elifi okunmaz
            k += 1
            ayni = k < n and H[k].k == x.k
        if not ayni and vasl(k) and not son_mu(i):     # فِي الدِّينِ: uzatılmaz
            continue
        uzun[i] = (j, k, ayni)

    for i, u in enumerate(uzun):
        if not u:
            continue
        j, k, ayni = u
        x = H[i]
        if MED in x.i:
            if k < n and ayni and (hemze(H[k])):
                tam = ''.join(y.h for y in H if y.k == x.k)
                # هٰٓؤُلَاءِ ve يَٓا: bitişik yazılır ama iki kelimedir
                kod_ = 'f' if (x.h == 'ه' and H[k].h == 'ؤ') or (x.h in YE and H[k].h == 'ا' and (H[k + 1:k + 2] and H[k + 1].h in YE)) else 's'
            elif k < n and ayni and H[k].var(SEDDE + CEZM):
                kod_ = 'l'
            elif k < n and not ayni and hemze(H[k]):
                kod_ = 'f'
            else:
                kod_ = 'l' if ayni else 'f'
            boya(i, j, kod_)
            continue
        if ayni and not H[k].var(TENVIN[0]) and son_mu(k) and H[k].var(HAREKE) and not uzun[k]:
            if i in allah:
                boya(i - 1, i + 1, 'a')
            boya(i, j, 'a')                     # medd-i ârız
            continue
        if i in allah:
            continue
        boya(i + 1 if j > i + 1 else i, j, 't')
    for i in range(n - 2):                      # medd-i lîn
        x, y, z = H[i:i + 3]
        if x.k == y.k == z.k and x.var(USTUN) and y.h in YE + 'و' and CEZM in y.i and z.var(HAREKE) and TENVIN[0] not in z.i and son_mu(i + 2) and not uzun[i + 2]:
            boya(i, i + 2, 'n')

    # ---- Nun, mim, idgâmlar, kalkale (medlerden önce gelir) ----
    for i, x in enumerate(H):
        if SEKTE in x.i:
            continue
        j = sonraki(i)
        y = H[j] if j is not None else None
        ayri = y is not None and y.k != x.k
        hedef = j is not None and j not in allah and not (y.h == 'ل' and j + 1 in allah)
        if y is not None and (x.var(TENVIN) or (x.h == 'ن' and CEZM in x.i)) and not (y.h == 'ا'):
            bas, son = i, i + 1
            while son < n and H[son].k == x.k and x.var(TENVIN):
                son += 1
            nun = None
            if y.h in YE + 'نمو' and not (y.h in YE and hemze(y)):
                nun = 'm' if ayri else None
            elif y.h in 'لر':
                nun = 'r' if ayri else None
            elif y.h == 'ب':
                nun = 'b'
            elif y.h in IHFA:
                nun = 'i'
            if nun:
                boya(bas, son, nun, True)
                if nun == 'm' and hedef:          # bilâ gunnede ikinci harf normal okunur, renklenmez
                    boya(j, j + 1, nun, True)
                continue
        if x.h == 'م' and CEZM in x.i and y is not None and y.h in 'مب':
            boya(i, i + 1, 'p' if y.h == 'م' else 'd', True)
            if y.h == 'م':
                boya(j, j + 1, 'p', True)
            continue
        if x.h in 'نم' and SEDDE in x.i and kod[i] not in ('m', 'p'):
            boya(i, i + 1, 'g', True)
            continue
        if CEZM in x.i and y is not None and x.h not in 'نم' and not hemze(x) and (x.h == y.h or (x.h, y.h) in MUTECANIS) and not (x.h == y.h and SEDDE in y.i):
            boya(i, i + 1, 'y', True)
            continue
        if x.h in KALKALE and CEZM in x.i:
            boya(i, i + 1, 'K' if son_mu(i) else 'k', True)
            continue
        if x.h in KALKALE and son_mu(i) and x.var(HAREKE) and not x.var(TENVIN[0]) and not uzun[i]:
            boya(i, i + 1, 'K', True)
            continue
        if x.h == 'ل' and yalin(x) and i not in allah and i + 1 < n and H[i + 1].k == x.k and SEDDE in H[i + 1].i:
            boya(i, i + 1, 'e', True)

    # ---- Lâm-elif tek harf gibi çizilir: ortasından bölünmez ----
    for i in range(n - 1):
        if H[i].h == 'ل' and H[i + 1].h in 'اأإ' and H[i].k == H[i + 1].k and kod[i] != kod[i + 1]:
            if kod[i] is None or (kod[i] in 'mpry' and kod[i + 1]):      # med, idgâmın ikinci harfinden önemlidir
                kod[i] = kod[i + 1]
            else:
                kod[i + 1] = kod[i]

    s, i = [], 0
    while i < n:
        j = i + 1
        while j < n and kod[j] == kod[i] and H[j].k == H[i].k:
            j += 1
        if kod[i]:
            s.append((H[i].b, H[j - 1].s, kod[i]))
        i = j
    return s


def sikistir(s):
    """(baş, son, kod) listesi -> '3,2t1,4m': öncekinin sonundan uzaklık, uzunluk, kod"""
    o, son = '', 0
    for b, e, k in s:
        o += '%d,%d%s' % (b - son, e - b, k)
        son = e
    return o
