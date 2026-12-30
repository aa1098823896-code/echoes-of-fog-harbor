"""只装入独立亲译稿。源键按项目清单核对，职称、称呼、剧情规则由译者结合场景校订。"""
from pathlib import Path
import json, re, unicodedata
ROOT=Path(__file__).resolve().parents[1]
DIRECT=ROOT/'制作/回声/亲译'
def read(f):
    return json.loads(f.read_text(encoding='utf-8-sig'))
WORDS=read(DIRECT/'原文.json')
KEYS=set(WORDS)
assert len(WORDS)==len(KEYS)==12355
LANGUAGES=read(ROOT/'制作/回声/本地化/发行语言.json')
assert LANGUAGES[0]=='zh-Hans' and len(set(LANGUAGES))==len(LANGUAGES)
assert all(re.fullmatch(r'[a-z]{2,3}(?:-[A-Za-z0-9]+)*',c) for c in LANGUAGES)
CODES=LANGUAGES[1:]
def slots(t):
    return sorted(re.findall(r'\{\d+\}',t))
def load(code):
    folder=DIRECT/code
    data={}
    files=sorted(folder.glob('*.json'))
    for p in files:
        if p.is_symlink() or p.name=='10base.json':
            raise ValueError('禁用旧底稿、链接 '+str(p))
        part=read(p)
        if not isinstance(part,dict):raise ValueError(str(p))
        for k,v in part.items():
            if not k or type(v)!=str or not v.strip() or slots(k)!=slots(v):
                raise ValueError(f'{p}: {k!r} - {v!r}')
            data[k]=unicodedata.normalize('NFC',v)
    return data
def require(codes=CODES):
    packages={}
    for code in codes:
        data=load(code)
        missing=KEYS-data.keys()
        if missing:raise ValueError(f'亲译未齐 {code} 缺 {len(missing)} 条，首项 {next(x for x in WORDS if x in missing)!r}')
        packages[code]=data
    return packages
if __name__=='__main__':
    for code in CODES:
        d=load(code)
        print(code,len(d.keys()&KEYS),'/ 12355',len(d.keys()-KEYS),'个额外词组')

