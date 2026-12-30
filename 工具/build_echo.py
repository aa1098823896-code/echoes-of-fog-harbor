"""《雾港回声》采用现有原格画笔与公寓原画，单文件离线交付，收录本版使用的全部共享绘制模块。"""
import hashlib,json,re,sys,unicodedata,os
from pathlib import Path
from base64 import b64encode
ROOT=Path(__file__).resolve().parents[1]
SRC=ROOT/'源码'
V=SRC/'末班渡船'
A=SRC/'终端'
E=SRC/'雾港回声'
OUT=ROOT/'output/回声'
TARGET=ROOT/'交付/无人知晓·雾港回声.html'
def get(s,base=E):
    return (base/(s+'.js')).read_text()
def cut(s,start,end=''):
    txt=s[s.index(start):]
    return txt if not end else txt[:txt.index(end)]
def group(folder,excl=()):
    return '\n'.join(p.read_text() for p in sorted((E/folder).glob('*.js')) if p.stem not in excl)
def glue(base,names):
    return '\n'.join(get(s,base) for s in names.split())
def protect(s,a,b):
    if s.count(a)!=1:raise ValueError('共享美术入口变动 '+a)
    return s.replace(a,b)
def translations(complete_only=False):
    from direct_text import load,require,CODES,KEYS,DIRECT,read
    # 正式版只允许同一份清单的全量亲译，试排可以通过 ECHO_PROOF_LANG 指定正在审校的语言。
    select=[s for s in os.environ.get('ECHO_PROOF_LANG','').split(',') if s in CODES]
    if '--deliver' in sys.argv or (complete_only and not select):
        packs=require()
    else:
        packs={code:v for code in (select or CODES) if (v:=load(code))}
    baseline=KEYS
    complete=[c for c,d in packs.items() if not baseline-d.keys()]
    # 各语言共用一张原文表。保留空缺位置，防止某一版增加新词后让其余语言错位。
    keys=sorted(set().union(*(d.keys() for d in packs.values())))
    def encode(o):return json.dumps(o,ensure_ascii=False,separators=(',',':'))
    payload={'_keys':encode(keys),'_complete':complete} if keys else {}
    # 母亲的十二个片段在各语种的断点不同。存档始终只认原频率。
    radio={code:s.split('|') for code,s in read(DIRECT/'私台.json').items() if code in CODES}
    if set(radio)!=set(CODES) or any(len(p)!=12 or not all(t.strip() for t in p) for p in radio.values()):
        raise ValueError('私台必须逐语种对应十二个非空片段')
    payload['_radio']=radio
    # 同一个「清」在检索框和改字题中是两种意思。原字参与解题，释义只供读者辨认。
    parts=read(DIRECT/'改字题释义.json')
    glyphs=parts.pop('原字')
    parts={k:v for k,v in parts.items() if k in CODES}
    if glyphs!='宁静平请清情借送还' or set(parts)!=set(CODES) or any(len(s.split('|'))!=len(glyphs) or not all(s.split('|')) for s in parts.values()):
        raise ValueError('改字题需单独核对九个原字和释义')
    payload['_errand']={code:dict(zip(glyphs,s.split('|'))) for code,s in parts.items()}
    # 动态解谜提示含方向、题面标记和动作编号，只换完整句式，不拼译半句。
    from direct_text import slots
    guide={c:read(DIRECT/'指路灯'/(c+'.json')) for c in ['zh-Hans',*packs]}
    root=guide['zh-Hans']
    for c,d in guide.items():
        if set(d)!=set(root):raise ValueError('指路灯句式不齐 '+c+' '+repr(set(d)^set(root)))
        for key,v in d.items():
            if not isinstance(v,str) or not v.strip() or slots(v)!=slots(root[key]):raise ValueError('指路灯 '+c+' '+key+' '+repr(v))
    payload['_guide']=guide
    ports=read(DIRECT/'末线插孔.json')
    payload['_ports']={c:ports[c] for c in guide}
    if any(len(v)!=8 or len(set(v))!=8 or not all(v) for v in payload['_ports'].values()):
        raise ValueError('末线插孔需逐项对应')
    # 对照中文原文核对缺项，允许试排，正式构建须全齐。
    if baseline:
        payload['_baseCount']=len(baseline)
        payload['_missing']={code:len(baseline-d.keys()) for code,d in packs.items()}
    for code,words in packs.items():
        payload[code]=encode([words.get(k) for k in keys])
    return encode(payload).replace('<','\\u003c')
