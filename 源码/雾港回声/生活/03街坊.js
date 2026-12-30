const favors={
 寄信:[13,1,'写给谁',['原寄件人','管理员','印刷厂']],
 修灯:[25,3,'换哪件',['灯罩','插头','弹簧']],
 送冰:[17,2,'捎什么',['热水','粗盐','旧报']],
 匿名:[8,0,'遮住哪边',['中间','左边','右边','全遮']],
 寻人:[22,0,'去哪找',['火车站','电影院','广场']],
 改字:[12,0,'换哪个字',['雾','海','街']],
 配钥:[33,4,'挑哪一把',['圆头','三角','黄铜']],
 捎话:[15,0,'传哪句',['一切照旧','下次再来','留在原地']],
 还物:[20,1,'还哪件',['雨衣','木椅','药瓶']],
 送餐:[21,2,'带什么',['咸汤','稀粥','煎糕']],
 补票:[24,3,'买哪一段',['西口','环线','下行']],
 修表:[15,1,'对准哪里',['整点','慢一刻','快五分']]
}
const jobByCam=i=>ERRANDS.find(j=>j.lead===i)
function jobParts(j){
 let [tm,money,verb,pool]=favors[j.task]
 if(visitChoice(12)===1)money=0
 if(g.gear.bike)tm=max(5,R(tm*.6))
 const fake=Array.isArray(j.code)?j.code:pool.filter(x=>x!==j.answer)
 const options=fake.slice(0,2)
 options.splice((j.id*7+1+floor(j.id/3))%3,0,j.answer)
 return {tm,money,verb,options}
}
// 「请」也是实物上的字。整句排版允许姓名换位，金额为零时不显示垫付一项。
function errandPrompt(j,tm,money){
 const template=money?'请{0}跑一趟。需 {1} 分钟，垫付 {2} 元。送出去就没法换了。':'请{0}跑一趟。需 {1} 分钟。送出去就没法换了。'
 const values=[gameText(RNAME(j.friend)),tm,money]
 return gameText(template).replace(/\{(\d+)\}/g,(_,k)=>values[k])
}
function tryErrand(j,s){
 if(g.errands[j.id]||!normal()||!g.seen[j.itemId]||g.day>j.due)return
 const {tm,money,options}=jobParts(j)
 if(s.selected==null)return tell('先选听起来最合适的那项。')
 const ok=s.selected===j.answer
 if(!canSpend(tm,money))return
 ask(j.title+'　'+errandOption(j,s.selected),errandPrompt(j,tm,money),()=>{
  if(g.errands[j.id]||!spend(tm,money,j.title))return
  endErrand(j,ok,false,s.selected)
  ui.review=null;ui.quad=false;ui.playing=false;ui.side=null
  ui.history=[['watch',{}]];go('errand',{id:j.id},true)
 },'送出去')
}
function endErrand(j,good,late=false,answer=''){
 if(g.errands[j.id])return
 const i=district(j.day),stamp=openSecrets(i),why=good?j.good:j.bad
 g.errands[j.id]={good,late,answer,at:now(),day:g.day}
 if(good){
  g.trust++;g.favor[j.lead]=(g.favor[j.lead]||0)+2
  addHeat(-.5,'街坊作保');fx('win')
  const gift=j.id%4
  if(gift===0)balance(6,'街坊退还跑腿费')
  if(gift===1)g.inventory.oats=(g.inventory.oats||0)+2
  if(gift===2)g.health=min(100,g.health+15)
  if(gift===3)g.trust++
  remember(j.lead)
 }else if(!late){fx('fail');g.trust--}
 log((good?'办成':late?'错过':'送错')+'　'+j.title,good?2:0)
 schedule(g.day+1,RNAME(j.lead),j.title,why,'errand',j.id)
 if(!stamp&&openSecrets(i))sealTape(i)
}
const pairReady=i=>i<district(g.day)||i===district(g.day)&&(homeDay(g.day)>1||DIST[i].jobs.some(sharing))
function pairPeople(i){
 const a=CROSS[i],b=DIST[i].base
 return uniq([a.to,b,b+1,b+2,b+3,...(b?[b-1,b-3]:[])]).filter(n=>n!==a.from).slice(0,4).sort((a,b)=>a-b)
}
function connectPair(s,i){
 if(!normal()||g.cross[i]||!pairReady(i))return
 const a=CROSS[i]
 if(s.choice===undefined)return tell('在右页挑一位听电话的人。')
 if(!canSpend(18))return
 ask('把电话转给'+RNAME(s.choice)+'？','两头各留九分钟。打错了会让一个陌生人听到这段话。',()=>{
  if(!spend(18,0,''))return
  endPair(i,a.to===s.choice,false,s.choice)
  ui.review=null;ui.playing=false
 },'替我接通')
}
function endPair(i,good,late=false,to=-1){
 if(g.cross[i])return
 let was=openSecrets(i)
 g.cross[i]={good,to,late,at:now()}
 if(good){g.trust+=2;addHeat(-1,'旧识');fx('win');remember(CROSS[i].from);remember(to)}
 else if(!late){addHeat(1,'串线');fx('fail')}
 if(!was&&openSecrets(i))sealTape(i)
 log((good?'已接通':late?'错过':'接错')+'　'+CROSS[i].word)
}

