"""Build colour / volume variant groups for a Horoshop export (B2B or main site).
usage: python3 build.py export.pkl out.json"""
import pandas as pd, re, json, sys, collections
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

COLORS_UA = r'матов\w*|чорн\w*|біл\w*|сір\w*|червон\w*|син\w*|зелен\w*|жовт\w*|помаранчев\w*|хакі|золот\w*|срібн\w*|графітов\w*|коричнев\w*|бежев\w*|рожев\w*|фіолетов\w*|бірюзов\w*|неонов\w*|флуо\w*|бордов\w*|оливков\w*|блакитн\w*|хром\w*|прозор\w*|затемнен\w*|дзеркальн\w*|ірідіум|іридієв\w*|темн\w*|світл\w*|фотохромн\w*|камуфляж\w*|мультиколор|кольоров\w*|титан\w*|бронзов\w*|димчаст\w*|антрацит\w*'
COLORS_RU = r'матов\w*|черн\w*|бел\w*|сер\w*|cер\w*|красн\w*|син\w*|зелен\w*|желт\w*|оранжев\w*|хаки|золот\w*|серебр\w*|графитов\w*|коричнев\w*|бежев\w*|розов\w*|фиолетов\w*|бирюзов\w*|неонов\w*|флуо\w*|бордов\w*|оливков\w*|голуб\w*|хром\w*|прозрачн\w*|затемнен\w*|зеркальн\w*|иридиум|иридиев\w*|темн\w*|светл\w*|фотохромн\w*|камуфляж\w*|мультиколор|цветн\w*|титан\w*|бронзов\w*|дымчат\w*|антрацит\w*'
def split_color(name, rx):
    """'Мотошолом X Goliath матовий чорний/сірий' -> ('Мотошолом X Goliath', 'матовий чорний/сірий')"""
    w = name.split(' ')
    i = len(w)
    while i > 1 and re.fullmatch(r'(?:(?:%s)(?:[/-](?:%s))*|/|і|и|та)[,]?' % (rx, rx), w[i - 1], re.I):
        i -= 1
    return ' '.join(w[:i]).strip(' ,'), ' '.join(w[i:]).strip(' ,')
def split_vol(name):
    m = re.search(r'\s*\(?(\d+(?:[.,]\d+)?)\s*(л|мл|гр|г|кг|l|ml)\)?\s*$', name, re.I)
    if not m: return None
    return name[:m.start()].strip(), m.group(1) + ' ' + m.group(2)
def strip_size(n): return re.sub(r',\s*[\w()./ -]{1,14}$', '', n).strip() if re.search(r',\s*(XXS|XS|S|M|L|XL|XXL|\d?XL|\d{2}|[\d.]+\s*\(\d+\))\s*$', n) else n.strip()
def path(u): return re.sub(r'^https?://[^/]+', '', str(u))
def avail(v): return 0 if not str(v).startswith(('Немає', 'Нет')) else 1

# one entry per parent (colourway / item)
items = {}
for par, g in s.groupby(P, sort=False):
    r0 = g.iloc[0]
    ua, ru = strip_size(str(r0[NU])), strip_size(str(r0[NR]))
    sizes = {}
    for _, r in g.iterrows():
        sz = str(r[SZ]).upper().replace('2XL', 'XXL').strip() if SZ and pd.notna(r[SZ]) else ''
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
    it['base'], it['c'], it['cr'] = base, c, cr
    cg[base.lower()].append(k)
bases = set(cg)
for b in sorted(bases, key=len, reverse=True):
    # «… Goliath Raptor» → «… Goliath» if that model exists and the extra words are Latin
    for a in bases:
        if a != b and b.startswith(a + ' ') and re.fullmatch(r"[a-z0-9 .'&-]+", b[len(a) + 1:]) and cg.get(b):
            for k in cg[b]:
                it = items[k]; extra = it['base'][len(a) + 1:]
                it['c'] = extra + ' ' + it['c']; ru_extra = it['ru'].split(' ')
                it['cr'] = extra + ' ' + it['cr']
            cg[a] += cg.pop(b); break
for key, ks in cg.items():
    if len(ks) < 2: continue
    def oc(k):
        c = items[k]['c']; plain = not re.search(r'[A-Za-z]', c)
        return (0 if plain else 1, 0 if c.startswith('матов') else 1, c)
    ks.sort(key=oc)
    label = 'tint' if 'Візор' in items[ks[0]]['ua'] or 'Візори' in items[ks[0]]['sec'] else 'color'
    groups.append(dict(kind=label, v=[dict(ua=items[k]['c'], ru=items[k]['cr'], img=items[k]['img'], sizes=items[k]['sizes']) for k in ks]))
json.dump(groups, open(out, 'w'), ensure_ascii=False, separators=(',', ':'))
cnt = collections.Counter(g['kind'] for g in groups)
print('groups', dict(cnt), 'variants', sum(len(g['v']) for g in groups))
