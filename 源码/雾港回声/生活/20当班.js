// 当班条不写入存档。位置、进度、时限和余钱全部来自此时的总机。
function shiftAction(d=g.day){
 const c=caseOf(d),p=considered(d),seen=found(d),independent=g.mode==='hard'&&!g.hints[d]
 const home=()=>go('journal',{d})
 if(p){
  const next=()=>stepInto(d)
  const lead=RNAME(c.lead)
  if(p===1){
   const n=seen.length
   return {p,verb:n===1?'去查号台问人':'去查号台',line:n===1?'认出旧相识，就能托人引见。也能继续找第二件原件。':'对照查号台的问题，挑两份能互相印证的原件。',next}
  }
  if(p===2)return {p,verb:'拨给'+lead,line:'查到了 '+ROOM[c.lead].number+'。听清对方的问题，挑出一件能回答的东西。',next}
  if(p===3)return {p,verb:g.puzzles[d]?'接着复原':'去复原台',line:'到台灯下，把听到的事亲手试一遍。找不到头绪时，拉开提示。',next}
  if(p===4)return {p,verb:'去接线',line:'接过去之前，三个去向都能先听听。最后一回由你决定。',next}
  return {p,verb:'回访现场',line:'这条线接完了。回去看看那里变了什么。'+(shiftSlips().length?'交班前别忘了右边的约定。':'愿意的话，翻翻以前漏接的案子。'),next}
 }
 if(independent)return {p,verb:'打开案卷',line:c.words,next:home}
 const left=(g.folders[d]?[needed(d)]:c.ids).filter(n=>!g.seen[n]).map(F)
 const onAir=left.find(a=>d===g.day&&anytime(g.m,a)),q=onAir||left[0]
 if(!q)return {p,verb:'打开案卷',line:c.words,next:home}
 const when=onAir?'此刻':hm(q.start)
 const verb=onAir?'看'+feedName(q.cam):(passed(q)?'回看 ':'等到 ')+when
 const line=onAir?'这会儿，'+feedName(q.cam)+'里有动静。点画面里能留下的物件。':
  passed(q)?feedName(q.cam)+'在 '+when+' 有动静。回放也能点物件留底。':
  feedName(q.cam)+'还没录到这段。可以先看别处，也可以等到 '+when+'。'
 const next=()=>{
  if(!onAir)return jumpEvent(q)
  ui.review=null;ui.side=null;ui.quad=false;ui.intro=null;ui.playing=false;g.cam=q.cam
  go('watch');tubeFX.forget()
  tell('画面已停下。找找能留底的东西。',3.5)
 }
 return {p,verb,line:!seen.length&&d===1&&onAir?c.words:line,next,q}
}
function shiftSlips(){
 const d=g.day,i=district(d),rows=[]
 function add(id,kind,label,due,fn,cost=0){
  rows.push({id,kind,label,due,fn,cost})
 }
 if(kioskOpen(i)){
  const k=kioskData(i)
  add('bell',k?.heard?'回拨':'来电','公话 '+handsetNo(i),streetLast(i),()=>returnStreet(i),k?.walked?0:tripFare(i))
 }
 for(const j of pendingDay(d)){
  add('side'+j.id,'私事',j.title,j.due,()=>go('errand',{id:j.id}),jobParts(j).tm)
 }
 if(pairReady(i)&&!g.cross[i])add('relay','串线',RNAME(CROSS[i].from)+'的口信',i*4+4,()=>go('relay',{i}),18)
 if(tramLive(i))add('tram','电车',nextPassenger(i)+(onCar(i)?'还在等':'在南街'),carLast(i),()=>carArchive(i),onCar(i)?0:50)
 return rows.sort((a,b)=>a.due-b.due)
}
function looseEnds(){
 let list=[]
 for(let d=g.day-1;d>0;d--)if(!answered(d))list.push({id:'old'+d,kind:zero(d)+' 班',label:caseOf(d).title,due:0,tail:['留底','查号','求证','复原','接线'][considered(d)],fn:()=>go('journal',{d})})
 return list
}
function openDuty(){
 if(!normal()||g.report||g.end||g.final)return
 go('duty',{old:false,pg:0})
}
function pressDuty(){
 if(normal())openDuty()
 else go('settings')
}
