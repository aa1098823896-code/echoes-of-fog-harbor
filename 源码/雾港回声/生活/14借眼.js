const reachable=c=>normal()&&c<g.day&&!!g.contacts[c]&&!g.end&&!g.final&&!g.report
const answeredRoom=c=>!!g?.network?.windows?.heard[c]
const joinedBy=i=>g?.network?.windows?.joins[i]
const joinedCount=()=>Object.keys(g?.network?.windows?.joins||{}).length
function coveringAt(c,d,m){
 const v=joinedBy(floor(c/4)),s=v?.used
 return !!(normal()&&v?.c===c&&s?.d===d&&m>=s.m-70&&m<s.m)
}
const routeThrough=()=>g.network.windows??={heard:{},joins:{},jobs:{}}
function blindRoom(c){
 if(!normal())return true
 const a=shutterAt(c,g.day,g.m)
 return !!(a&&!a.pass)
}
function callInPlace(s,x,y){
 if(!normal()||s.shade&&!s.shade.pass)return
 const [u,v]=studio.callPost[s.c],known=reachable(s.c)
 if(hit('wallPhone',x+u-9,y+v-12,19,25,known?'打给'+RNAME(s.c):'问问这部电话的主人',()=>known?talkTo(s.c+1):openPerson(s.c),'object')||ui.inspect)corners(x+u-9,y+v-12,19,25,C.gold,4)
}
function startAnswer(s){
 Object.assign(s,{began:ui.t,noise:-1,clack:false,swap:false,miss:null,glance:null})
}
function exchangeAsk(s){
 if(blindRoom(s.line))return tell('约好的清晨，只有话音。')
 if(!g.listened[s.line+1])return tell('先念右边的东西，让对方认出你。')
 s.swap=!s.swap;s.miss=null;s.glance=ui.t;ui.focus='';ui.note=''
}
function sayWhat(s,k){
 const c=s.line,i=floor(c/4)
 if(!s.swap||!reachable(c)||blindRoom(c)||!g.listened[c+1])return
 s.glance=ui.t;ui.focus=''
 if(k!==otherSide[c][0]){s.miss=k;fx('fail');return}
 if(!answeredRoom(c)){
  routeThrough().heard[c]={at:now(),k}
  log('借眼　'+ROOM[c].name+'认出了'+detailsOf(c)[k][4],3)
  g.favor[c]=standing(c)+1
 }
 s.miss=null;fx('mail');fx('clue',.12)
}
function hangUp(s){
 Object.assign(s,{line:null,no:'',tone:'',bad:false,chat:null,swap:false,miss:null})
 fx('press')
}