def geometry():
    layout=json.loads((ROOT/'制作/回声/布局.json').read_text())
    def fits(a,r):
        x,y,w,h=r;i,j,u,v=a
        return x>=i and y>=j and w>0 and h>0 and x+w<=i+u and y+h<=j+v and all(type(n)==int for n in r)
    def collide(r,s):
        x,y,w,h=r;i,j,u,v=s
        return x<i+u and i<x+w and y<j+v and j<y+h
    def check(a,boxes):
        for i,b in enumerate(boxes):
            assert fits(a,b) and not any(collide(b,c) for c in boxes[i+1:]),(a,b)
    x=layout['矩形']
    assert layout['全屏']==[480,270] and x['主镜头'][2:]==[250,173]
    check([0,0,480,270],[layout['玻璃'],layout['反馈'],*layout['桌面'].values()])
    check(layout['玻璃'],[x['主镜头'],x['线路'],x['底栏']])
    check(x['主镜头'],layout['并看'])
    check(x['线路'],layout['侧窗'])
    atlas=layout['全图']
    assert len(atlas['街区'])==12 and len(atlas['街坊'])==5
    check([0,0,480,270],atlas['边框']+atlas['街区'])
    check(atlas['边框'][-1],atlas['街坊'])
    return 'const layout='+json.dumps(layout,ensure_ascii=False)
