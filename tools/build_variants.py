"""Build colour / volume variant groups for a Horoshop export (B2B or main site).
usage: python3 build.py export.pkl out.json"""
import pandas as pd, re, json, sys, collections, os
src, out = sys.argv[1], sys.argv[2]
s = pd.read_pickle(src)
C = {c: c for c in s.columns}
def col(*names):
    for n in names:
        if n in s.columns: return n
A = col('Артикул'); P = col('Батьківський артикул', 'Родительский артикул')
NU = col('Назва (UA)', 'Название (UA)'); NR = col('Назва (RU)', 'Название (RU)')
L = col('Посилання', 'Ссылка'); F = col('Фото'); SZ = col('Розмір'); AV = col('Наявність', 'Наличие'); SEC = col('Розділ', 'Раздел')
VIS = col('Відображати', 'Отображать')
if VIS: s = s[s[VIS].astype(str).isin(['Да', 'Так', '1', 'True'])]

COLORS_UA = r'матов\w*|перламутров\w*|пісочн\w*|cір\w*|красн\w*|серебрист\w*|карбон\w*|black|yellow|orange|white|red|blue|green|grey|чорн\w*|біл\w*|сір\w*|червон\w*|син\w*|зелен\w*|жовт\w*|помаранчев\w*|хакі|золот\w*|срібн\w*|графітов\w*|коричнев\w*|бежев\w*|рожев\w*|фіолетов\w*|бірюзов\w*|неонов\w*|флуо\w*|бордов\w*|оливков\w*|блакитн\w*|хром\w*|прозор\w*|затемнен\w*|дзеркальн\w*|ірідіум|іридієв\w*|ірідієв\w*|затеменен\w*|тонуванн\w*|легк\w*|сріблят\w*|сріблист\w*|clear|темн\w*|світл\w*|фотохромн\w*|камуфляж\w*|мультиколор|кольоров\w*|титан\w*|бронзов\w*|димчаст\w*|антрацит\w*'
COLORS_RU = r'матов\w*|перламутров\w*|песочн\w*|карбон\w*|black|yellow|orange|white|red|blue|green|grey|черн\w*|бел\w*|сер\w*|cер\w*|красн\w*|син\w*|зелен\w*|желт\w*|оранжев\w*|хаки|золот\w*|серебр\w*|графитов\w*|коричнев\w*|бежев\w*|розов\w*|фиолетов\w*|бирюзов\w*|неонов\w*|флуо\w*|бордов\w*|оливков\w*|голуб\w*|хром\w*|прозрачн\w*|затемнен\w*|зеркальн\w*|иридиум|иридиев\w*|затеменен\w*|тонировк\w*|легк\w*|серебрист\w*|clear|темн\w*|светл\w*|фотохромн\w*|камуфляж\w*|мультиколор|цветн\w*|титан\w*|бронзов\w*|дымчат\w*|антрацит\w*'
def split_color(name, rx):
    """'Мотошолом X Goliath матовий чорний/сірий' -> ('Мотошолом X Goliath', 'матовий чорний/сірий')"""
    w = name.split(' ')
    i = len(w)
    while i > 1 and re.fullmatch(r'(?:(?:%s)(?:[/-](?:%s))*|/|і|и|та)[,]?' % (rx, rx), w[i - 1], re.I):
        i -= 1
    return ' '.join(w[:i]).strip(' ,'), ' '.join(w[i:]).strip(' ,')
def norm(b):
    b = b.lower().replace(' із ', ' з ').replace('шолому', 'шолома').replace('детские', 'дитячі').replace('mtgenesis', 'mt genesis').replace('темне', '').replace('(aaa)', '')
    b = re.sub(r'\bv-28[bвсc]\b', 'v-28', b)
    b = re.sub(r'\bv-28 thunder 4 sv', 'v-28 thunder 4 sv', b)
    return re.sub(r'\s+', ' ', b).strip()
def split_vol(name):
    m = re.search(r'\s*\(?(\d+(?:[.,]\d+)?)\s*(л|мл|гр|г|кг|l|ml)\)?\s*$', name, re.I)
    if not m: return None
    return name[:m.start()].strip(), m.group(1) + ' ' + m.group(2)