const borrowedFrom=c=>floor(c/4)
const helpAt=i=>g.network.windows?.jobs?.[i]
const lineCount=()=>Object.values(g.network.windows?.joins||{}).filter(z=>z.used).length
const canBreak=()=>!Object.values(g.network.windows?.joins||{}).some(t=>t.used?.d===g.day)
const peopleOn=i=>Object.keys(g.network.windows?.heard||{}).map(Number).filter(c=>borrowedFrom(c)===i)
const homePuzzle=[
 [0,3,1],[2,0,3,1],[0,0],[6,12],[],[0,1,0],[0,0,0,0,0],[],[6,1],[0,1,1,1,0],[],[]
]
const stitchEdges=[[0,1],[0,2],[1,3],[2,3],[0,3],[1,2],[0,4],[1,4]]
const across=(a,b)=>stitchEdges.findIndex(e=>a!==b&&e.includes(a)&&e.includes(b))
const visitedEdge=a=>a.slice(1).map((v,i)=>across(a[i],v))
const bulbCurrent=a=>a.reduce((p,k,i)=>{p[k]+=[2,3,4,6,7][i];return p},[0,0,0])
const lampMap=[0,2,3,5,8,9,13,15]
function solvedInHome(i,a){
 switch(i){
  case 0:return a.join()==='2,0,3'
  case 1:return a.every((n,k)=>n===k)
  case 2:return a[1]===4
  case 3:return a[0]===7&&a[1]===24
  case 4:return a.length===9&&distinct(visitedEdge(a))&&!visitedEdge(a).includes(-1)
  case 5:return a.join()==='3,2,1'
  case 6:{const [,j,k]=bulbCurrent(a);return j===10&&k===9}
  case 7:return a.join()==='8,3,14,5'
  case 8:return a.join()==='4,4'
  case 9:return a.every(Boolean)
  case 10:return a.length===4&&distinct(a.map(k=>k%4))&&distinct(a.map(k=>floor(k/4)))&&a.every(k=>lampMap.includes(k))
  case 11:return a.join('')==='1979'
 }
 return false
}
function validHousePart(a,i){
 if(!Array.isArray(a))return false
 switch(i){
  case 0:case 5:return nums(a,3,0,3)
  case 1:return nums(a,4,0,3)&&distinct(a)
  case 2:return nums(a,2,0,5)&&a[0]<=3
  case 3:return nums(a,2,0,59)&&a[0]>=1&&a[0]<=12
  case 4:return nums(a,null,0,4)&&a.length<=9&&distinct(visitedEdge(a))&&!visitedEdge(a).includes(-1)
  case 6:return nums(a,5,0,2)
  case 7:return nums(a,null,0,15)&&a.length<=4
  case 8:return nums(a,2,0,7)&&a[0]>=1
  case 9:return nums(a,5,0,1)
  case 10:return nums(a,null,0,15)&&a.length<=4&&distinct(a)&&a.every(k=>lampMap.includes(k))
  case 11:return nums(a,null,0,9)&&a.length<=4
 }
}
function validShiftLine(a){
 const t=a.network.windows
 if(t==null)return true
 const cur=timeVal(a.day,a.m)
 if(!isObj(t)||!numbered(t.heard,0,a.day-1,(v,c)=>isObj(v)&&v.k===otherSide[c][0]&&a.contacts[c]&&a.listened[c+1]&&fitNum(v.at,a.listened[c+1].at,cur)))return false
 const hands=[]
 if(!numbered(t.jobs,0,11,(v,i)=>isObj(v)&&Object.hasOwn(t.heard,v.c)&&intFit(i*4,v.c,i*4+3)&&validHousePart(v.a,i)&&intFit(0,v.attempts,1e6)&&typeof v.hint==='boolean'))return false
 return numbered(t.joins,0,11,(v,i)=>{
  if(!isObj(v)||!t.jobs[i]||!solvedInHome(i,t.jobs[i].a)||v.c!==t.jobs[i].c||!fitNum(v.at,t.heard[v.c].at,cur)||v.used!==null&&(!isObj(v.used)||!onClock(v.used.d,v.used.m)||timeVal(v.used.d,v.used.m)<v.at||timeVal(v.used.d,v.used.m)>cur||hands.includes(v.used.d)))return false
  if(v.used){
   const u=v.used
   if(timeVal(u.d,u.m-70)<v.at-1e-5||u.m-70<startAt(u.d)-1e-5||![u.light,u.food,u.on].every(n=>typeof n==='boolean')||!intFit(0,u.boxes,4095)||![null,0,1,2].includes(u.sign)||typeof u.listened!=='boolean'||u.sign!=null&&!u.listened)return false
   hands.push(u.d)
  }
  return true
 })
}
function openReturn(c){
 if(!reachable(c)||!answeredRoom(c))return
 let i=borrowedFrom(c)
 if(joinedBy(i))return openShiftPage(i)
 if(blindRoom(c))return tell('对方还没有拉开帘子。')
 if(helpAt(i))return benchFor(c)
 go('reveal',{c,i,pick:null,wrong:null,help:false})
}
function letLook(s){
 if(s.pick==null)return tell('先在房间里选一样东西。')
 if(s.pick!==s.i){s.wrong=s.pick;s.pick=null;fx('fail');return}
 benchFor(s.c,true)
}
function benchFor(c,replace=false){
 const i=borrowedFrom(c)
 if(!reachable(c)||!answeredRoom(c)||joinedBy(i)||blindRoom(c))return
 const r=routeThrough()
 const a=r.jobs[i]??={c,a:[...homePuzzle[i]],attempts:0,hint:false}
 a.c=c
 go('borrow',{i,c,active:null},replace)
 foley('wood',-.3,0,true)
}
function undoHand(s){
 const h=helpAt(s.i)
 if(!h||joinedBy(s.i))return
 h.a=[...homePuzzle[s.i]];s.active=null;s.jp=null;s.spin=null;s.readout='';ui.note=''
}
function checkHand(s){
 const {i,c}=s,h=helpAt(i)
 if(!reachable(c)||!h||!answeredRoom(c)||joinedBy(i)||blindRoom(c))return
 h.attempts=min(1e6,h.attempts+1)
 if(!solvedInHome(i,h.a)){
  fx('fail')
  s.readout=borrowFails[i];s.active=null
  if(i===7||i===11)h.a=[]
  return
 }
 save('decision')
 routeThrough().joins[i]={c,at:now(),used:null}
 g.favor[c]=standing(c)+1
 log('换班簿　'+RNAME(c)+'和我认出了'+borrowed[i][0],3)
 if(joinedCount()===1)letter('房东','门垫下的钥匙','谁要来帮你，先把名字记在簿子上。每天最多托一个人代班。请人时记得留够时间，先把手头的案子办好。簿子在你床边的书架上。','relief',i)
 fx('win');fx('mail',.42)
 openShiftPage(i,true)
}
function openShiftPage(i,replace=false){go('reliefPage',{i},replace)}
function requestRest(i){
 const a=joinedBy(i)
 if(!a||a.used||g.end||g.final||g.report||!normal())return
 if(!canBreak())return tell('今天已经有人来过了。明天再请。')
 if(!canSpend(70))return
 ask('请'+RNAME(a.c)+'来替我？','现在休息七十分钟。精力加四十五，饱腹加三十，健康加六。每个街区只能请一次。来人能看见你的屋子。',()=>{
  if(!canBreak()||!spend(70,0,''))return
  a.used={d:g.day,m:g.m,light:!!ui.lamp,boxes:DIST.reduce((mask,z)=>chapterFound(z.id)?mask|1<<z.id:mask,0),food:!!g.today.food,on:!!ui.on&&!shutterAt(g.cam,g.day,g.m),listened:false,sign:null}
  g.sleep=min(100,g.sleep+45);g.hunger=min(100,g.hunger+30);g.health=min(100,g.health+6)
  g.trust++;addHeat(-.7,'替班')
  log('代班　'+RNAME(a.c)+'在阁楼守了七十分钟',2)
  schedule(g.day+1,RNAME(a.c),'我替你值了一会儿',borrowed[i][7],'relief',i)
  ui.review=null;ui.playing=false;ui.quad=false;ui.side=null;ui.history=[['watch',{}]]
  go('covering',{i},true);foley('door',.38,0,true);foley('step',.26,.24,true);foley('step',.1,.51,true)
 },'把钥匙交给对方')
}
function reliefBook(){go('relief',{pg:floor(district(g.day)/6),n:district(g.day)})}
const borrowFails=['灯塔没对齐。找最亮的那扇窗。','护栏断开了，先看看哪一片靠左边。','要让大杯单独留四格。','车还没到，摸摸分针。','屋顶和四面墙都得连上。','影子还露了一角。','两盏灯得同时接对。','字条读不通。看册号和行号的顺序。','耳机里还有两道声音。','窗没开，凸起的扣要全按下去。','每一行、每一列，都得有一户。','没有人接。再往前推七年。']

