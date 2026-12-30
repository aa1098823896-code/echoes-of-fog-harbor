const rent=d=>casual()?0:billAt(d)+(g.mode==='hard'?4:0)-shadeCredit(d)
const remaining=()=>max(0,floor(endAt(g.day)-g.m))
const dueAt=d=>ERRANDS.filter(j=>j.day<=d&&j.due<=d&&!g.errands[j.id])
const pendingDay=d=>ERRANDS.filter(j=>j.day<=d&&j.due>=d&&!g.errands[j.id])
const crowd=()=>CASaccepted().length
const CASaccepted=()=>Object.keys(g.decisions).map(Number)
const sideCount=()=>Object.values(g.errands).filter(a=>a.good).length
const pairCount=()=>Object.values(g.cross).filter(a=>a.good).length
function deliverPost(){
 const a=g.posts.filter(p=>!p.sent&&p.day<=g.day)
 for(let p of a){letter(p.from,p.title,p.body,p.route,p.ref);p.sent=true}
 if(g.day===2)letter('沈禾','信纸里裹着一根针','你可能听说过我的事了。总之，天黑以后，我那杯茶有时喝到一半就不见了。要找我，就拨电话。有人在塔那边等。','relay',0)
 if(g.day>2&&homeDay(g.day)===2&&!g.cross[district(g.day)]){
  const z=CROSS[district(g.day)]
  letter(RNAME(z.from),'没拨出去的话　'+z.word,'接线员，请捎一句话。\n“'+z.sender+'”\n\n原来的号码断了，只剩纸背上这几个字给你。\n'+z.word,'relay',z.id)
 }
 if(g.day===3)letter('房东','一串银钥匙','床底下找出来的。你母亲以前走夜路都揣着一根钉子，说有点东西攥在手里就不怕了。走走也好。','city')
 if(g.day%4===0)letter('雾港电话局','街区最后一班','今天交班就把本区交给别的接线员。旧录像照常可调，已接过的案子可以补查。私下的约定和跨线请求会到期。','errands')
 if(g.day>1&&g.day%4===1){
  let i=district(g.day)-1,z=DIST[i]
  letter(z.area+'的街坊',z.title+'　后日谈',chapterFound(i)?z.found+(openSecrets(i)?'\n'+z.seal:'\n磁带缺头。再补查一案试试。'):'你手里还有没听完的带子。从案卷向前翻就找得到。','district',i)
 }
}
function schedule(d,from,title,body,route='',ref=0){
 g.posts.push({day:d,from,title,body,route,ref,sent:false})
}
function lifeCheck(before,kind){
 if(!normal())return
 for(let [field,name] of [['hunger','饥饿'],['sleep','疲劳']]){
  if(g[field]<22&&!g.today.warnings.includes(field)){
   ui.playing=false;g.today.warnings.push(field)
   tell(name+'在加重，点桌上杯子补充体力。',5)
  }
 }
 if(before<1200&&g.m>=1200&&dueAt(g.day).length&&!g.today.remind.includes(1)){
  g.today.remind.push(1)
  if(kind==='live'){ui.playing=false;tell('二十点　有私事等你交班前答复。',4)}
 }
}
function canSpend(minutes,money=0){
 if(g.report||g.end)return false
 if(money>g.purse){tell('还差 '+(money-g.purse)+' 元，看看值班工牌。');return false}
 if(minutes>=endAt(g.day)-g.m){tell('本班只剩 '+remaining()+' 分钟，来不及了。');return false}
 return true
}
function spend(minutes,money,why){
 if(!canSpend(minutes,money))return false
 if(money>0)balance(-money,why)
 if(minutes){ui.playing=false;advance(minutes,'action');g.spent+=minutes}
 return true
}
function care(kind){
 const info={porridge:['喝粥',0,0,32,4],meal:['夜面',25,6,58,2],nap:['打盹',66,0,0,42],tea:['浓茶',5,3,4,18],oats:['饼干',0,0,27,0],bath:['洗澡',35,4,0,16]}[kind]
 let [name,time,cost,food,rest]=info
 if(kind==='porridge'&&g.today.food)return tell('今天的粥喝完了。')
 if(kind==='oats'&&!g.inventory.oats)return tell('出门带点饼干回来。')
 if(!spend(time,cost,name))return
 if(kind==='porridge'){g.today.food=1;g.counts.food=(g.counts.food||0)+1}
 if(kind==='oats')g.inventory.oats--
 g.hunger=min(100,g.hunger+food);g.sleep=min(100,g.sleep+rest)
 if(kind==='meal'||kind==='bath')g.health=min(100,g.health+7)
 tell(name+'　'+(food?'饱腹 +'+food+'  ':'')+(rest?'精力 +'+rest:''));fx('tick')
}
// 当班条、交班弹窗、结算单用同一次清算。预览不能发信、扣租或提前消耗守约奖励。
function nightBill(at=g.m){
 const d=g.day,i=district(d),p=homeDay(d)===3&&agreement(i),free=casual()
 const fee=rent(d),owed=fee+g.arrears,paid=min(g.purse,owed),debt=owed-paid
 const minutes=max(0,endAt(d)-at)
 const food=free?g.hunger:max(0,g.hunger-.012*minutes)
 const rest=free?g.sleep:max(0,g.sleep-.009*minutes)
 const damage=free?0:(food<10?16:0)+(rest<10?13:0)
 const health=free?g.health:clamp(0,g.health-(damage||-4),100)
 const heat=max(0,g.heat-(!free&&p&&!p.settled&&p.pick===0&&!recorded(p) ? .6 : 0))
 const check=!free&&heat>=8,charge=check?min(g.purse-paid,15):0
 const cash=g.purse-paid-charge
 const critical=health<=0?'ill':debt>69?'rent':g.loss+Number(check)>=3?'watch':''
 return {fee,paid,debt,cash,food,rest,damage,health,check,charge,critical}
}
function closeDay(){
 if(!normal())return toWatch()
 const a=dueAt(g.day).length,p=answered(g.day),i=district(g.day),bill=nightBill()
 const lose=[]
 if(a)lose.push(a+' 件私事')
 if(homeDay(g.day)===4&&!g.cross[i])lose.push('串线')
 if(g.day===streetLast(i)&&kioskOpen())lose.push('公话')
 if(carLast(i)===g.day&&tramLive())lose.push(nextPassenger(i)+'的车票')
 const body=(p?'本案已接通。':g.day===48?'本案没有接通。':'主案可补查，少领 6 元。')+
  (lose.length?'交班会错过'+lose.join('、')+'。':'')+
  (g.day===48?'这是最后一班，之后接最后一通电话。':'')+
  (bill.damage?'吃饭或休息能少掉健康。':'')+
  (bill.check?'暴露过高，会被稽查。':'')+
  '房租 '+bill.fee+' 元。'+(bill.debt?'还欠 '+bill.debt+' 元。':'交完剩 '+bill.cash+' 元。')+
  ({ill:'健康将耗尽。',rent:'欠租将超过限额。',watch:'这是第三次稽查。'}[bill.critical]||'')
 ask('现在交班吗？',body,settleDay,'交班','再待一会')
}
function settleDay(){
 if(g.report||g.end||!normal())return
 const d=g.day,i=district(d),c=caseOf(d),n=dueAt(d)
 ui.playing=false;ui.side=null;ui.review=null;ui.history=[];ui.quad=false;ui.intro=null
 const at=g.m
 g.m=endAt(d)
 if(homeDay(d)===3)fulfill(returnsOfLight[i])
 streetNight();lastTram(i)
 for(let j of n)endErrand(j,false,true)
 if(homeDay(d)===4&&!g.cross[i])endPair(i,false,true)
 const bill=nightBill(at),{fee:a,paid,charge,critical}=bill
 if(paid)balance(-paid,'房租')
 g.arrears=bill.debt;g.hunger=bill.food;g.sleep=bill.rest;g.health=bill.health
 if(bill.check){
  if(charge)balance(-charge,'稽查扣款')
  g.loss++;g.heat=max(0,g.heat-4)
  schedule(d+1,'稽查处','关于转接未登记线路的通知','有人告发你的桌子上常年放着两本账。我们留下这封回执。三次查实后要来换锁。','job')
 }
 if(answered(d))g.daysActive++
 const info={day:d,title:c.title,what:answered(d)?c.ways[g.decisions[d].pick].text:'未接通，可以补查',at,missed:n.length,earned:g.decisions[d]?.paid||0,rent:a,paid,charge,critical,block:homeDay(d)===4}
 g.report=info;g.days.push(info)
 log(date(d)+'交班　手上还有 '+g.purse+' 元')
 go('report',{},true);stampTrophies();fx('press');save()
}
function nextShift(){
 if(ui.drill)return go('title')
 if(!g.report)return
 if(g.report.critical&&!g.report.saved)return go('notice',{},true)
 if(turnBack(g.day))return beginEyes()
 if(hasVisitor(g.day))return callAtNight()
 if(g.day>=CASES.length){
  followUps(true);g.final=true;g.report=null
  g.heat=min(10,g.heat);ui.history=[];go('last',{stage:0},true);save()
  return
 }
 g.day++;g.m=startAt(g.day)
 g.sleep=clamp(0,g.sleep+(g.gear.pillow?47:29),100)
 g.heat=max(0,g.heat-.46)
 openMorning()
 ui.playing=false;ui.rate=1;ui.review=null
 ui.history=[['watch',{}]]
 go('morning',{d:g.day},true)
 fx('mail');save()
}
function rescue(){
 const q=g.report
 if(!q||!q.critical||q.saved)return
 if(g.trust<4||g.borrowed>=2)return tell('需要四份信任，一局至多两次。')
 q.saved=true;g.borrowed++;g.trust-=4
 if(q.critical==='ill')g.health=56
 if(q.critical==='watch')g.loss=1
 if(q.critical==='rent')g.arrears=16
 g.hunger=max(g.hunger,50);g.sleep=max(g.sleep,40)
 log('街坊替你顶下一班。')
 go('report',{},true)
}