def strip_size(n): return re.sub(r',\s*[\w()./ -]{1,24}$', '', n).strip() if re.search(r',\s*((XXS|XS|S|M|L|XL|XXL|\d?XL)(-(XXS|XS|S|M|L|XL|XXL|\d?XL))?|\d{2}(/\d{2})?|[\d.]+\s*\([A-Z0-9]+\)|(XXS|XS|S|M|L|XL|XXL)\s*\([^)]*\))\s*$', n) else n.strip()
def path(u): return re.sub(r'^https?://[^/]+', '', str(u))
def avail(v): return 0 if not str(v).startswith(('Немає', 'Нет')) else 1

# one entry per parent (colourway / item)
items = {}
for par, g in s.groupby(P, sort=False):
    r0 = g.iloc[0]
    ua, ru = strip_size(str(r0[NU])), strip_size(str(r0[NR]))
    sizes = {}
    slugs = [path(u).strip('/') for u in g[L]]
    pre = os.path.commonprefix(slugs) if len(slugs) > 1 else ''
    pre = pre[:pre.rfind('-') + 1] if '-' in pre else ''
    for (_, r), sl in zip(g.iterrows(), slugs):
        sz = str(r[SZ]).upper().replace('2XL', 'XXL').strip() if SZ and pd.notna(r[SZ]) else ''
        if not sz and len(slugs) > 1:  # size only in the link: …-trailer-chorna-xxl/ → XXL
            sz = sl[len(pre):].upper()
        if not sz:  # single row: size from the end of the link «…-synii-xl/»
            m2 = re.search(r'-(\d*x*[sml]|\d?xl|\d{2}(?:-\d{2})?|[a-z0-9]+-\d+-\d+-rokiv|\d{1,2}-[a-z0-9]+)$', sl)
            sz = m2.group(1).upper() if m2 else ''
        m3 = re.match(r'(\d*X*[SML]|\d?XL|\d+(?:[-/]\d+)?)(?=[- (]|$)', sz)
        if m3: sz = m3.group(1).replace('-', '/')
        sizes[sz or '-'] = [path(r[L]), avail(r[AV])]
    ph = g[F].dropna() if F else []
    img = path(str(ph.iloc[0]).split(';')[0].split(',')[0].strip()) if len(ph) else ''
    items[par] = dict(ua=ua, ru=ru, img=img, sizes=sizes, sec=str(r0[SEC]))

groups = []
# 1) volume groups (oils, fluids): same name without «(1л)/(4л)»
vg = collections.defaultdict(list)
for k, it in items.items():
    v = split_vol(it['ua']); vr = split_vol(it['ru'])
    if v and vr: vg[v[0].lower()].append((k, v[1], vr[1]))
for key, lst in vg.items():
    if len(lst) < 2: continue
    def vnum(x):
        n = float(x[1].split()[0].replace(',', '.')); u = x[1].split()[1].lower()
        return n * (1000 if u in ('л', 'l', 'кг') else 1)
    lst.sort(key=vnum)
    groups.append(dict(kind='vol', v=[dict(ua=ua_v, ru=ru_v, img=items[k]['img'], sizes=items[k]['sizes']) for k, ua_v, ru_v in lst]))
    for k, _, _ in lst: items[k]['used'] = 1
# 2) colour groups: same name without colour words; graphic names (Latin words) merged into the plain model
cg = collections.defaultdict(list)
for k, it in items.items():
    if it.get('used'): continue
    base, c = split_color(it['ua'], COLORS_UA); baser, cr = split_color(it['ru'], COLORS_RU)
    if not c: continue
    LAT = str.maketrans('СсіоаеРрКкМТНВХх', 'CcioaePpKkMTHBXx')
    base = ' '.join(w.translate(LAT) if re.search(r'[A-Za-z]', w) else w for w in base.split(' '))
    base = re.sub(r'\b(\w+) \1\b', r'\1', base.replace('детские', 'дитячі'))
    it['base'], it['c'], it['cr'] = base, c, cr
    cg[norm(base)].append(k)