def build():
    OUT.mkdir(parents=True,exist_ok=True)
    # 命中画幅以外的行直接跳过。错误的椭圆尺寸不能拖住现场时钟。
    frame=protect(get('grid',SRC),'for(let j=-h;j<=h;j++){let a=R(w*sqrt',
                  "if(c===undefined||h>8192||w>8192)throw Error('椭圆尺寸错误');for(let j=max(-h,clip[1]-y),b=min(h,clip[3]-y-1);j<=b;j++){let a=R(w*sqrt")
    # 第一街区保留原有四处地点与旧居民的动作。其余街区使用单独的场面调度。
    frame+='\n'+get('港湾/气候画笔')
    cam=frame+'\n'+glue(SRC,'coast room light life actor audio camera')
    for a,b in [('function gate(v){','function gate(v,volume=1){'),('enabled&&v?.54:0','enabled&&v?.54*volume:0'),
     ('function state(t){','function state(t,override=null){'),('const sh=locate(t),k=sh.key','const sh=override||locate(t),k=sh.key'),
     ('function draw(t){\n const S=state(t),L=','function draw(t,d,visit=null,layPhone=null){\n const S=visit||dailyState(t,d),L='),
     ('actors.fill(0);body(S,t);','actors.fill(0);if(!S.vacant)body(S,t);'),
     ('chair();desk(t,S);','chair();desk(t,S);deskToday(S);'),
     ('let i=y*W+x,c=actors[i];if(!c)continue','let i=y*W+x,c=actors[i];if(!c)continue; c=wardrobe[S.day-1]?.get(c)??c;')]:
        cam=protect(cam,a,b)
    cam=protect(cam,'near(t);lighting(L,S,t)','if(layPhone)layPhone(frame);near(t);lighting(L,S,t)')
    cam=protect(cam,'const {k,a,b,u,dir:d,x,face:[hx,hy],sh,f,lie}=S;',"""const {k,a,b,u,dir:d,x,face:[hx,hy],sh,f,lie}=S;
 if(S.wire&&j){
  const v=S.wire;
  return pt(pt(base,[v.hook,v.hookY],v.reach),[hx-v.d*(1+R(4*v.roll)),hy+5+R(sin(a*2))],v.lift).map((n,i)=>n-(i?R(4*sin(PI*v.lift)):0))
 }""")
    cam=protect(cam,'ctx=new AudioContext();bus=','ctx=ac;bus=')
    cam+='\n'+get('homeplay',V).split('function homeAfter')[0]
    cam=protect(cam,'function daylight(h){','function originalDay(h){')
    cam=protect(cam,'L=daylight(S.h),k=S.k','L=daylight(S.h,d),k=S.k')
    cam=protect(cam,'L=daylight(h),pan','L=daylight(h,S.harborDay??S.day),pan')
    cam=protect(cam,'oval(x,y,6,6,mix(board[y*W+x],0xfff2bd,night*(1-.84*rain)))','paintMoon(x,y,6,L,0xfff2bd,night)')
    cam=protect(cam,'if(day>.1&&sy<65)','if(day>.1&&sy<65&&L.clouds<.86)')
    cam=protect(cam,'by=74+R(.6*sin(t*2))','by=74+R(.6*sin(t*2)+3-6*L.tide)')
    cam=protect(cam,'if(rain>0){for(let i=0;i<95*rain;i++){','seaFog(57,21,121,65,L,t);if(rain>0){for(let i=0;i<95*rain;i++){')
    cam=protect(cam,'line(x,y,x-1,y+4,mix(sea0','line(x,y,x+R(L.wind*.34),y+4,mix(sea0')
    cam=protect(cam,'t*(.3+i%4*.27)','t*L.wind*(.15+i%4*.135)')
    cam=protect(cam,' // 渡轮与尾浪',' clothesAcross(t,L,land,far,white,red)\n // 渡轮与尾浪')
    cam=protect(cam,'kitchen(t,S);bed();bedside(S);','kitchen(t,S);notesOnIce(S);bed();bedside(S);')
    cam+='\n'+get('港湾/晒衣绳')+'\n'+get('港湾/年历')
    station=glue(A,'type city surroundings')
    station=protect(station,'duration,daylight,hourAt,roomSound}=camera','duration,daylight,climate,hourAt,roomSound}=camera')
    station=protect(station,'oval(xx,yy,n>.5?5:7,n>.5?5:7,mix(read(xx,yy),n>.5?0xfff3cb:0xffdf9e,1-.78*rain))','if(n>.5)paintMoon(xx,yy,5,L,0xfff3cb);else oval(xx,yy,7,7,mix(read(xx,yy),0xffdf9e,1-.78*rain))')
    station=protect(station,'if(rain>.01){','seaFog(0,32,65,82,L,t);if(rain>.01){')
    station=protect(station,'x-(k>2?1:0),y+k','x+R(k*L.wind*.085),y+k')
    station=protect(station,'t*(.34+j%4*.19)','t*(L.wind??2)*(.17+j%4*.095)')
    obj=get('objects',A)
    for a,b in {'155153':'682638','22846b':'ae3a32','3d9e6c':'d25c3a','85c878':'ff9951','c1de83':'ffd786','429061':'da563b','65b66c':'ed8753','185258':'673441','429487':'686790','58db99':'ffaf4c'}.items():
        obj=obj.replace('0x'+a,'0x'+b)
    station+='\n'+obj+'\n'+cut(get('programs',A),'function icon','function liveMap')+'\n'+cut(get('titles',V),'function titleSeal','function titlePage')
    common=get('controls',V)
    station+='\n'+cut(common,'function textRows','function txt(')+cut(common,'function corners','function portrait')
    # 共享画笔和中文断行保持原样，独立封装进本版排字系统。
    for start,end in [('function tw(', '// 机壳铭牌'),('function textRows(', 'function corners')]:
        original=cut(station,start,end)
        station=protect(station,original,re.sub(r'\b(tw|type|center|right|cut|lines|textRows)(?=\()',r'\1ZH',original))
    station=protect(station,'function glyph(ch){','function glyph(ch){\n if(westernForms.has(ch)&&langLatin())return westernForms.get(ch)\n if(extraLetterForms.has(ch))return extraLetterForms.get(ch)')
    station+='\n'+get('排字')
    runtime=get('runtime',V)
    plat=cut(runtime,'let imageBuffer','const episode=')
    plat=plat.replace('saveGame();','save();')
    drawing=glue(V,'shifts residents locations')+'\n'+get('closeups',V).split('function taskObject')[0]+cut(get('feeds',V),'function cameraLighting','let roomState')
    drawing=protect(drawing,'const [coat,shade,hi,trouser,accent,hair,skin]=suits[i],s=colorSkin(i,-.6)','if(i>5)return headDetail(i,x,y,dir,tm,mouth,down);const [coat,shade,hi,trouser,accent,hair,skin]=suits[i],s=colorSkin(i,-.6)')
    drawing=protect(drawing,cut(drawing,'function strideAt(a,b,t){','function actorAt(i,c,d,m,t){'),'')
    drawing=protect(drawing,cut(drawing,'function human(a){','function turnFace(i,x,y){'),'')
    drawing=protect(drawing,'function turnFace(i,x,y){','function turnFace(i,x,y){if(i>5)return frontDetail(i,x,y);')
    drawing=drawing.replace('ticket:(d,m)=>d===1&&m>=1055&&m<1160','ticket:(d,m)=>d===1&&m>=1056&&m<1188').replace('parcel:(d,m)=>d===2&&m>=670&&m<800','parcel:(d,m)=>d===2&&m>=670&&m<776')
    # 冷箱只在跑腿员放手的时段留在晾样桌。过门、补蜡和再次提起服从同一只时钟。
    drawing=protect(drawing,'stay(565,615,183,-1,\'talk\');stay(615.01,621,183,-1,\'carry\');leave(636,276)',"stay(565,625,183,-1,'talk');stay(625.01,631,183,-1,'carry');leave(650,276)")
    drawing=protect(drawing,'cooler:(d,m)=>d===2&&anytime(m,clues.seal)','cooler:(d,m)=>d===2&&m>=565&&m<=625')
    drawing=protect(drawing,'if(d===1&&anytime(m,clues.letter))','if(d===4&&anytime(m,clues.letter))')
    drawing=protect(drawing,cut(drawing,' if(d===3&&anytime(m,clues.coin)', ' pipe(2,154,247,154'),'')
    drawing=protect(drawing,'if(d===4||m<760){','if((d===4||m<760)&&!(d===2&&m<560)){')
    drawing=protect(drawing,cut(drawing,' if(setDressing.cooler(d,m)){cooler(159,94);',' if(setDressing.tape(d,m)){'),''' if(d!==2||m<547||m>651){paperStack(145,109,30,3);box(151,102,3,9,0x935142)}
 else {box(144,111,25,1,wood);box(170,112,6,1,honey)}
''')
    drawing=protect(drawing,cut(drawing,'function horizon(x,y,w,h,m,t,kind){','function floorboards('),'')
    drawing=protect(drawing,'let L=daylight(m/60),night=1-L.day','let L=daylight(m/60,d),night=1-L.day')
    js=["'use strict';",'const camera=(()=>{',cam,'return {draw,out,state:dailyState,hourAt,climate,daylight,marks,shots,duration,roomSound};})();',
        frame.replace('const W=250,H=173','const W=480,H=270'),geometry()+';',station,plat,get('港湾/堤影'),
        get('系统/显像'),group('系统',('显像','启动')),group('故事'),group('生活'),
        'const studio=(()=>{',frame,get('港湾/堤影'),cut(get('type',A),'const digits','const zero='),drawing,"const floorThings=(()=>{",group('现场'),"})();",group('画室'),'})();',
        'const passport=(()=>{',frame.replace('const W=250,H=173','const W=66,H=76'),group('肖像'),'})();',
        "const atlasArt=(()=>{",frame.replace('const W=250,H=173','const W=480,H=270'),group('城图'),"})();",
        "const selfPrint=(()=>{",frame.replace('const W=250,H=173','const W=244,H=162'),group('连拍'),"})();",group('程序'),'const kioskProps=(()=>{',group('报亭'),'})();','const folio=(()=>{',group('物证'),'})();',
        'const oldScenes=(()=>{',group('留音'),'})();',
        'const pocket=(()=>{const tw=twZH;',frame.replace('const W=250,H=173','const W=150,H=114'),cut(get('type',A),'function type(','function cut('),cut(get('type',A),'const digits','const zero='),group('细看'),'})();',get('系统/启动')]
    body='\n'.join(js)
    views=re.findall(r'^panels\.(\w+)\s*=',body,flags=re.M)
    repeated={view for view in views if views.count(view)>1}
    if repeated:raise ValueError('界面重复 '+str(repeated))
    static=set(re.findall(r"\bgo\('([\w]+)'",body))-set(views)-{'title','watch'}
    if static:raise ValueError('无入口 '+str(static))
    if re.search(r'drawImage|imageSmoothingEnabled\s*=\s*true|\.(?:scale|rotate|transform|setTransform)\(',body):
        raise ValueError('原格不能缩放、旋转或插值')
    fonts=A/'字库'
    notices='\n'.join(p.read_text() for p in sorted(fonts.rglob('*.txt')))
    font=b64encode(next(fonts.glob('*.woff2')).read_bytes()).decode('ascii')
    shell=(A/'terminal.html').read_text().replace('无人知晓 · 夜航工作台','无人知晓 · 雾港回声').replace('夜航工作台。','无人知晓，雾港回声。').replace('夜航　·　正在接通','雾港　/　接线中').replace('#74dbbd','#ffc481').replace('#090e18','#090e18').replace('maxlength="96"','maxlength="180"')
    if re.search(r'<(?:img|video|iframe|audio)\b|(?:src|href)=["\x27]https?://|\bfetch\(',shell+body):raise ValueError('请使用离线资源')
    shell=shell.replace("<!--LICENSE-->",'<script type="text/plain" id="licenses">'+notices+'</script>')
    theme=b64encode((E/'配乐/七点二十四分.m4a').read_bytes()).decode('ascii')
    complete_only='--complete-only' in sys.argv or '--deliver' in sys.argv
    from echo_text_pack import package
    paired='--pair' in sys.argv
    file,plain,measure=package(body,translations(complete_only),font,theme,shell,get('离线解包'),paired)
    if paired:
        (OUT/'对照-未压缩.html').write_text(plain)
        (OUT/'对照-字节.json').write_text(json.dumps(measure,ensure_ascii=False,indent=2)+'\n')
        print('同版对照',measure['plain']['bytes'],'→',measure['compressed']['bytes'],measure['sum'])
    (OUT/'check.js').write_text(body)
    out=TARGET if '--deliver' in sys.argv else OUT/TARGET.name
    out.parent.mkdir(parents=True,exist_ok=True)
    tmp=out.with_suffix('.'+str(os.getpid())+'.tmp')
    tmp.write_text(file)
    tmp.replace(out)
    print(out.name,len(file.encode()),hashlib.sha256(file.encode()).hexdigest()[:12])
if __name__=='__main__':build()
