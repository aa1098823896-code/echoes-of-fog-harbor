// 显像管里可留下现场物件，也可把一段时间标到带上；右栏不遮挡主图。
const found=d=>caseOf(d).ids.filter(k=>g.seen[k])
const answered=d=>!!g.decisions[d]
const needed=d=>caseOf(d).ids[caseOf(d).ask[1]]
const phaseOf=d=>answered(d)?5:g.puzzles[d]?.solved?4:g.listened[d]?3:g.folders[d]?2:readyIndex(d)?1:0
const considered=d=>answered(d)?5:g.puzzles[d]?.solved?4:g.listened[d]?3:g.folders[d]&&g.seen[needed(d)]?2:readyIndex(d)&&!g.folders[d]?1:0
function capture(q){
 if(!normal())return visitTask(q)
 if(!q||!anytime(episode().m,q)||episode().day!==q.day||episode().cam!==q.cam)return tell('这件东西已经收走了，试试录像。')
 const known=g.seen[q.id]
 ui.playing=false;ui.intro=null;ui.inspect=false
 if(!known){
  g.seen[q.id]={at:now(),m:episode().m,day:q.day,replay:!!ui.review};g.rooms[q.cam]=1;g.today.seen++
  log((ui.review?'回放':'现场')+' · '+ROOM[q.cam].spot+' / '+q.name,2)
  if(q.link==='main'){
   g.job=q.day
   if(found(q.day).length===2&&!g.folders[q.day]&&!g.letters.some(a=>a.route==='directory'))letter('查号台','可以合查两条线索','挑两张纸签合查，或者点「并排对照」，在两件原件上拉一根红线。往后还可以拿一件原件，找接过的旧案当事人引路。','directory',q.day)
  }else{
   const j=ERRANDS[q.order]
   letter(ROOM[j.lead].name,j.title,j.request,'errand',j.id)
  }
 }
 ui.side={id:q.id,pg:0,fresh:!known}
 speak(q.name+'。'+q.text)
}
function closeSide(){ui.side=null;ui.focus=''}
function recordClip(c){
 const {day,m}=episode(),o=shutterAt(c,day,m)
 if(o&&!o.pass)return tell('这段是留给他们的，没法录带。')
 const last=g.clips.find(a=>abs(a.m-m)<1&&a.day===day&&a.cam===c)
 if(last)return tell('这段已经留过了')
 if(g.clips.length>=tapeLimit())return tell('带子用完了，去回看页整理')
 g.clips.unshift({day,m,cam:c,owner:g.day,text:(visible(day,m,c).find(q=>q.say)?.say||ROOM[c].spot),index:++g.step})
 fx('snap');tell('已录下 '+hm(m)+'　'+ROOM[c].spot)
}
const tapeLimit=()=>g.gear.tape?80:24
// 照片只按原生像素裁取。超过六行的长题字可以翻页，不挤进右边框。
function localizedEvidenceStrip(info,q,m){
 const title=textRows(q.name,73,2),tall=title.length>1
 const rows=drawerLines(q),many=rows.length>6||(title.length>2&&rows.length>5)
 const n=many?Math.ceil(rows.length/5):1,pg=clamp(0,info.pg||0,n-1)
 const visible=many?rows.slice(pg*5,pg*5+5):rows
 const dy=many||visible.length>=5?12:14
 const base=many?89:max(149-visible.length*dy,visible.length===6?77:87)
 const y=max(tall?50:37,20+title.length*12+3),h=min(47,base-y-3)
 box(320,19,93,y-22,0x402533)
 title.forEach((s,i)=>type(322,20+12*i,s,C.gold))
 metalIcon('closeSide',395,19,18,15,'close',closeSide,'继续观察')
 const hot=hit('detail',322,y,89,149-y,'翻看原件和完整记录',()=>inspectFact(q.id))
 const warm=hot?C.gold:0x805b4f
 box(323,y,87,h,0x120e1b);box(324,y,85,h-1,0x4c3940)
 photoClip(326,y+2,q.cam,q.day,m,81,h-6,q.id,true)
 for(let i=0;i<10;i++){box(327+i*8,y,4,1,warm);box(327+i*8,y+h-3,4,1,warm)}
 if(h>=30){box(326,y+h-11,26,7,C.black);micro(328,y+h-10,hm(m),C.gold)}
 if(many){
  const label=(pg+1)+'/'+n+(pg+1===n?' ‹':' ›')
  key('filmNext',365,y+h-20,43,18,label,()=>{info.pg=(pg+1)%n;fx('tick')},'lit',label)
 }
 visible.forEach((s,i)=>type(325,base+i*dy,s,hot?C.gold:C.text))
 if(hot)corners(323,y,87,h,C.gold,4)
}
function sideDrawer(info){
 const q=F(info.id),id=q.id,m=g.seen[id].m,isMain=q.link==='main',phase=phaseOf(q.day)
 const col=0x231d2c
 box(...channel,col)
 if(langBook)localizedEvidenceStrip(info,q,m)
 else{
 box(320,19,93,15,0x402533)
 type(322,20,cut(q.name,73),C.gold)
 metalIcon('closeSide',395,19,18,15,'close',closeSide,'继续观察')
 const hot=hit('detail',322,35,89,114,'翻看原件和完整记录',()=>inspectFact(q.id))
 const warm=hot?C.gold:0x805b4f
 box(323,37,87,47,0x120e1b);box(324,37,85,46,0x4c3940)
 photoClip(326,39,q.cam,q.day,m,81,41,q.id)
 for(let i=0;i<10;i++){box(327+i*8,37,4,1,warm);box(327+i*8,81,4,1,warm)}
 box(326,73,26,7,C.black);micro(328,74,hm(m),C.gold)
 const pages=drawerLines(q)
 const a=88+floor((4-pages.length)*6)
 pages.forEach((s,i)=>type(325,a+i*14,s,hot?C.gold:C.text))
 if(hot)corners(323,36,87,48,C.gold,5)
 }
 let label=isMain?['翻开案卷','合查线索','给他去电','动手复原','接通两端','重访此案'][phase]:'帮个忙'
 if(isMain&&phase===1)label=currentVerb(q.day)
 if(isMain&&phase===2)label=considered(q.day)===2?'拨号求证':'找缺的原件'
 key('more',324,150,85,17,'看原件',()=>inspectFact(id),'charcoal')
 const trace=isMain&&q.day===g.day&&g.day>1&&ui.apprentice&&g.mode!=='hard'&&considered(q.day)===0
 key('go',324,170,85,19,trace?'找下一件':label,()=>trace?shiftAction(q.day).next():isMain?stepInto(q.day,q.id):go('errand',{id:q.order}),'lit')
}
function inspectFact(id){go('evidence',{id})}
// 外语版保留机关上要找的原始字形。只在对应物证的背签上补印该条证词提到的记号。
function originalMarks(q){
 if(q[0]==='types')return q[1]
 if(q[0]==='ribbon')return [0,1].map(i=>q[i+1].repeat(2).slice(q[i+3],q[i+3]+4)).join(' / ')
 return ''
}
function evidenceMark(f){
 if(!gameLang.startsWith('zh')&&f.day===42&&f.order<2){
  // 第一张清样说首字带「井」、第二字与「去」相反。门楣上留下「进」「旁」和耳朵。
  const strip=f.order?['进','','旁','听']:['进','来','','']
  box(146,158,79,19,P.coffee);box(145,157,79,19,P.light);box(145,157,2,19,P.mark)
  strip.forEach((ch,i)=>{
   const x=151+i*18
   outline(x,159,14,14,P.faint)
   if(ch)proofSymbol(x+3,162,ch,P.mark)
   else p(x+6,165,P.faint)
  })
  return
 }
 const marks=({10:['欠 · ·','· 电 ·','· · 费'],32:['原 · · 回','亲 · · 免'],42:['井　去 ↔','进 · 旁 耳']})[f.day]?.[f.order]
 if(!marks)return
 const w=twZH(marks,1)+14,x=224-w
 box(x+1,158,w,19,P.coffee);box(x,157,w,19,P.light)
 box(x,157,2,19,P.mark);centerZH(x,160,w,marks,P.mark,1)
}
panels.evidence=s=>{
 const {id}=s,q=F(id),e=g.seen[id],r=ROOM[q.cam],isMain=q.link==='main'
 slip((s.photo?'现场记录':'物证袋')+'　/　'+q.name,zero(q.day)+' - '+zero(isMain?q.order+1:4))
 const swap=()=>{s.photo=!s.photo;fx('press')}
 sheetOf(48,59,184,124,0xbc8f72,id)
 if(s.photo)photoClip(52,63,q.cam,q.day,e.m,176,116,id)
 else {folio.draw(id,52,63);if(langBook&&isMain)evidenceMark(q)}
 if(hit('turn',51,62,178,118,s.photo?'再看原件':'翻到现场',swap,'object'))corners(51,62,178,118,C.gold)
 key('object',48,189,50,20,'原件',()=>s.photo=false,s.photo?'paper':'blue')
 key('photo',100,189,50,20,'现场',()=>s.photo=true,s.photo?'blue':'paper')
 if(isMain&&normal())key('pair',153,189,79,20,sewn(q.day)?'读旁注':'并排对照',()=>openThread(q.day,[id]),'ghost')
 else right(230,193,isMain?'主案':'私事',P.coffee)
 type(245,62,date(q.day)+'　'+hm(e.m),P.mark)
 type(245,80,r.spot,P.coffee,0,148);right(425,80,'#'+idFor(q.cam),P.coffee)
 dotted(244,98,181,P.faint)
 const voice=q.say?'“'+q.say+'”':'录音里只有电流声。'
 const flex=langBook&&(textRows(q.text,186,4).length>4||textRows(voice,186,3).length>3)
 if(flex){
  const count=min(8,textRows(q.text,186,4).length)
  text(244,100,q.text,186,P.ink,count,12)
  dotted(244,102+count*12,181,P.faint)
  text(244,106+count*12,voice,186,P.blue,9-count,12)
 }else{
  text(244,103,q.text,186,P.ink,4,14)
  dotted(244,163,181,P.faint)
  text(244,170,voice,186,P.blue,3,14)
 }
 key('revisit',49,218,95,22,'重看现场',()=>moment(q.day,e.m,q.cam))
 key('addNote',148,218,71,22,'记一笔',()=>openScratch(q))
 if(noClock()){
  key('more',226,218,83,22,'选景册',()=>go('journal'))
  key('go',315,218,114,22,'回到现场',toWatch,'red')
  return
 }
 key('more',225,218,85,22,'同日记录',()=>go('journal',{d:q.day}))
 key('go',316,218,113,22,isMain?currentVerb(q.day):'居民私事',()=>isMain?stepInto(q.day,id):go('errand',{id:q.order}),'red')
}
const verbs=['回看动静','合查线索','拨号求证','复原现场','决定去向','看后续']
function currentVerb(d){return considered(d)===1&&found(d).length===1?'找引路人':verbs[considered(d)]}
function stepInto(d,id=null){
 if(!normal())return go('journal')
 const p=considered(d),c=caseOf(d)
 g.job=d
 if(p===0){
  if(ui.page!=='journal')return go('journal',{d})
  return g.folders[d]?rewindFor(F(needed(d))):go('replay',{d})
 }
 if(p===1)return go('directory',{d,chosen:id!=null&&g.seen[id]?[id]:[]})
 if(p===2)return talkTo(d)
 if(p===3)return openPuzzle(d)
 if(p===4)return openWire(d)
 go('consequence',{d})
}
function jumpEvent(q){
 if(g.mode==='hard'&&!g.seen[q.id]&&!g.hints[q.day])return rewindFor(q)
 if(!passed(q))return waitFor(q.day,q.m+.03,q.cam)
 const e=g.seen[q.id]
 let m=e?.m??min(q.m+.1,q.day===g.day?g.m:q.m+.1)
 moment(q.day,m,q.cam)
}
function nextSignal(){
 if(!normal())return modeAdvance()
 if(g.mode==='hard')return seekBy(30)
 const ep=episode(),last=ep.day===g.day?endAt(g.day):endAt(ep.day),cap=ui.review&&ep.day===g.day?g.m:last
 let q=FACTS.filter(a=>a.day===ep.day&&a.m>ep.m+.02&&a.m<=cap&&!g.seen[a.id]).sort((a,b)=>a.m-b.m)[0]
 if(!q){
  if(ui.review)return leaveReel()
  let prev=FACTS.filter(a=>a.day===g.day&&!g.seen[a.id]&&a.m<=g.m).sort((a,b)=>a.m-b.m)[0]
  if(prev)return go('replay',{d:g.day})
  return answered(g.day)?closeDay():go('journal',{d:g.day})
 }
 if(ui.review)return moment(ep.day,q.m+.03,q.cam)
 waitFor(q.day,q.m+.03,q.cam)
}
function openPerson(i){g.rooms[i]=1;go('person',{i})}
function phaseText(d){
 const r=caseOf(d),p=considered(d)
 if(p===0&&g.folders[d])return '接线人还在等你拿出一件东西。\n“'+r.ask[0]+'”'
 if(!p)return found(d).length?'收好这一份。再从另一处找一件能互相印证的东西。':'先读左边的留言。现场点物件就能留底，错过了可以回看。'
 if(p===1)return reachableFriend(d)&&found(d).length===1?'有人认得这件东西。查号台翻名片，旧相识或一段十秒日常都能引路。也能再找一件能对上的原件。':registerCues[d].question
 if(p===2)return RNAME(r.lead)+'的号码是 '+ROOM[r.lead].number+'。对方要你拿出一件东西。\n“'+r.ask[0]+'”'
 if(p===3)return r.reply
 if(p===4)return r.truth
 return r.ways[g.decisions[d].pick].reply
}
function journalStrip(tab='main'){
 ledgerBook()
 if(noClock()){
  paperTabs([['journal',freeView()?'选景':'委托'],['notes','手记'],['clips','录带'],['vault','存档']],tab,n=>{if(n!==tab)go(n,{},true)})
  leaveX(425,12);watchCorner();return
 }
 paperTabs([['main','案卷'],['jobs','私事'],['link','串线'],['chase','追影'],['pledges','回望'],['notes','手记'],['files','旧闻'],['log','记录'],['wall','门牌']],tab,n=>{
  if(n===tab)return
  if(n==='chase')return openPhotos()
  if(n==='wall')return oldWall(undefined,true)
  if(n==='pledges')return go('pledges',{},true)
  go(({main:'journal',jobs:'errands',link:'relay',notes:'scratch',files:'library',log:'log'})[n],{},true)
 })
 leaveX(425,12);watchCorner()
}
panels.journal=s=>{
 if(!normal())return modeJournal(s)
 journalStrip()
 const d=s.d??g.job,c=caseOf(d),r=ROOM[c.lead],progress=found(d).length,p=considered(d)
 type(44,35,zero(d)+'  '+c.title,P.ink,1)
 box(45,53,171,2,P.ink)
 type(45,60,date(d)+'　'+r.spot,P.coffee)
 lined(45,91,171,4,15)
 text(45,78,c.story,172,P.ink,4)
 type(45,148,'待核实',P.mark,2);dotted(99,154,117,P.faint)
 text(45,168,c.words,172,P.blue,3)
 if(d>1)key('prev',42,213,46,18,'前日',()=>{s.d=d-1;s.help=0})
 center(89,217,84,d===g.day?'今天':zero(d)+' / '+zero(g.day),P.coffee)
 if(d<g.day)key('next',171,213,46,18,'次日',()=>{s.d=d+1;s.help=0})
 type(261,35,'现场留底',P.coffee)
 right(430,35,progress+' / 3',P.mark)
 c.ids.forEach((n,k)=>{
  let q=F(n),seen=g.seen[n],help=g.hints[d]||0,plain=g.mode!=='hard'||help
  let name=seen?q.name:plain?ROOM[q.cam].spot:'未辨来向'
  let tail=seen?'原件':plain?help>=1||g.mode==='calm'?hm(q.m):passed(q)?'曾有动静':'尚未出现':'···'
  let y=52+22*k
  if(seen)tickMark(262,y+10,P.mark)
  else outline(262,y+7,7,7,P.faint)
  pencil(275,y,157,name,tail,()=>seen?inspectFact(n):plain&&(help>0||g.mode==='calm')?jumpEvent(q):rewindFor(q),'clue'+k,false,seen?P.ink:P.coffee,21)
 })
 const tip=g.hints[d]||0
 const lead=p===0?g.folders[d]?F(needed(d)):c.ids.map(F).find(q=>!g.seen[q.id]):null
 let message=phaseText(d)
 if(lead&&tip>0)message='查'+ROOM[lead.cam].spot+'，'+hm(lead.m)+' 左右。'+(tip>1?'留意「'+lead.name+'」。点上方对应的一行可以直接去。':'再看一遍当天的录像。')
 text(261,126,message,172,P.blue,5,15)
 if(p===5&&sewn(d))key('pair',259,204,65,22,'读旁注',()=>openThread(d),'ghost')
 else if(p===5)stampMark(262,205,'已接',P.mark)
 else if(p===0&&tip<2)key('hint',259,204,65,22,'求提示',()=>{g.hints[d]=tip+1},'ghost')
 else key('note',259,204,65,22,'手记',()=>go('scratch'))
 key('go',332,204,100,22,p===0&&tip&&lead?'去这段':currentVerb(d),()=>p===0&&tip&&lead?jumpEvent(lead):stepInto(d),'red')
}

