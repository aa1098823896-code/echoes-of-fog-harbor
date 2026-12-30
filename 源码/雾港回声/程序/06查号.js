// 查号簿交叉索引找出登记人。自由检索只查已读材料，不能凭空获得未见的证据。
const daysSeen=()=>freeView()?CASES.length:g.day
const listKnown=()=>Object.keys(g.contacts).map(Number).filter(n=>ROOM[n]).sort((a,b)=>b-a)
function remember(i){
 g.rooms[i]=1
 if(!g.contacts[i]){
  g.contacts[i]=now()
  log('记下'+RNAME(i)+'的号码 '+ROOM[i].number,2)
 }
}
function askIndex(s,d){
 const a=s.chosen||[],c=caseOf(d)
 if(a.length!==2)return tell('点两张不同的纸签，再合查')
 if(a.some(n=>!g.seen[n]||!c.ids.includes(n)))return tell('这两件不在同一份案卷里')
 if(g.folders[d])return
 const miss=missingIndex(d,a)
 if(miss!==-1&&!casual())return whyNot(s,d,miss)
 if(fileIndex(d,a))s.read=true
}
function indexPaper(d,x,y,w){
 const c=caseOf(d),r=ROOM[c.lead]
 type(x,y,'雾 港 晚 报',P.ink,2,w-tw(zero(d)+'  存根')-6)
 right(x+w,y+1,zero(d)+'  存根',P.coffee)
 box(x,y+17,w,2,P.ink);box(x,y+20,w,1,P.ink)
 text(x,y+25,c.directory,w,P.ink,6,15)
 dotted(x,y+115,w,P.faint)
 type(x,y+121,r.name+'　'+r.number,P.mark,1)
}
// 分签只过滤本来就看得见的纸，资格由下方每种来源自行判定。多个词必须在同一条里相遇。
const bookLeaves=[
 ['全部',[],'目前还没有存根。'],
 ['住户',['人名'],'到一个街区就能在这里认人。查过的号码会写在名字旁。'],
 ['物证',['原件','旁注'],'在屋里点一件物证留底。两张照片连上红线以后，还会多一则旁注。'],
 ['案卷',['案卷','私事','旧闻'],'案卷每天来一份。点过私事的物件或办了合查，还能翻到托付和剪报。'],
 ['书信',['信函','手记'],'点桌上的信封收信。在手册里留下的手记也可以从这里找。'],
 ['留音',['留音'],'把人和街坊的事接起来，合上的一段留音就能逐句翻查。']
]
// 查号、引路人和信箱共用同一份检索规则。只对拉丁字母忽略重音，不改写玩家的笔记或原始人名。
function searchFold(v){
 const t=String(v??'').normalize('NFKC').toLowerCase()
 if(!langLatin())return t
 return t.normalize('NFD').replace(/(\p{Script=Latin})\p{M}+/gu,'$1').normalize('NFC').replace(/[ıłđø]/g,c=>({ı:'i',ł:'l',đ:'d',ø:'o'})[c])
}
function bookTerms(v){return searchFold(v).trim().split(/\s+/).filter(Boolean)}
function searchItems(query,tab=0){
 const words=bookTerms(query),index=bookLeaves[tab]?.[1]||[]
 let list=[]
 function add(kind,a,b,str,run,portrait=null){
  if(index.length&&!index.includes(kind))return
  if(words.length){
   const fields=[kind,a,b,str]
   const haystack=searchFold((isSourceLang()?fields:fields.concat(fields.map(lineString))).join(' '))
   if(!words.every(k=>haystack.includes(k)))return
  }
  let score=words.length?words.reduce((n,k)=>n+(a===k?4:a.includes(k)?2:b.includes(k)?1:0),0):0
  if(langBook&&words.length){
   const l=searchFold(lineString(a)),r=searchFold(lineString(b))
   score+=words.reduce((n,k)=>n+(l===k?4:l.includes(k)?2:r.includes(k)?1:0),0)
  }
  list.push({kind,a,b,run,portrait,str:String(str),score})
 }
 for(let c of CASES.slice(0,daysSeen()).reverse()){
  const d=c.day,who=ROOM[c.lead],area=DIST[who.district].area
  if(g.folders[d])add('旧闻',c.title,date(d),c.directory+' '+who.name+' '+who.spot+' '+area,()=>go('library',{d}))
  if(sewn(d))add('旁注',c.title,date(d),sideLines[d]+' '+area+' '+who.name,()=>openThread(d))
  for(let n of c.ids)if(g.seen[n]){
   let f=F(n);add('原件',f.name,ROOM[f.cam].spot,[f.text,f.say,area,c.title,date(d),hm(g.seen[n].m)].join(' '),()=>inspectFact(n))
  }
  add('案卷',c.title,date(d),[c.story,c.words,area,who.name,who.spot].join(' '),()=>go('journal',{d}))
 }
 for(let j of ERRANDS)if(g.seen[j.itemId]){
  const f=F(j.itemId)
  add('私事',j.title,RNAME(j.lead),[j.request,f.text,f.say].join(' '),()=>go('errand',{id:j.id}))
 }
 for(let r of ROOM)if(r.district<=district(daysSeen())){
  const no=g.contacts[r.id]?r.number:''
  add('人名',r.name,r.spot+(no?'　'+no:''),[r.job,r.about,DIST[r.district].area].join(' '),()=>openPerson(r.id),r.id)
 }
 for(let i of recordShelf()){
  let z=DIST[i]
  for(let j=0;j<4;j++){
   const [sound,words]=fieldRecord[i][2][j]
   add('留音',z.area+'　'+sound,'林鹭　00:'+zero(6*j),words+z.title,()=>{
    recallTape(i)
    if(ui.page==='archiveTape')windTape(ui.s,j*6)
   })
  }
 }
 for(let note of g.notes){
  const literal=langBook?stampWide+note.s:note.s
  add('手记',literal,date(note.d),literal,()=>go('scratch',{read:note.id}))
 }
 for(let a of g.letters)add('信函',a.title,a.from,a.body,()=>readMail(a))
 return words.length?list.sort((a,b)=>b.score-a.score):list
}
function dateSwitch(s,d,id='d'){
 let change=n=>{s[id]=d+n;s.chosen=null;s.read=null;s.error=null;s.pg=0}
 key('prev',49,220,46,20,'前日',d>1?()=>change(-1):null)
 center(95,224,72,date(d),P.coffee)
 key('next',167,220,46,20,'次日',d<daysSeen()?()=>change(1):null)
}
function bookSpine(s){
 for(let i=0;i<bookLeaves.length;i++){
  const text=bookLeaves[i][0],y=53+32*i,active=s.search&&(s.section||0)===i
  const hot=hit('indexTab'+i,437,y-1,langBook?39:26,32,'查找　'+text,()=>{
   s.section=i;s.query=(s.typed||'').trim();s.pg=0;s.search=true
   fx('mail');speak(text+'　'+searchItems(s.query,i).length+' 条')
  })
  const x=active?436:439,w=langBook?(active?40:37):(active?27:22)
  const bg=hot?0xffc271:active?P.mark:[0x7f392a,0x4d3953,0x8a462d][i%3],fg=hot?P.ink:0xffe7bd
  box(x+2,y+2,w,30,0x53252a);box(x,y,w,30,0x451d2b)
  box(x+1,y+1,w-2,28,bg);box(x+1,y+1,w-2,1,hot?0xffefa6:0xcb7152)
  if(active){
   box(x,y+1,3,28,bg)
   poly(P.paper,x+5,y+15,x,y+11,x,y+19)
   box(x+w-3,y+4,1,22,0xffbd78)
  }
  const tx=x+(active?8:5)
  if(isSourceLang()){typeZH(tx,y+3,text[0],fg);typeZH(tx,y+16,text[1],fg)}
  else{
   const title=gameText(text),lines=wrapLocalized(title,w-4,true)
   center(x+1,y+(lines.length===1?9:3),w-2,lines[0],fg)
   if(lines[1])center(x+1,y+16,w-2,lines.length>2?cut(lines[1]+'…',w-4):lines[1],fg)
   if(hot&&lines.length>2)langHint(x,y,w,30,title)
  }
 }
}
panels.directory=s=>{
 const d=s.d??g.job,c=caseOf(d),seen=found(d)
 if(!normal())s.search=true
 const tab=s.section||0
 slip('雾港查号台',s.search?'全文查找　/　'+bookLeaves[tab][0]:'登记簿　/　'+zero(d))
 bookSpine(s)
 if(s.search){
  const run=()=>{s.query=(s.typed||'').trim();s.pg=0;s.last=true}
  field('query',51,57,202,21,'多个词用空格隔开',s.typed||'',v=>s.typed=v,run,24)
  key('clearTerms',255,57,27,21,langBook&&locWidth(gameText('清'),true)>21?'×':'清',s.typed||s.query?()=>{s.typed='';s.query='';s.pg=0}:null,'ghost','清空检索词，保留分签')
  key('go',286,57,55,21,'查找',run,'red')
  key('reset',346,57,81,21,normal()?'合查证物':'清空',()=>{s.search=false;s.typed='';s.query='';s.pg=0;s.section=0})
  const list=searchItems(s.query,tab)
  const terms=bookTerms(s.query),rich=terms.length&&list.length>2,per=rich?4:6
  const off=turnPages(list.length,per,330,218,s)
  let active=list[off]
  const shown=list.slice(off,off+per)
  // 标签列随当页最长的类别名一起扩展，四行摘录与普通结果保持相同的左边线。
  const tagRoom=langBook?min(72,max(27,...shown.map(e=>locWidth(lineString(e.kind),true)))):27
  const inset=tagRoom-27
  shown.forEach((e,i)=>{
   const y=84+i*(rich?32:21)
   tag(52,y+3,langBook?cut(e.kind,tagRoom):e.kind,e.kind==='人名'?P.blue:P.coffee)
   if(rich?indexEntry(e,i,y,terms,inset):pencil(93+inset,y,333-inset,e.a,e.b,e.run,'result'+i))active=e
  })
  if(active&&list.length<=2)bookMatch(active,terms)
  if(!list.length){
   const other=tab&&s.query&&searchItems(s.query).length
   text(53,94,s.query?'这页没找到。'+(other?'别的分签里有 '+other+' 条。':'只查到已经接入的住户和手边的纸张。'):bookLeaves[tab][2],365,P.coffee,4)
   if(other)key('showMatches',54,161,131,21,'查全部分签',()=>{s.pg=0;s.section=0},'blue')
   else if(s.query)key('again',54,161,131,21,'重新查找',()=>{s.typed='';s.query='';s.pg=0;trigger('query')},'blue')
  }
  const cap=list.length+' 条',wide=256-tw(cap)
  type(52,221,cut(s.query?'含「'+s.query+'」':tab?bookLeaves[tab][0]+'索引':'全部已见记录',wide),P.coffee)
  right(315,221,cap,P.mark)
  return
 }
 type(51,59,cut(c.title,170),P.mark)
 const yes=g.folders[d]
 const a=yes?yes.a:(s.chosen??=[])
 for(let k=0;k<3;k++){
  let n=c.ids[k],f=F(n),known=g.seen[n],chosen=a.indexOf(n),y=78+k*36
  const h=hit('pick'+k,50,y,166,32,known?(yes?'看原件　':'选取 ')+f.name:'找这件证物',()=>{
   s.error=null
   if(!known)return rewindFor(f)
   if(yes)return inspectFact(n)
   if(chosen>=0)a.splice(chosen,1)
   else{if(a.length===2)a.shift();a.push(n)}
   fx('press')
  })
  const col=chosen>=0?0xfad7a2:h?0xffeabc:known?0xf7e3b7:0xe4c396
  box(52,y+2,165,31,0xad7653);box(51,y,165,31,col)
  box(55,y+1,1,29,0xd19173)
  oval(63,y+15,3,3,0xcea272);oval(63,y+14,2,2,0x744537)
  type(74,y+2,known?f.name:'缺件',chosen>=0?P.mark:known?P.ink:P.coffee,0,chosen>=0?116:135)
  type(74,y+16,known?hm(known.m)+'　'+ROOM[f.cam].spot:g.mode==='hard'?'回放查找':'去'+ROOM[f.cam].spot,P.coffee,0,135)
  if(chosen>=0)tag(193,y+3,String(chosen+1),P.mark)
  if(h)corners(50,y,167,32,P.mark)
 }
 dotted(225,58,177,0xba9266,true)
 if(yes){
  sheetOf(235,55,195,148,0xffebbf,d)
  indexPaper(d,243,61,178)
  if(guidedBy(d))key('vouch',241,196,183,19,'口信　'+RNAME(guidedBy(d)-1),()=>openGuide(d,true),'ghost')
  if(seen.length>=2)key('pair',50,194,74,20,sewn(d)?'读旁注':'并排对照',()=>openThread(d,yes.a),'ghost')
  else key('bookmark',50,194,74,20,'看档案',()=>openPerson(c.lead),'ghost')
  key('go',317,218,111,22,considered(d)<2?'打去问问':currentVerb(d),()=>considered(d)<2?talkTo(d):stepInto(d),'red')
 }else{
  const z=registerCues[d],miss=s.error,err=intFit(0,miss,1)
  type(242,60,err?'退回　缺一处印证':'查号员在找',err?P.mark:P.ink,1)
  const body=err?(miss===0?z.first:z.second):z.question
  text(242,81,body,180,err?P.mark:P.blue,4,14)
  dotted(242,140,180,P.faint)
  if(err){
   const id=indexPair(d)[miss],known=g.seen[id]
   key('trace',242,149,180,23,known?'再看　'+F(id).name:g.mode==='hard'?'回到当天的四条轨道':'追到　'+ROOM[F(id).cam].spot,()=>known?inspectFact(id):g.mode==='hard'?go('replay',{d}):jumpEvent(F(id)),'ghost')
  }else{
   for(let j=0;j<2;j++){
    let n=a[j],y=146+19*j
    micro(244,y+4,'0'+(j+1),P.faint)
    if(n===undefined)type(260,y,'尚未选择',P.coffee)
    else{
     const h=hit('piece'+j,259,y-2,165,17,'读原件　'+F(n).name,()=>inspectFact(n))
     type(260,y,F(n).name,h?P.mark:P.ink);right(418,y,'读',P.mark)
    }
    dotted(242,y+15,178,P.faint)
   }
  }
  if(d>1)key('vouch',241,187,184,22,knownGuide(d)?mayIntroduce(d)?'找引路人　只需一件':'问旧人　缺一件原件':'认一认引路人',()=>openGuide(d),reachableFriend(d)?'blue':'ghost')
  else type(242,192,'点纸签可选中或放回',P.coffee)
  if(seen.length>1)key('pair',50,194,74,20,'并排对照',()=>openThread(d,a),'ghost')
  else key('more',50,194,74,20,'再去找',()=>go('replay',{d}),'ghost')
  key('go',317,218,111,22,(casual()?'代查':'合查')+'　'+a.length+' / 2',()=>askIndex(s,d),'red')
 }
 key('search',127,194,86,20,'全文查找',()=>{s.search=true;s.section=0;s.pg=0},'blue')
 dateSwitch(s,d)
 key('notebook',236,218,71,22,'案卷',()=>go('journal',{d}))
}
panels.library=s=>{
 journalStrip('files')
 const days=Object.keys(g.folders).map(Number).sort((a,b)=>b-a)
 if(langBook)langPair(43,36,173,'晚报剪贴',days.length+' 份',P.ink,P.mark)
 else{type(43,36,'晚报剪贴',P.ink,2);right(216,36,days.length+' 份',P.mark)}
 box(44,54,171,1,P.ink)
 if(s.d&&s.pg==null)s.pg=floor(days.indexOf(s.d)/6)
 const off=turnPages(days.length,6,42,207,s)
 const d=days.slice(off,off+6).includes(s.d)?s.d:days[off]
 days.slice(off,off+6).forEach((n,j)=>{
  pencil(42,59+23*j,175,caseOf(n).title,date(n),()=>s.d=n,'news'+j,n===d,P.ink,22)
 })
 if(d&&g.folders[d]){
  indexPaper(d,259,41,170)
  text(260,183,'登记在'+ROOM[caseOf(d).lead].spot+'名下。',166,P.blue,2)
  const both=!!guidedBy(d)&&sewn(d)
  if(guidedBy(d))key('vouch',257,208,both?45:61,21,'口信',()=>openGuide(d,true),'ghost')
  if(sewn(d))key('pair',both?305:257,208,both?45:61,21,'旁注',()=>openThread(d),'ghost')
  key('go',both?353:324,208,both?76:105,21,currentVerb(d),()=>stepInto(d),'red')
 }else{
  text(43,67,'合查两件证物，或请一位旧相识引路。查号员寄来的剪报夹在这里。',173,P.coffee,7)
  text(260,44,'剪贴簿的扉页上，有人拿蓝笔写了一行小字。\n\n“大家都有说漏嘴的时候，印在纸上的也一样。”',167,P.blue,10)
 }
 key('search',149,207,68,20,'检索',()=>go('directory',{search:true}),'ghost')
}
panels.person=({i})=>{
 const r=ROOM[i],d=i+1,q=caseOf(d),known=g.contacts[i],done=g.decisions[d]
 slip('住户资料',DIST[r.district].area+' / '+idFor(i))
 sheetOf(55,65,86,99,0xffebc7,i)
 mugShot(i,65,71)
 tapeOn(79,59);if(!stillTag(i,54,148,87))micro(79,152,'#'+idFor(i)+' 1986',P.coffee)
 if(langBook&&(tw(r.name)>44||tw('速写')>33)){
  center(48,165,101,r.name,P.mark)
  key('sketch',58,178,82,18,'速写',()=>sketchBook(i),'ghost')
  center(48,198,101,known?r.number:'号码不详',P.coffee)
 }else{
  type(56,175,r.name,P.mark)
  key('sketch',104,171,40,20,'速写',()=>sketchBook(i),'ghost')
  type(64,192,known?r.number:'号码不详',P.coffee)
 }
 type(154,61,r.spot+'　/　'+r.job,P.blue)
 text(154,81,r.about,272,P.ink,4)
 dotted(154,141,271,P.faint)
 text(154,150,done?done.at<=now()?q.ways[done.pick].reply:r.recall:r.recall,272,P.ink,4)
 key('meet',49,217,86,21,done?'回访':'看现场',()=>{
  if(done)return seeChange(d)
  let from=r.district*4+1,day=clamp(from,episode().day,min(daysSeen(),from+3))
  if(district(g.day)===r.district&&!ui.review){switchFeed(i%4);return}
  moment(day,clamp(startAt(day),episode().m,endAt(day)-1),i)
 })
 key('links',142,217,83,21,'街坊',()=>go('district',{id:r.district,i}))
 if(normal()){
  key('day',231,217,85,21,'当天案卷',d<=g.day?()=>go('journal',{d}):null)
  key('go',323,217,105,21,known?'打电话':d<=g.day?'查号':'留意来电',known?()=>talkTo(d):d<=g.day?()=>go('directory',{d}):()=>tell(date(d)+' 留意这条线路'),'red')
 }else key('go',323,217,105,21,'回现场',toWatch,'red')
}

