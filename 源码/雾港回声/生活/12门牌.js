// 一条旧门牌需要今天的两个实物和七年前的一个瞬间。进度跟着玩家走，误认可以重查。
const deedChoices=['实名上报','只留代号','归还原件']
const ledgerLine=i=>g.network.census?.[i]
const blankLine=()=>({pins:[false,false],notes:[-1,-1],miss:0,near:0,frame:null,choice:null,at:0})
const setLine=i=>{
 const ledger=g.network.census??={}
 return ledger[i]??=blankLine()
}
const openedLine=i=>census[i].day<=g.day
const namedLine=i=>ledgerLine(i)?.choice!=null
const fileCount=()=>census.filter(z=>namedLine(z.i)).length
const typeCount=k=>census.filter(z=>ledgerLine(z.i)?.choice===k).length
const heldWord=()=>census.filter(z=>ledgerLine(z.i)?.choice===z.wants).length
const hasDocket=()=>census.some(z=>openedLine(z.i)&&!namedLine(z.i))
const firstDocket=()=>(census.find(z=>openedLine(z.i)&&!namedLine(z.i))||census.filter(z=>openedLine(z.i)).at(-1))?.i??0
const pairedSlip=i=>ledgerLine(i)?.pins.every(Boolean)
const inMemory=(z,f)=>Number.isInteger(f)&&f>=z.mark[0]&&f<=z.mark[1]
function receiveDoor(){
 let z=census.find(z=>z.day===g.day)
 if(!z)return
 const text=z.i===0?'七年前，有十七户人被并成一户。两个人还记得我。找出他们说的两件东西，再从旧影里替我按下一刻。信都搁在墙上的地图背面。':'“'+z.anchors[0][2]+'”\n\n另一半压在地图底下。拆线前替我把那天的事弄清。'
 letter('没有门牌的人',idFor(z.i)+'　'+z.title,text,'census',z.i)
}
function oldWall(i=firstDocket(),rep=false){
 if(!normal())return go('district')
 ui.playing=false;ui.intro=null;ui.side=null
 go('wall',{i},rep)
}
function pinTheSlip(s,z,side){
 const [a]=z.anchors[side]
 if(!openedLine(z.i))return tell('这一封还在路上')
 const matching=ledgerLine(z.i)?.pins[side]
 // 场景按街区编号摆放。明查过的角落保留铅笔记号，不用重复看说明。
 const old=ledgerLine(z.i)?.notes[side]??-1
 const c=matching?a:old>=0?floor(old/3):floor(a/4)*4+(z.i+side*2)%4
 go('landmark',{i:z.i,c,k:matching?z.anchors[side][1]:old>=0?old%3:-1,side,help:0})
}
function roomTime(c){
 const d=min(floor(c/4)*4+4,g.day),m=min(d===g.day?g.m:1300,d===1?1060:984)
 const blocked=shutterAt(c,d,m)
 if(blocked&&!blocked.pass)return [d-1,1056]
 return [d,m]
}
function examineLead(s,k){
 const [d,m]=roomTime(s.c),z=census[s.i]
 s.k=k;s.warn='';s.help=0
 if(g.end||g.final||g.report||ledgerLine(z.i)?.pins[s.side])return
 noteCorner(s.c,k,d,m)
 setLine(s.i).notes[s.side]=s.c*3+k
}
function pinObject(s){
 const z=census[s.i],[c,k]=z.anchors[s.side]
 if(s.k<0)return tell('先在屋里挑一件东西')
 if(!openedLine(s.i)||g.end||g.report||g.final||ledgerLine(s.i)?.pins[s.side])return back()
 const a=setLine(s.i)
 if(c!==s.c||k!==s.k){
  a.miss++;fx('fail')
  s.warn=c===s.c?'人对了，东西对不上。':'这户没认出来。换个地方找。'
  return
 }
 a.pins[s.side]=true
 a.notes[s.side]=s.c*3+s.k
 log('门牌 '+idFor(s.i)+'　'+RNAME(c)+'认出了'+detailsOf(c)[k][4],2)
 fx('press');back();tell('别好了　'+detailsOf(c)[k][4])
}
function playMemory(i,rep=false){
 let a=ledgerLine(i)
 if(!a?.pins.every(Boolean))return tell('先找到信里的两件东西')
 ui.playing=false
 go('negativeStory',{i,f:a.frame??0,move:a.frame==null&&!ui.dim,origin:ui.t,hint:0},rep)
}
function scanTime(s){
 if(!s.move)return s.f
 return floor(mod(s.f+max(0,ui.t-s.origin)*8,101))
}
function pinTime(s,f,start=false){
 s.f=clamp(0,R(f),100);s.origin=ui.t;s.move=start;s.miss=false
}
function switchProjector(s){
 pinTime(s,scanTime(s),!s.move)
 fx('press')
}
function keepMemory(s,valid){
 const z=census[s.i],f=scanTime(s)
 pinTime(s,f)
 if(g.report||g.final||g.end||!pairedSlip(s.i))return
 const a=setLine(s.i)
 if(a.frame!==null)return
 if(valid&&inMemory(z,f)){
  a.frame=f
  log('门牌 '+idFor(s.i)+'　'+z.name+'　认出旧影',2)
  s.hint=0;s.miss=false;fx('snap');fx('win',.15)
 }else{
  a.near++;fx('fail')
  s.miss=f<z.mark[0]?'太早。再往后放一点。':f>z.mark[1]?'错过了。把带子往回拖。':'时机没错，再看看别的地方。'
 }
}
function pledgeDeed(i,k){
 let z=census[i],a=ledgerLine(i)
 if(!z||!openedLine(i)||!intFit(0,k,2)||a?.frame==null||namedLine(i)||g.day<z.day||g.report||g.final||g.end)return
 const wanted=z.wants===k
 const change=casual()?['实名领取十七元。','代号领取六元。','原件由本人拿走，局里不会留底。']:['拿十七元。寄出姓名，暴露上升八点。','拿六元。局里只知道代号。','这份不给钱，暴露降低五点。']
 const text=change[k]+(wanted?'这正是当事人的要求，得到两份信任。':'对方请你'+deedChoices[z.wants]+'。改主意会失去一份信任。')
 ask('给'+z.name+deedChoices[k]+'？',text,()=>{
  save('decision')
  a.choice=k;a.at=now()
  if(k!==2)balance(k===0?17:6,'旧户核验')
  addHeat([.8,0,-.5][k],'旧户')
  g.trust+=wanted?2:-1
  for(const [c] of z.anchors)g.favor[c]=standing(c)+(wanted?1:-1)
  letter(z.name,'门牌 '+idFor(i)+'　回信',z.replies[k],'census',i)
  if(fileCount()===8)letter('听证厅','门口加了座位','收了八份旧户处理单。末班那夜，听证席可以把门打开，让一户一户自己开口。','census',i)
  log('门牌 '+idFor(i)+'　'+deedChoices[k]+'　'+(wanted?'如约':'改口'),3)
  fx('snap');fx('mail',.17);stampTrophies();save()
 },'盖章')
}
function validCensus(n,a){
 if(n==null)return true
 if(!['hard','normal','calm'].includes(a.mode))return false
 return numbered(n,0,16,(v,i)=>{
  let z=census[i]
  if(!v||a.day<z.day||!Array.isArray(v.pins)||v.pins.length!==2||v.pins.some(p=>typeof p!=='boolean'))return false
  if(!nums(v.notes,2,-1,143)||!intFit(0,v.miss,1e7)||!intFit(0,v.near,1e7))return false
  for(let j=0;j<2;j++){
   let [c,k]=z.anchors[j],l=v.notes[j]
   if(l!==-1&&floor(l/12)!==floor(c/4)||v.pins[j]&&l!==3*c+k)return false
  }
  if(v.frame!==null&&(!v.pins.every(Boolean)||!inMemory(z,v.frame)))return false
  if(v.choice===null)return v.at===0
  return intFit(0,v.choice,2)&&v.frame!==null&&fitNum(v.at,timeVal(z.day,420),timeVal(a.day,a.m))
 })
}
