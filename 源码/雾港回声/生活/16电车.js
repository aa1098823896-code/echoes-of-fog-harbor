// 乘客以刷票那一刻的案情为准。补办旧案能改变后来，不能改掉车上说过的话。
const onCar=i=>g?.network.trams?.[i]
const carCount=(k=null)=>Object.values(g?.network.trams||{}).filter(v=>v.vote!=null&&v.vote<3&&(k==null||v.vote===k)).length
const carAll=()=>[8,9,10,11].every(i=>onCar(i)?.vote!=null&&onCar(i).vote<3)
const carEnding=()=>carCount(1)>carCount()/2?'bellchoir':carCount(2)>carCount()/2?'lastfare':'pullcord'
const tramLive=(i=district(g.day))=>normal()&&!g.report&&!g.final&&!g.end&&carOpen(i)<=g.day&&carLast(i)>=g.day&&onCar(i)?.vote==null
const fareCost=i=>g.gear.pass||onCar(i-4)?.vote===1?0:4
const carVoice=i=>g.decisions[i*4+1]?.pick??3
const nextPassenger=i=>passengerOf(i)[0]
function carHint(i,x){
 // 两个互相独立的条件。至少有一处只合其一，两个都合的地点只有一个。
 const lead=(i+floor(i/3)+x.source)%2,side=(i+floor(i/4)+x.past+floor(x.source/2))%2
 const slot=mod(i*5+2*x.source+x.past+floor(x.source/3),3)
 return {lead,side,slot}
}
function tramSign(i,x,pos){
 const {lead,side,slot}=carHint(i,x),k=mod(pos-slot,3)
 return [k===1?1-lead:lead,k===2?1-side:side]
}
function hintCar(i){
 if(!normal()||carOpen(i)!==g.day||!tramLive(i))return
 const [name,job,body]=passengerOf(i)
 letter('环线售票处','同车人　'+name,'从今天起到'+date(carLast(i))+'交班前，'+job+name+'会在南街上车。\n'+body+'\n请留五十分钟。买过票就能接着聊。','tram',i)
}
function carArchive(i=district(g.day),ending=false){
 if(!normal())return
 go('departures',{i:clamp(0,i,district(g.day)),ending:ending||!!g.end})
}
function carFlipped(i){
 const a=onCar(i)
 return !!(a&&a.vote!==3&&a.vote!=null)
}
function tramFacts(i,x){
 const c=caseOf(4*i+1)
 return c.title+'　'+(c.ways[x.source]?.text||'当时未接')
}
function tramFee(i){
 return fareCost(i)?'车费 4 元':g.gear.pass?'用月票':'有赠票'
}
function payToRide(i){
 if(g.today.ride)return tell('今天已经坐过车。')
 const cost=fareCost(i)
 if(!tramLive(i)||onCar(i)||!canSpend(50,cost))return
 ask('和'+nextPassenger(i)+'同车？','搭电车要五十分钟，'+tramFee(i)+'。下车时暴露降 25 点。之后可以从来信或南街接着看这一趟。',()=>{
  if(!tramLive(i)||g.today.ride||onCar(i))return
  let source=carVoice(i),past=onCar(i-4)?.vote??3
  if(!spend(50,cost,'环线车票'))return
  g.today.ride=1;addHeat(-2.5,'绕路')
  const book=g.network.trams??={}
  book[i]={day:g.day,m:g.m,source,past,paid:cost,step:0,pos:0,flipped:false,miss:0,vote:null,when:null}
  log('上车遇见了'+nextPassenger(i))
  ui.playing=false;ui.review=null;ui.side=null;ui.quad=false
  fx('press');tramEnter(i)
 },'买票上车')
}
function tramEnter(i,reader=false){
 const a=onCar(i)
 if(!a||a.vote===3)return
 const h=reader||!tramLive(i)
 if(!h&&a.vote!==null)return
 go('carriage',{i,reader:h,show:h?{...a,step:0,pos:0,flipped:false}:null,begin:ui.t})
}
const tramView=s=>s.reader?s.show:onCar(s.i)
function tramStep(s,n){
 let x=tramView(s)
 if(!x)return
 s.begin=ui.t;s.from=null;s.why='';s.inspect=null;x.step=n;ui.focus=''
 fx(n===3?'tick':'press')
}
function carAdvance(s,n){
 const a=tramView(s)
 if(!a||a.step!==3)return
 const dir=n<0?-1:1
 s.from=a.pos;s.begin=ui.t;s.dir=dir;s.why='';s.inspect=null
 a.pos=mod(a.pos+dir,3);fx('power')
}
function tryBell(s){
 const i=s.i,z=tramTales[i],a=tramView(s)
 if(!a||a.step!==3||!s.reader&&!tramLive(i))return
 const [x,y]=tramSign(i,a,a.pos),correct=carHint(i,a)
 if(a.pos!==correct.slot){
  if(!s.reader)a.miss++
  s.why=x!==correct.lead?'拉早了。窗外是'+z.mark[x]+'，再看看另一站。':'留意另一边。这里是'+z.side[y]+'。'
  if(i>=8&&x===correct.lead)s.why='车灯闪的次序不对。这里闪的是「'+z.side[y]+'」。'
  s.ring=ui.t;fx('fail');return
 }
 s.ring=ui.t;fx('ring')
 tramStep(s,s.reader?5:4)
}
function carTerms(i,vote,x){
 // 三种代价各不相同。下次同车时还能看见本次决定的痕迹。
 if(vote===0)return x.past===0?'老相识　人情 +3':'人情 +2'
 if(vote===1)return (casual()?'':g.gear.screen?'暴露约 +6　':'暴露 +8　')+(i<8?'下次见面免车费':'得 8 元稿费')
 return '领 '+(x.past===2?16:12)+' 元　人情 -1'
}
function answerTram(s,v){
 const i=s.i,a=onCar(i)
 if(s.reader||!tramLive(i)||!a||a.step!==4||!intFit(0,v,2))return
 const line=tramTales[i].choices[v]
 ask(line[0]+'？',carTerms(i,v,a)+'。这次答复会记在车票上，'+(i<8?'下次碰见时对方还会记得。':'这是你们最后一次同车。'),()=>{
  if(s.reader||!tramLive(i)||a.vote!==null)return
  save('decision')
  a.vote=v;a.when=now()
  if(v===0){
   g.trust+=a.past===0?3:2
  }else if(v===1){
   addHeat(.8,'电车的消息')
   if(i>=8)balance(8,'刊登车上消息')
  }else{
   balance(a.past===2?16:12,'车站劳务钱');g.trust--
  }
  const z=tramTales[i]
  log('同车人　'+nextPassenger(i)+'　'+line[0],3)
  letter(nextPassenger(i),'下车以后　'+z.title,line[2]+(i<8?'\n\n'+date(carOpen(i+4))+'那天起，我还会再坐这趟车。':'')+'\n'+nextPassenger(i),'tram',i)
  fx('snap');tramStep(s,5);stampTrophies();save()
 },'就这样')
}
function lastTram(i){
 const a=onCar(i)
 if(g.day!==carLast(i)||!a||a.vote!=null)return
 a.vote=3;a.when=now();a.step=5
 log('错过末站　'+nextPassenger(i))
}
function trueRail(v,n,story){
 if(!story)return v===undefined
 if(v===undefined)return true
 const end=timeVal(n.day,n.m)
 return numbered(v,0,11,(a,i)=>{
  if(!isObj(a)||!intFit(carOpen(i),a.day,carLast(i))||!onClock(a.day,a.m)||a.m<startAt(a.day)+49.999||timeVal(a.day,a.m)>end)return false
  if(!tramTales[i].recall&&a.step===1)return false
  if(a.day===n.day&&n.today.ride!==1)return false
  if(!intFit(0,a.pos,2)||!intFit(0,a.step,5)||!intFit(0,a.miss,1e8)||typeof a.flipped!=='boolean'||![0,4].includes(a.paid))return false
  const b=n.decisions[4*i+1],at=timeVal(a.day,a.m)
  // 同一帧下车后，可以在同分钟补接旧案；票上保留上车时的记号。
  if(!intFit(0,a.source,3)||a.source!==(b&&b.at<=at?b.pick:3)&&!(b?.at===at&&a.source===3))return false
  if(a.past!==(v[i-4]?.vote??3)||a.past===1&&a.paid)return false
  if(a.step===5){
   if(!intFit(0,a.vote,3)||!fitNum(a.when,at,Math.min(end,timeVal(carLast(i),endAt(carLast(i))))))return false
   if(a.vote===3)return a.when===timeVal(carLast(i),endAt(carLast(i)))
  }else if(a.vote!==null||a.when!==null||n.day>carLast(i)||n.day===carLast(i)&&(n.report||n.final))return false
  return a.step<4||a.pos===carHint(i,a).slot
 })
}