// 索引卡。只显示原来那条能查到的内容，不因预览读掉一封信、收下物证或透露未知号码。
function bookFragment(value,terms,width){
 const data=lineString(value??'').trim().replace(/\s+/g,langLatin()?' ':'　')
 const lower=searchFold(data)
 const indices=terms.map(t=>lower.indexOf(t)).filter(i=>i>=0)
 const start=indices.length?min(...indices):0
 let left=0
 if(twZH(data)>width&&start>6){
  left=start-5
  if(data.charCodeAt(left)>=0xdc00&&data.charCodeAt(left)<=0xdfff)left--
 }
 let text=left?'…':''
 for(let ch of data.slice(left)){
  if(twZH(text+ch+'…')>width)return (langBook?stampWide:'')+text+'…'
  text+=ch
 }
 return (langBook?stampWide:'')+text
}
function indexInk(x,y,label,color,terms){
 const show=lineString(label),a=searchFold(show)
 const mask=new Set()
 for(let key of terms)for(let k=a.indexOf(key);k>=0;k=a.indexOf(key,k+key.length)){
  for(let j=k;j<k+key.length;j++)mask.add(j)
 }
 let i=0,u=x
 for(let ch of show){
  const w=label[0]===stampNarrow?thinGlyph(ch).w:glyph(ch).w
  if(mask.has(i))box(u,y+12,w,1,0xc6362c)
  i+=ch.length;u+=w
 }
 type(x,y,label,color)
}
function indexEntry(e,i,y,words,inset=0){
 const hot=hit('result'+i,50,y,376,32,e.a+'　'+e.b,e.run)
 if(hot)box(90+inset,y,336-inset,31,0xffe8b1)
 const who=langBook?cut(e.b,149):e.b
 indexInk(94+inset,y+2,bookFragment(e.a,words,322-inset-tw(who)),hot?P.mark:P.ink,words)
 indexInk(421-tw(who),y+2,who,P.coffee,words)
 indexInk(94+inset,y+17,bookFragment(e.str,words,327-inset),P.blue,words)
 dotted(91+inset,y+31,335-inset,P.faint)
 return hot
}
function bookMatch(e,words){
 const hot=hit('previewEntry',54,128,368,85,'翻开　'+e.a,e.run)
 sheetOf(54,129,368,83,hot?0xffedc5:0xfde6b4,6)
 const person=e.portrait!=null?ROOM[e.portrait]:null
 const x=person?138:71
 if(person){
  box(58,132,69,78,0x623743);mugShot(e.portrait,59,133)
  tapeOn(72,128,29)
 }else{
  for(let j=0;j<4;j++)oval(61,139+j*21,2,2,0xa96e4c)
 }
 for(let i=0;i<4;i++)dotted(x,152+16*i,414-x,0xd4a16a)
 const area=person?DIST[person.district].area:e.kind+'　摘录'
 const heading=person?e.a+'　'+person.job:bookFragment(e.a,words,235)
 const region=langBook?cut(area,117):area
 indexInk(x,137,langBook?cut(heading,407-x-tw(region)):heading,P.mark,words)
 right(412,137,region,P.coffee)
 const body=person?person.about:bookFragment(e.str,words,965)
 const lines=textRows(body,413-x,3)
 for(let j=0;j<min(3,lines.length);j++){
  let line=lines[j]
  if(j===2&&lines.length>3)line=bookFragment(line,[],398-x)+'…'
  indexInk(x,155+j*16,line,P.blue,words)
 }
 if(hot)corners(53,128,371,86,0xae3b2d)
}
