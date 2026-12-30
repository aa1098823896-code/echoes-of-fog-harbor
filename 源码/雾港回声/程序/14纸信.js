function routeLetter(a){
 let r=a.route,d=a.ref
 if(r==='tram')return carArchive(d)
 if(r==='relief')return joinedBy(d)?openShiftPage(d):reliefBook()
 if(r==='census')return oldWall(d)
 if(r==='pledges')return reopenPact(d)
 if(r==='chase')return openPhotos(d)
 if(r==='kiosk')return returnStreet(d)
 if(r==='district'||r==='errand')return go(r,{id:d})
 if(r==='relay')return go(r,{i:d})
 if(['consequence','journal','directory','replay'].includes(r))return go(r,{d})
 if(Object.hasOwn(panels,r)&&['life','job','city','radio','errands','scratch','help','shop'].includes(r))return go(r)
 return back()
}
const boxLabels={tram:'去坐电车',relief:'换班簿',census:'查门牌',pledges:'看约定',chase:'翻底片',kiosk:'公话记录',district:'看街区',errand:'查看委托',relay:'听串线',consequence:'看回执',journal:'查案卷',directory:'去查号',replay:'回放',life:'去吃饭',job:'看工牌',city:'下楼',radio:'听广播',errands:'看委托',scratch:'写手记',help:'看说明',shop:'五金行'}
function openScratch(q=null){
 go('scratch',{q:q?.id,draft:q?'「'+q.name+'」':''})
}
function jot(s){
 let v=String(s.draft||'').trim()
 if(!v)return tell('空白纸留给下一班。')
 if(g.notes.length>=250&&!s.edit)return tell('手记满了。先把不需要的撕掉。')
 const a=g.notes.find(q=>q.id===s.edit)
 if(a){a.s=v;a.t=floor(g.m);a.d=g.day;s.read=a.id}
 else{
  let id=++g.step
  g.notes.unshift({id,d:g.day,t:floor(g.m),s:v,q:s.q})
  s.read=id
 }
 s.edit=null;s.draft='';s.q=null;s.pg=0
 fx('press');ime.blur()
}
panels.scratch=s=>{
 journalStrip('notes')
 let read=g.notes.find(q=>q.id===s.read),q=F(s.q)
 type(44,36,'手记',P.ink,1,49)
 right(138,36,g.notes.length+' / 250',P.coffee)
 key('sketch',149,32,68,20,'速写本',()=>sketchBook(),'blue')
 let off=turnPages(g.notes.length,6,42,206,s)
 g.notes.slice(off,off+6).forEach((a,i)=>{
  pencil(42,57+i*23,175,langBook?stampWide+a.s:a.s,date(a.d),()=>{s.read=a.id;s.edit=null},'note'+i,read===a,P.blue,22)
 })
 if(!g.notes.length)text(44,62,'撕下一张空白纸。\n\n随手记一件奇怪的事。也能把现场留底的证物夹进来。',169,P.coffee,8)
 key('new',148,206,69,20,'另记',()=>{s.draft='';s.read=0;s.q=null;s.edit=null})
 if(read){
  type(260,37,date(read.d)+'　'+hm(read.t),P.mark)
  lined(260,70,172,8,16)
  text(260,56,langBook?stampWide+read.s:read.s,171,P.blue,8,16)
  if(read.q!=null&&g.seen[read.q])key('evidence',257,185,105,19,'夹页原件',()=>inspectFact(read.q),'ghost')
  key('edit',258,208,78,19,'改一改',()=>{s.edit=s.read;s.read=null;s.draft=read.s;s.q=read.q})
  key('drop',343,208,86,19,'撕掉',()=>ask('撕掉这页？','夹进去的证物不受影响。',()=>{g.notes=g.notes.filter(q=>q.id!==s.read);s.read=null},'撕掉'),'ghost')
 }else{
  type(260,37,s.edit?'修订':q?'夹入 '+q.name:'新的一页',P.mark)
  const value=s.draft||''
  field('draft',258,57,174,24,'点这里写字',value,v=>s.draft=v,()=>jot(s),96)
  lined(260,102,170,7,15)
  text(260,89,langBook?stampWide+value:value,172,P.blue,7)
  type(260,210,value.length+' / 96',P.coffee)
  key('go',337,205,92,22,'收进本子',()=>jot(s),'red')
 }
}
panels.log=s=>{
 journalStrip('log')
 const list=g.events.filter(a=>!s.filter||s.filter===a.k)
 const off=turnPages(list.length,12,44,207,s)
 type(44,35,'值班记录',P.ink,1)
 for(let i=0;i<4;i++)key('select'+i,257+i*44,34,43,18,['全部','收支','调查',langBook?'转接记录':'转接'][i],()=>{s.filter=i;s.pg=0},i===(s.filter||0)?'blue':'paper')
 list.slice(off,off+12).forEach((a,i)=>{
  let x=i<6?44:258,y=58+i%6*24
  const h=hit('line'+i,x,y,172,23,a.s,()=>tell(date(a.d)+' '+hm(a.t)+'　'+a.s,5))
  micro(x,y,zero(a.d)+' / '+hm(a.t),P.faint)
  const color=h?P.mark:P.ink
  if(langBook&&locWidth(lineString(a.s),true)>173){
   // 时标右侧排第一行，下一行占满整栏，保留转接双方和结果。
   const t=lineString(a.s).trim(),top=wrapLocalized(t,126,true)[0]
   type(x+47,y-3,top,color)
   type(x,y+8,cut(stampNarrow+t.slice(top.length-1).trimStart(),173),color)
  }else type(x,y+7,cut(a.s,173),color)
  dotted(x,y+21,170,P.line)
 })
 if(!list.length)type(44,61,'还没有记录。',P.coffee)
 key('voices',258,208,72,19,'听原话',()=>go('voices'),'ghost')
 right(430,213,'现有 '+g.purse+' 元',P.mark,96)
}

