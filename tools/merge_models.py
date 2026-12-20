"""Merge duplicate model names in podbor data (e.g. «CRF 150 R 17 и 14 колеса» = «CRF 150 R 17-14 колеса»).
Run after every data rebuild:  python3 tools/merge_models.py"""
import json, re, glob, os
D = os.path.join(os.path.dirname(__file__), '..', 'data')

def canon(label):
    s = re.sub(r'(\d)\s*(?:и|і|i|та|-|/|,)\s*(\d)', r'\1/\2', label)   # 17 и 14 / 17-14 → 17/14
    s = re.sub(r'\s+', ' ', s).strip()
    return s

def key(label):
    return canon(label).lower().replace('ё', 'е')

idx = json.load(open(f'{D}/index.json'))
total = 0
for t, brands in idx.items():
    for b in brands:
        f = f'{D}/{b[1]}'
        data = json.load(open(f))
        md = data.get(t, {})
        groups = {}
        for lab in b[2]:
            groups.setdefault(key(lab), []).append(lab)
        new_labels = []
        for lab in b[2]:
            g = groups[key(lab)]
            if lab != g[0]:
                continue
            if len(g) == 1:
                new_labels.append(lab)
                continue
            name = canon(g[0])
            ys, rows, seen = set(), [], set()
            for l in g:
                m = md.pop(l, None)
                if not m:
                    continue
                ys |= set(m.get('y', []))
                for r in m.get('r', []):
                    k = tuple(r)
                    if k not in seen:
                        seen.add(k); rows.append(r)
            ys = sorted(ys)
            md[name] = {'y': ys, 'g': [[y, y] for y in ys], 'r': rows}
            new_labels.append(name)
            total += len(g) - 1
        b[2] = new_labels
        data[t] = md
        json.dump(data, open(f, 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump(idx, open(f'{D}/index.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('merged duplicates:', total)
# one spelling for wheel sizes: «17 и 14 колеса» / «17-14 колеса» → «17/14 колеса»
n = 0
for t, brands in idx.items():
    for b in brands:
        ch = {l: re.sub(r'(\d+)\s*(?:и|і|-)\s*(\d+)(?=\s*колес)', r'\1/\2', l) for l in b[2] if 'колес' in l}
        ch = {k: v for k, v in ch.items() if k != v and v not in b[2]}
        if not ch: continue
        f = f'{D}/{b[1]}'; d = json.load(open(f))
        for k, v in ch.items(): d[t][v] = d[t].pop(k); n += 1
        b[2] = [ch.get(l, l) for l in b[2]]
        json.dump(d, open(f, 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump(idx, open(f'{D}/index.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('renamed wheel labels:', n)
# «CRF 150 RB» + «CRF 150 RB 19/16 колеса» (the only wheel variant) → one model
m2 = 0
for t, brands in idx.items():
    for b in brands:
        labs = b[2]; f = f'{D}/{b[1]}'; d = None
        for base in list(labs):
            if 'колес' in base: continue
            vs = [l for l in labs if l.startswith(base + ' ') and re.fullmatch(r'\d+/\d+\s*колеса', l[len(base) + 1:])]
            others = [l for l in labs if l.startswith(base + ' ') and 'колес' in l and l not in vs]
            if len(vs) != 1 or others: continue
            if d is None: d = json.load(open(f))
            md = d[t]; v = vs[0]
            if base not in md or v not in md: continue
            ys = sorted(set(md[base]['y']) | set(md[v]['y'])); seen = set(); rows = []
            for r in md[base]['r'] + md[v]['r']:
                if tuple(r) not in seen: seen.add(tuple(r)); rows.append(r)
            md[v] = {'y': ys, 'g': [[y, y] for y in ys], 'r': rows}; del md[base]
            labs.remove(base); m2 += 1
        if d is not None: json.dump(d, open(f, 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump(idx, open(f'{D}/index.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('merged base+wheel variant:', m2)