CODE = re.compile(r"\s+(?:pure\s*)?(?:[a-cс]\d{1,2}|20\d\d)$", re.I)
def root(b):
    while True:
        r = CODE.sub('', b)
        if r == b: break
        b = r
    return re.sub(r'\s+pure$', '', b)
roots = {}
for b in list(cg):
    r = root(b)
    if r != b:
        roots.setdefault(r, []).append(b)
# merge «Pure A1» / codes into the model root
for r, bs in roots.items():
    tgt = cg.setdefault(r, [])
    for b in bs:
        for k in cg[b]:
            it = items[k]; extra = it['base'][len(r):].strip()
            extra = re.sub(r'(?i)^pure\s*|\s*\b[a-cс]\d{1,2}$|\s*\b20\d\d$', '', extra).strip()
            extra = re.sub(r'(?i)^pure$', '', extra).strip()
            if extra:
                it['c'] = extra + ' ' + it['c']; it['cr'] = extra + ' ' + it['cr']
        tgt += cg.pop(b)
# «… Goliath Raptor» → «… Goliath»: the longest existing model that is a prefix, extra words Latin
for b in sorted(list(cg), key=len, reverse=True):
    if b not in cg: continue
    cands = [a for a in cg if a != b and b.startswith(a + ' ') and re.fullmatch(r"[a-z0-9 .'&-]+", b[len(a) + 1:]) and not re.match(r"(sv|r|s|evo|pro|youth|kid|lady|air|\d)\b", b[len(a) + 1:])]
    if not cands: continue
    a = max(cands, key=len)
    for k in cg[b]:
        it = items[k]; extra = it['base'][len(a):].strip()
        extra = re.sub(r'\s*\b[A-CС]\d{1,2}$', '', extra).strip()
        it['c'] = extra + ' ' + it['c']; it['cr'] = extra + ' ' + it['cr']
    cg[a] += cg.pop(b)
cg = {k: v for k, v in cg.items() if v}
for key, ks in cg.items():
    if len(ks) < 2: continue
    def oc(k):
        c = items[k]['c']; plain = not re.search(r'[A-Za-z]', c)
        return (0 if plain else 1, 0 if c.startswith('матов') else 1, c)
    ks.sort(key=oc)
    label = 'tint' if 'Візор' in items[ks[0]]['ua'] or 'Візори' in items[ks[0]]['sec'] else 'color'
    dd = lambda t: re.sub(r'\b(\w+) \1\b', r'\1', t)
    vs, seen = [], {}
    for k in ks:
        it = items[k]; lab = dd(it['c']); key2 = lab.lower()
        if key2 in seen:  # same colour twice (e.g. «Street S A1» and «Street S Pure A1») → one swatch, sizes merged
            for sz, v in it['sizes'].items(): seen[key2]['sizes'].setdefault(sz, v)
            seen[key2].setdefault('alias', []).extend(p[0] for p in it['sizes'].values())
            continue
        EN = {'black': ('чорний', 'черный'), 'yellow': ('жовтий', 'желтый'), 'orange': ('помаранчевий', 'оранжевый'), 'white': ('білий', 'белый'),
              'red': ('червоний', 'красный'), 'blue': ('синій', 'синий'), 'green': ('зелений', 'зеленый'), 'grey': ('сірий', 'серый')}
        lab_ru = dd(it['cr'])
        lab = re.sub(r'\b(%s)\b' % '|'.join(EN), lambda m: EN[m.group(1).lower()][0], lab, flags=re.I)
        lab_ru = re.sub(r'\b(%s)\b' % '|'.join(EN), lambda m: EN[m.group(1).lower()][1], lab_ru, flags=re.I)
        seen[key2] = dict(ua=lab, ru=lab_ru, img=it['img'], sizes=dict(it['sizes']))
        vs.append(seen[key2])
    if len(vs) < 2: continue
    groups.append(dict(kind=label, v=vs))
json.dump(groups, open(out, 'w'), ensure_ascii=False, separators=(',', ':'))
cnt = collections.Counter(g['kind'] for g in groups)
print('groups', dict(cnt), 'variants', sum(len(g['v']) for g in groups))
