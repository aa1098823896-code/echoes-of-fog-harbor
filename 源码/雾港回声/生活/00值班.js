// 港区只有这一只钟。看过去的录像不会执行预告或改写历史。
const normal=()=>g?.mode==='normal'||g?.mode==='hard'||g?.mode==='calm'
const casual=()=>['calm','free','editor'].includes(g?.mode)
const freeView=()=>g?.mode==='free'
const noClock=()=>g&&['free','extra','editor'].includes(g.mode)
const live=()=>!ui.review
const paperModes={normal:'接线员',hard:'独立调查',calm:'慢慢看',free:'自由观察',extra:'夜班电台',editor:'自编留言'}
const billAt=d=>17+floor((d-1)/8)*2
function fresh(mode,plan=null){
 return {v:4,serial:String(Date.now())+'-'+R(Math.random()*1e6),mode,plan,day:1,m:startAt(1),cam:0,job:1,
  seen:{},rooms:{},folders:{},listened:{},contacts:{},critics:{},puzzles:{},decisions:{},errands:{},cross:{},times:{},
  letters:[],notes:[],clips:[],events:[],shortlist:[],flags:{},gear:{},favor:{},sit:[],books:[],posts:[],visits:[],days:[],press:[],inventory:{},
  hunger:82,sleep:88,heat:0,purse:46,arrears:0,bank:0,health:95,help:0,profit:0,trust:0,publicity:0,quiet:0,
  today:{},spent:0,fast:0,step:0,hints:{},seenHints:[],milestones:[],network:{},memo:[],counts:{},end:'',summary:null,
  group:0,choice:null,customNotes:[],work:null,threat:null,ach:[],lastStop:'',played:0,loss:0,acts:[],borrowed:0,quiz:[],daysActive:0}
}
function log(s,k=0){g.events.unshift({d:g.day,t:floor(g.m),s,k});if(g.events.length>380)g.events.length=380}
function letter(from,title,body,route='',ref=0){
 g.letters.unshift({from,title,body,route,ref,d:g.day,t:floor(g.m),read:false})
}
function flag(name){return g.flags[name]&&g.flags[name]<=now()}
function mark(name){if(!g.flags[name])g.flags[name]=now()}
function balance(value,what){
 let n=clamp(-g.purse,R(value),999999);g.purse+=n;if(n>0)g.bank+=n
 log(what+'　'+(n>0?'+':'')+n+' 元',1)
}
function resetUI(){
 tidy();ui.inMenu=false;ui.on=true;ui.review=null;ui.quad=false;ui.side=null;ui.playing=false;ui.history=[];ui.rate=1
 ui.live=false;ui.inputAt=ui.t;ui.last=performance.now();ui.s={};ui.turn=ui.t;ui.intro=null;ui.speaking=null
}
function begin(mode,plan=null,confirmed=false,direct=false){
 if(!confirmed&&autoGame&&!autoGame.end)return ask('重新接线','这将替换自动进度，保留你的手动存档。',()=>begin(mode,plan,true,direct),'开始新局')
 g=fresh(mode,plan);resetUI()
 openMorning()
 go('watch')
 if(normal()){
  ui.playing=true;ui.intro=ui.t
  ui.rate=1
  playRinger()
  if(direct&&ui.apprentice)enterFirst()
 }else {prepareMode();save("dawn")}
 save()
}
function openMorning(){
 let d=g.day,c=caseOf(d),zone=DIST[district(d)]
 g.today={food:0,work:0,study:0,remind:[],seen:0,entered:now(),warnings:[]}
 g.job=d;g.cam=c?.lead??0;g.group=areaBase(d);g.report=null
 if(normal()){
  if(d===1){
   letter('雾港电话局','临时接线员合同','每班结算房租。核销一条线路可以领钱，查出仍有人在用也有补贴。四十八天后拆总机。工牌夹在键盘左上。','job')
   letter('房东','杯子放在收音机旁','粥在炉子上，每天一碗，别跟我抢着付钱。肚子饿了就点桌上那只杯子。想在阁楼里喘口气，点左边的窗。','life')
  }
  if(c.index===0)inviteChase(zone.id)
  if(c.index===0)letter('林鹭的旧笔记',zone.area+'　'+zone.title,zone.chapter,'district',zone.id)
  openingNote(d)
  log('接入'+zone.area+'，'+c.title)
  deliverPost();followUps();receiveDoor();firstLight();hintCar(zone.id)
 }
 if(normal())save('dawn')
}
function switchFeed(n){
 const ep=episode(),cam=areaBase(ep.day)+mod(n,4)
 if(ui.review)ui.review.cam=cam;else g.cam=cam
 ui.side=null;ui.quad=false;ui.focus='';ui.intro=null
 if(ui.page!=='watch')go('watch')
 tubeFX.forget()
}
const observe=(d,m,c)=>(d<g.day||d===g.day&&m<=g.m||noClock())
function moment(d,m,c,run=false){
 if(!observe(d,m,c))return waitFor(d,m,c)
 go('watch')
 ui.intro=null;ui.playing=run;ui.quad=false
 if(noClock()){
  g.day=d;g.m=m;g.cam=c;g.group=areaBase(d);g.job=d;ui.review=null
 }else ui.review={day:d,m:clamp(startAt(d),m,min(d===g.day?g.m:endAt(d)-.01,endAt(d)-.01)),cam:c}
}
function leaveReel(){
 ui.review=null;ui.side=null;ui.playing=false;ui.intro=null;go('watch')
 tell('回到现场　'+hm(g.m))
}
// 段首会多留不足一秒让物件就位。按表盘上两次可见读数相减，避免 18:10 到 18:38 报成 29 分钟。
const waitSpan=(target,base=g.m)=>floor(target)>floor(base)?(floor(target)-floor(base))+' 分钟':'不到一分钟'
function waitFor(d,m,cam){
 if(d!==g.day)return tell('这条线要到'+date(d)+'才能接通')
 if(m<=g.m)return moment(d,m,cam)
 const t=m-g.m
 if(m>=endAt(d))return closeDay()
 ask('等到 '+hm(m)+' 吗？','转到'+ROOM[cam].spot+'。要等 '+waitSpan(m)+'，期间的画面可以回放。'+(g.m<1200&&m>=1200?'留意还没完的私事。':''),()=>{
  go('watch');ui.review=null;ui.intro=null;g.cam=cam;ui.quad=false;ui.playing=false
  advance(t,'wait')
 },'等到这里')
}
function seekBy(n){
 const a=episode(),to=a.m+n
 if(noClock()||ui.review||n<0)moment(a.day,clamp(startAt(a.day),to,endAt(a.day)-.02),a.cam)
 else if(to>=endAt(g.day))closeDay()
 else{ui.playing=false;ui.side=null;advance(n,'skip')}
}
function togglePlay(){ui.playing=!ui.playing;ui.intro=null;prevTick=performance.now()}
function playTime(dt){
 let ep=episode(),step=dt*ui.rate
 if(ui.review||noClock()){
  const stop=noClock()?endAt(ep.day)-.01:ep.day===g.day?g.m:endAt(ep.day)-.01
  if(ui.review)ui.review.m=min(stop,clockSum(ep.m,step))
  else g.m=min(stop,clockSum(ep.m,step))
  if((ui.review?ui.review.m:g.m)>=stop){ui.playing=false;tell('到达最新画面')}
  return
 }
 if(ui.apprentice&&ui.autoStop&&normal()&&g.mode!=='hard'&&g.day===1&&!g.seen[0]&&ui.intro!=null&&ui.t-ui.intro>=13){
  ui.intro=null;ui.playing=false;tell('先停在这里。点蓝票留底，空格继续。');return
 }
 const old=g.m
 let m=clockSum(old,step)
 if(normal()&&ui.autoStop&&g.mode!=='hard'){
  const impending=FACTS.filter(q=>q.day===g.day&&!g.seen[q.id]&&q.m>old&&q.m<=m)
  if(impending.length){
   m=min(...impending.map(q=>q.m));ui.playing=false
   tell(ROOM[impending.find(e=>e.m===m).cam].spot+'有动静　空格继续',4);fx('mail')
  }
 }
 if(normal()&&homeDay(g.day)===2&&ui.autoStop){
  const bell=streetSeries[district(g.day)][1]
  if(old<bell&&m>=bell)m=bell
 }
 for(let t of [endAt(g.day)-90,endAt(g.day)-20]){
  if(old<t&&m>=t){
   ui.playing=false;m=t;tell('还有 '+(endAt(g.day)-t)+' 分钟交班',4)
  }
 }
 g.played=clockSum(g.played,dt)
 advance(m-old,'live')
}
function advance(cost,kind){
 const n=min(cost,endAt(g.day)-g.m),before=g.m
 if(n<=0||g.end||g.report)return
 g.m+=n
 if(!casual()){
  g.hunger=max(0,clockSum(g.hunger,-n*.043))
  g.sleep=max(0,clockSum(g.sleep,-n*.036))
 }
 if(kind==='wait'||kind==='skip')g.fast+=n
 if(homeDay(g.day)===3)fulfill(returnsOfLight[district(g.day)])
 shiftRing(before,kind)
 lifeCheck(before,kind)
 if(g.m>=endAt(g.day)&&!g.end&&!g.report)settleDay()
}
function playRinger(){fx('ring');fx('ring',.14)}


