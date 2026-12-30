"""离线文本打包。构建时逐块解压、逐项比对，浏览器从本地一次并行还原，无常驻解压器。"""
from pathlib import Path
import base64,gzip,hashlib,json,re

def digest(data):
    return hashlib.sha256(data).hexdigest()

def encode(o):
    return json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')

def prune(text,live):
    # 备用工单和短标签保留在制作目录，本次单文件只装发行语言。
    for name in ('jobGlossary','jobInstructions'):
        rule=r'(const '+name+r'=\{\n)(.*?)(\n\})'
        m=re.search(rule,text,flags=re.S)
        if not m:raise ValueError(name)
        rows=m[2].splitlines()
        rows=[s for s in rows if s.split(':',1)[0].strip(" '") in live]
        assert len(rows)==len(live)-int(name=='jobInstructions' and 'en' in live)
        text=text[:m.start(2)]+'\n'.join(rows).rstrip(',')+text[m.end(2):]
    return text

def prepare(source,packs):
    # 两种构建的正文、字形预载和音轨相同。只改变正文和语言数据的封装方式。
    doc=prune(source,set(k for k in packs if not k.startswith('_')))
    for old,new in [('new FontFace("NightPort","url(data:font/woff2;base64,__FONT__)")','__echoFont'),
                    ("const recordData='__THEME__'",''),('/*__PACKS__*/{}','globalThis.__echoPacks'),
                    ('await loadType();restorePrefs();','await globalThis.__echoTextReady;await loadType();restorePrefs();')]:
        if doc.count(old)!=1:raise ValueError('资源入口变化 '+old)
        doc=doc.replace(old,new)
    return doc

def package(source,packed,font,theme,shell,loader,compare=False):
    raw=json.loads(packed)
    code=prepare(source,raw)
    assert '</script' not in code.lower() and '</script' not in loader.lower()
    # 两份对照均直接使用原生字节。旧版浏览器仍可从同一 data URL（内嵌网址）读取字库。
    fontJS=('<script>const __echoFont=(()=>{const u="url(data:font/woff2;base64,'+font+')";'
            'return new FontFace("NightPort",typeof Uint8Array.fromBase64==="function"?'
            'Uint8Array.fromBase64(u.slice(u.indexOf(",")+1,-1)):u)})();__echoFont.load()</script>')
    musicJS='<script>const recordData="'+theme+'"</script>'
    tag='<!--JS-->'
    assert shell.count(tag)==1
    # 不压已编码的字体、原声和许可证。简中台词、创作数据、界面、辅助文本和控制器全随正文入包。
    meta={k:v for k,v in raw.items() if k.startswith('_') and k!='_keys'}
    blocks={'_program':code,'_meta':encode(meta)}
    blocks.update({k:v for k,v in raw.items() if k not in meta})
    skeleton={k:None for k in raw}
    scripts=['<script>globalThis.__echoPacks='+encode(skeleton)+';\n'+loader+'\n</script>']
    parts={}
    for key,content in blocks.items():
        original=content.encode('utf-8')
        payload=gzip.compress(original,compresslevel=9,mtime=0)
        wire=base64.b64encode(payload)
        unpacked=gzip.decompress(base64.b64decode(wire,validate=True))
        if unpacked!=original:raise ValueError('字节不一致 '+key)
        report={'raw':len(original),'gzip':len(payload),'base64':len(wire),'sha256':digest(original)}
        if key!='_program':
            before,after=json.loads(original),json.loads(unpacked)
            assert type(before)==type(after) and len(before)==len(after) and before==after
            if isinstance(before,list):
                assert all(type(v)==type(w) and v==w for v,w in zip(before,after))
                report.update(slots=len(before),entries=sum(v is not None for v in after))
        parts[key]=report
        scripts.append('<script>__echoLoad.add("'+key+'",'+str(len(original))+',"'+wire.decode('ascii')+'")</script>')
        if key=='_program':scripts.append(fontJS)
    scripts.extend([musicJS,'<script>__echoLoad.start()</script>'])
    zipped=shell.replace(tag,'\n'.join(scripts))
    plain=None
    if compare:
        plain=shell.replace(tag,'\n'.join([fontJS,'<script>globalThis.__echoPacks='+packed+'</script>',musicJS,
                           '<script id="echo-game">'+code+'</script>','<script>delete globalThis.__echoPacks</script>']))
    report={'parts':parts,'sum':{k:sum(v[k] for v in parts.values()) for k in ('raw','gzip','base64')},
            'compressed':{'bytes':len(zipped.encode()),'sha256':digest(zipped.encode())}}
    if plain:report['plain']={'bytes':len(plain.encode()),'sha256':digest(plain.encode())}
    return zipped,plain,report
