// 屋里的东西留在当前一盘存档里，旧进度在第一次离座时才会有这里的记录。
const upstairs=()=>g?.network.loft
const keeps=i=>upstairs()?.answers[i]
const writtenBack=()=>Object.keys(upstairs()?.answers??{}).length
function openLoft(){
 if(!normal()||g.end||g.final||g.report)return tell('下班前，到窗边来坐坐。')
 let room=g.network.loft??={open:false,pet:[],tea:[],answers:{},turned:[]}
 ui.playing=false;ui.intro=null
 go('attic',{open:room.open,markers:false})
 foley('step',.08,0,true,.62);foley('step',-.17,.19,true,.53)
}
function validLoft(a){
 const h=a.network.loft
 if(h==null)return true
 const obtained=i=>Object.keys(a.decisions).filter(d=>district(+d)===i).length>=2
 return isObj(h)&&typeof h.open==='boolean'&&nums(h.pet,null,1,a.day)&&distinct(h.pet)&&nums(h.tea,null,1,a.day)&&distinct(h.tea)&&
  nums(h.turned,null,0,11)&&distinct(h.turned)&&h.turned.every(obtained)&&numbered(h.answers,0,11,(v,k)=>h.turned.includes(k)&&(intFit(0,v,1)||strFit(v,20)&&v.trim()&&!/[\u0000-\u001f]/.test(v)))&&
  (h.letter==null||isObj(h.letter)&&intFit(0,h.letter.to,1)&&nums(h.letter.ids,3,0,11)&&distinct(h.letter.ids)&&h.letter.ids.every(i=>h.answers[i]!=null))
}
function togglePane(s){
 let r=upstairs()
 s.open=r.open=!r.open
 foley('door',-.2,0,true)
 if(s.open)foley(daylight(g.m/60,g.day).rain>.2?'cloth':'gull',.19,.35,true,.84)
}
function sitDown(s,k){
 const r=upstairs(),pet=k==='cat',today=pet?r.pet:r.tea
 if(!today.includes(g.day)){
  today.push(g.day)
  if(pet){
   const a=g.sleep
   g.sleep=min(100,g.sleep+4)
   if(today.length===3)letter('房东','它叫两分','猫蹲在你房门口把钱吐出来了。两分钱。丢进电话亭，够给家里打一通。你下回就这么叫它，它回头的。','life')
   tell((today.length>=3?'两分':'小黑猫')+'把头搁到了你手上。'+(g.sleep>a?'精力 +'+(R(g.sleep)-R(a)):''),2.4)
   log('在家陪猫坐了一会儿')
  }else{
   const a=g.health
   g.health=min(100,g.health+2)
   tell('喝了点温水。'+(g.health>a?'健康 +'+(R(g.health)-R(a)):''),2)
  }
 }else tell(pet?'它把另一只耳朵转了过来。':'杯子里还剩一点温水。',1.8)
 s.act=k;s.actionTime=ui.dim?2:ui.t
 if(pet){
  foley('cloth',-.41,.27,true,.8)
  for(let i=0;i<12;i++)soundBit('bandpass',159+i%2*30,2,.042,.19,-.37,.4+i*.122,true,.055)
 }else{
  foley('glass',.14,.67,true,.56);foley('glass',.14,4.47,true,.51)
 }
}
function windowGuest(){
 if((upstairs()?.pet.length||0)<3||!normal())return
 const t=ui.dim?2:ui.t
 oval(12,94,14,4,0x170f26)
 catAt(18,91,t,0x160f22,0xffa668)
}
function trunkEntry(){go('casket',{})}
const homeMail=()=>upstairs()?.letter
const readyHome=()=>!!homeMail()&&g.books.length>=2
const homeLine=i=>typeof keeps(i)==='string'?keeps(i):cedar[i][4][keeps(i)]
function homeEcho(){
 let to=homeMail().to,id=homeMail().ids[2]
 if(to)return '信角盖着今天的日戳。小满，过一年再拆吧。'
 const v=keeps(id)
 return '她听了很久。“'+(typeof v==='string'?'再念一遍吧。这次我记到纸上。':echoLines[id][v])+'”'
}
function turnRelic(s){
 const r=upstairs()
 if(!r||!chapterFound(s.i))return
 if(!r.turned.includes(s.i))r.turned.push(s.i)
 s.face=!s.face;fx(s.i===6?'tick':'mail')
}
function memoryDraft(i){
 if(!chapterFound(i))return
 go('cedarItem',{i,face:upstairs().turned.includes(i)})
}
function copyLine(s,v){
 if(!s.face)return
 const h=upstairs()
 if(homeMail()?.ids.includes(s.i))return tell('这行已经封进信里，先去拆封。')
 if(typeof v==='string'){
  v=v.replace(/[\u0000-\u001f]/g,'').trim()
  if(!v||v.length>20)return tell('请把想写的话留在二十个字以内。')
 }
 h.answers[s.i]=v
 s.hand=false;ime.blur();fx('press');s.done=true
 speak('写下了　'+homeLine(s.i))
}
function openHomeMail(immutable=false){
 if(!upstairs())return
 const q=homeMail()
 go('postbag',{ids:q?[...q.ids]:[],to:q?.to||0,read:immutable})
}
function attachLine(s,i){
 if(!upstairs()||s.read||homeMail()||keeps(i)==null)return
 const a=s.ids
 if(a.includes(i))s.ids=a.filter(k=>k!==i)
 else if(a.length<3)a.push(i)
 else return tell('信上只写三行。点一下已经别好的纸签可以取下。')
 fx('mail')
}
function sealHomeMail(s){
 const h=upstairs()
 if(!h||s.read||g.end||g.final)return
 if(h.letter)return ask('拆开这封信？','三行都还在，可以调换顺序、改写或换个收信人。',()=>{delete h.letter;fx('mail')},'拆开')
 if(s.ids.length!==3||s.ids.some(i=>keeps(i)==null))return tell('还差 '+(3-s.ids.length)+' 行。每件旧物可以写一行。')
 h.letter={ids:[...s.ids],to:s.to};fx('snap')
 log('封好了一封给'+(s.to?'一年后自己':'林鹭')+'的信。')
 tell(readyHome()?'末班电话接到家里，带上这封信。':'再收齐两段街区留音，末班电话接到家里。',4)
}

