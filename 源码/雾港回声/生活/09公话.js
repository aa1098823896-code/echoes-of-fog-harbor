// 从街边打入的电话。快进只改变到达时刻，转去接听要由玩家自己决定。
const kioskData=(i=district(g.day))=>g.network.street?.[i]
const kioskOpen=(i=district(g.day))=>normal()&&district(g.day)===i&&!g.final&&!g.end&&!g.report&&streetAt(i)<=now()&&kioskData(i)?.pick==null
const bellTime=()=>kioskOpen()&&!kioskData()?.heard
const kioskTotal=(...flags)=>Object.values(g.network.street||{}).filter(x=>flags.includes(x.pick)).length
const kioskDone=()=>kioskTotal(0,1)
const kioskCoins=()=>max(0,kioskTotal(0)-(g.counts.cover||0))
const tripFare=i=>g.gear.bike?R(streetSeries[i][2]*.65):streetSeries[i][2]
function createRing(i){
 if(kioskData(i)||!normal()||now()<streetAt(i)||g.day>streetLast(i))return
 g.network.street??={}
 const r=g.network.street[i]={time:streetAt(i),heard:false,walked:false,pick:null,fix:false,action:{},moves:0}
 const q=streetSeries[i]
 letter('柯枣　'+handsetNo(i),'公话来电　'+q[0],q[3]+'\n可以回拨 '+handsetNo(i)+'。到 '+date(streetLast(i))+' 交班前我都在。','kiosk',i)
 log('来电　'+handsetNo(i)+'　'+q[0])
 return r
}
function shiftRing(before,reason){
 const i=district(g.day)
 if(before>=g.m||!kioskOpen(i)||!createRing(i))return
 ui.playing=false;ui.beep=ui.t
 if(reason!=='action')tell('公用电话 '+handsetNo(i)+' 来电　点桌上红电话接听',6)
 fx('ring');fx('ring',.27);fx('ring',.62)
}
function pickup(){
 if(bellTime())return returnStreet(district(g.day))
 go('phone')
}
function returnStreet(i){
 if(!normal()||!intFit(0,i,11)||now()<streetAt(i))return tell('嘟。还没有这台分机。')
 createRing(i)
 const q=kioskData(i)
 if(!q)return tell('没有接到过这通电话。')
 ui.playing=false;ui.intro=null;ui.beep=-99
 if(q.pick==null){
  if(!q.heard)fx('press')
  q.heard=true
  let a=g.letters.find(a=>a.route==='kiosk'&&a.ref===i)
  if(a)a.read=true
 }
 go('kiosk',{i})
}
function visitStreet(i){
 const q=kioskData(i)
 if(!q||q.pick!=null||!kioskOpen(i))return
 function open(){
  ui.playing=false;ui.review=null;ui.side=null;ui.quad=false
  go('road',{i})
 }
 if(q.walked)return open()
 const tm=tripFare(i)
 if(!canSpend(tm,0))return
 ask('去'+DIST[i].area+'见柯枣？','往返 '+tm+' 分钟。到了以后可以慢慢看。中途回来，进度保留，再去不扣时间。',()=>{
  if(!spend(tm,0,'公话检修'))return
  q.walked=now();log('赴约　'+streetTag(i));open();fx('press')
 },'动身')
}
function roadSolved(s){
 let q=kioskData(s.i)
 if(!q||q.pick!=null||q.fix)return
 q.fix=now();s.help=false;s.found=true;s.words=streetSeries[s.i][4];fx('clue');fx('press',.24)
 log('查清　'+streetSeries[s.i][0],2)
}
function dischargeStreet(i,pick){
 let q=kioskData(i)
 if(!q||!kioskOpen(i)||pick<2&&!q.fix||pick>2)return
 const msg=[
  '把电话留给街坊，信任加一。下次公开转述时，公话币自动替你挡下一次暴露。',
  '机芯接到备用线，收到十二元工钱。山里能接起更多电话，暴露降低八点。',
  '电话局当场付二十四元，信任减一。亭子拆掉后就没法去查了。'
 ][pick]
 ask(streetNames[pick]+'？',msg+'这会决定亭子的去处。',()=>{
  save('decision')
  q.pick=pick;q.at=now()
  if(pick===0)g.trust++
  if(pick===1){balance(12,'山线检修');addHeat(-.8,'检修')}
  if(pick===2){g.trust--;balance(24,'拆亭工资')}
  log(streetSeries[i][0]+'　'+streetNames[pick],2)
  const cnt=kioskDone()
  let note=streetSeries[i][5+pick]
  if(cnt===6&&pick<2)note+='\n六个地方肯替你接线。最后那天，想找我就从公话回拨。'
  schedule(g.day+1,'柯枣',streetSeries[i][0]+'　'+streetNames[pick],note,'kiosk',i)
  fx(pick===2?'power':'mail')
  ui.history=[['watch',{}]]
  go('kiosk',{i,result:true},true)
 },streetNames[pick])
}
function streetNight(){
 const i=district(g.day)
 if(g.day<streetDate(i))return
 createRing(i)
 const q=kioskData(i)
 if(g.day!==streetLast(i)||!q||q.pick!=null)return
 q.pick=3;q.at=now()
 log('错过公话　'+streetSeries[i][0])
 schedule(g.day+1,'柯枣','留下的两分钱','我把听筒搁回去了。之前的事就随它去吧。下一站要是听到电话响，记得接起来。','kiosk',i)
}
function streetReport(i){
 const q=kioskData(i)
 if(!q||q.pick===3)return '收款匣空着。柯枣给下一位留了两分钱，没说把机器带去了哪里。'
 if(q.pick==null)return streetSeries[i][3]
 return streetSeries[i][5+q.pick]
}
function reportCover(){
 return '公话币 '+kioskCoins()+' 枚。下一次公开转述会自动用一枚，免去这次的暴露。'
}
function deskBell(){
 if(!ui.on||!normal()||!kioskOpen())return
 const ring=bellTime(),j=ui.dim?1:sin(ui.t*4)>.15
 if(ring){
  const a=j?1:0,c=j?0xffea99:0xf19958
  for(let sign of [-1,1]){
   let x=448+sign*14
   for(let i=0;i<3;i++){let u=x+sign*6*i;line(u,178-i*2-a,u+2*sign,174-i*2-a,c)}
  }
  lampBloom(450,197,30,27,0xff431b,.35+.22*a)
 }
 box(430,216,5,4,ring&&j?0xfffbd0:0xff9334)
}
