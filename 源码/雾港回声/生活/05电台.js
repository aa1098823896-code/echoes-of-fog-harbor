const itemSet=[['卷','磁带','红色',['蓝色','浅黄']],['告','告示','顶上',['底下','右边']],['闸','电闸','红色',['靛蓝','黑色']],['照','老相片','三人',['两人','五人']],['波','收音机','93.6',['93.8','96.3']]]
const setQuestion=['磁带外壳的主色是？','红色图钉在什么位置？','扳手最显眼的颜色是？','相片里站着几个人？','机子停在哪个频率？']
function newPlan(){
 return {rev:1,round:1,list:[],answers:{},selected:0,hit:0,streak:0,best:0,test:false}
}
function defaultPrompt(day=1,cam=0,what=0){
 const a=itemSet[what]
 return {day,cam,art:what,x:118,y:111,start:min(endAt(day)-45,max(1080,startAt(day))),text:setQuestion[what],options:[a[2],...a[3]],answer:0}
}
function checkPlan(q){
 const str=(v,n)=>typeof v==='string'&&v.trim().length>0&&v.length<=n
 return isObj(q)&&q.rev===1&&Array.isArray(q.list)&&q.list.length<=6&&intFit(0,q.selected,max(0,q.list.length-1))&&
  intFit(1,q.round,1e8)&&[q.hit,q.best,q.streak].every(x=>intFit(0,x,1e9))&&typeof q.test==='boolean'&&
  numbered(q.answers,0,q.list.length-1,(v,k)=>intFit(0,v?.idx,2)&&v.good===(v.idx===q.list[k].answer))&&q.list.every(a=>{
  return isObj(a)&&inDay(a.day)&&inFlat(a.cam)&&areaBase(a.day)===areaBase(a.cam+1)&&intFit(startAt(a.day),a.start,endAt(a.day)-1)&&intFit(0,a.art,itemSet.length-1)&&intFit(13,a.x,236)&&intFit(25,a.y,164)&&str(a.text,48)&&Array.isArray(a.options)&&a.options.length===3&&a.options.every(b=>str(b,12))&&distinct(a.options.map(v=>v.trim()))&&intFit(0,a.answer,2)
 })
}
function prepareMode(){
 if(g.mode==='editor'){g.plan=newPlan();go('editor')}
 else if(g.mode==='extra'){g.plan=newPlan();extraRound(true)}
 else{g.m=1056;go('journal')}
}
function extraRound(first=false){
 const a=g.plan
 if(!first)a.round++
 a.list=[];a.answers={};a.test=true;a.selected=0
 seed=Date.now()+a.round
 let d=ri(1,CASES.length),start=startAt(d)
 for(let j=0;j<4;j++){
  const c=areaBase(d)+j,r=defaultPrompt(d,c,ri(0,itemSet.length-1)),p=ri(0,2)
  r.options=[...r.options.slice(3-p),...r.options.slice(0,3-p)];r.answer=p
  r.start=ri(start,endAt(d)-40)
  r.x=ri(20,225);r.y=ri(54,145)
  a.list.push(r)
 }
 g.day=d;g.m=start;g.cam=areaBase(d);g.job=d;ui.review=null;ui.history=[]
 go('airdesk',{},true)
}
function taskObjects(cam,d,m){
 const k=g.plan?.selected,q=g.plan?.list[k]
 if(!q||!g.plan.test||g.plan.answers[k]||q.day!==d||q.cam!==cam||m<q.start||m>=q.start+40)return []
 return [{...q,id:'cue',m:q.start,end:min(q.start+40,endAt(d)),link:'task',name:itemSet[q.art][1],place:itemSet[q.art][0],say:''}]
}
function modeCaption(){
 let a=g.plan,r=a.list[a.selected]
 return r?'找'+itemSet[r.art][1]+'　'+ROOM[r.cam].spot+'　'+hm(r.start):'打开委托，挑一个时刻'
}
function modeAdvance(){
 if(freeView())return go('replay')
 let a=g.plan,k=a.selected||0
 if(a.answers[k]||!a.list[k])k=a.list.findIndex((v,i)=>!a.answers[i])
 if(k<0)return go('airdesk')
 openTask(k)
}
function openTask(k){
 let a=g.plan,r=a.list[k];if(!r)return
 a.test=true;a.selected=k
 if(a.answers[k])return go('quiz',{k})
 moment(r.day,r.start,r.cam)
 tell('在'+ROOM[r.cam].spot+'找'+itemSet[r.art][1],4)
}
function visitTask(q){
 if(freeView()){
  g.seen[q.id]={at:now(),day:q.day,m:g.m};g.rooms[q.cam]=1;ui.playing=false
  return inspectFact(q.id)
 }
 ui.playing=false;go('quiz',{k:g.plan.selected})
}
function giveAnswer(k,idx){
 const a=g.plan,q=a.list[k]
 if(a.answers[k])return
 const good=q.answer===idx
 a.answers[k]={good,idx};a.streak=good?a.streak+1:0;if(good)a.hit++
 a.best=max(a.best,a.streak)
 if(g.mode==='extra'&&a.best>(restore('best')||0))persist('best',a.best)
 fx(good?'win':'fail')
}
function modeJournal(s){
 if(freeView())return panels.album(s)
 if(g.mode==='editor'&&!g.plan.test)return panels.editor(s)
 return panels.airdesk(s)
}
function loadPostcard(){
 readTape(v=>{
  let a=newPlan()
  if(!v||v.type!=='雾港回声留言'||!Array.isArray(v.list)||!v.list.length)throw Error('格式')
  a.list=v.list
  if(!checkPlan(a))throw Error('格式')
  ask('读入 '+a.list.length+' 条留言？','当前自编的题目会被替换。手动存档仍能保留。',()=>{g.plan=a;go('editor',{},true)},'读入')
 })
}

