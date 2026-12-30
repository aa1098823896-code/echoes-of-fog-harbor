// 最后一通的可选插曲。离开最后一班以后才从已发生的转接算出底账。
// 1 至 48 代表案子序号，0 是试机的底片，负数只给三次空机试铃作索引。
const carbonNote=()=>g.network.carbon
function checkCarbon(a){
 const s=a.network.carbon
 if(s===undefined)return true
 return a.final===true&&isObj(s)&&intFit(0,s.seen,7)&&intFit(-1,s.to,48)&&intFit(0,s.take,2)&&
  typeof s.found==='boolean'&&(!s.found||s.seen===7)&&
  (s.to===-1||s.found&&(s.to===0||Object.hasOwn(a.decisions,s.to)))
}
function carbonOrder(){
 // 以实际接通的次序为准。补办的旧案排在补办那天。
 return Object.keys(g.decisions).map(Number).sort((x,y)=>g.decisions[x].at-g.decisions[y].at||x-y)
}
function carbonCuts(list){
 const n=list.length
 if(n===0)return [0,-1,-2]
 if(n===1)return [0,list[0],-2]
 if(n===2)return [0,...list]
 return [list[0],list[floor(n/2)],list[n-1]]
}
function carbonSlip(id){
 if(id<=0){
  const [d,m,name,who]=[[1,startAt(1),'接班试铃','总机校时'],[24,startAt(24),'月中试铃','抄表室'],[48,1300,'末班试铃','拆线处']][-id]
  return {id,d,m,name,port:who,task:'旧机校验',line:'无人接线，灯也跟着亮了。',way:'试机',extra:''}
 }
 const c=caseOf(id),h=g.decisions[id],r=ROOM[c.lead]
 return {id,d:h.d,m:h.m,name:r.name,port:portName(h.to),task:c.title,line:c.ways[h.pick].text,way:['私下','公开','销号'][h.pick],extra:h.guest?joinedAs(h.guest.k)+'　'+RNAME(h.guest.n):'',paid:h.paid,pick:h.pick}
}
function echoNames(d){return d>0?RNAME(caseOf(d).lead):'自己'}
function homeCarbon(){
 return carbonNote()?.to>=0?echoNames(carbonNote().to):''
}
// 每张有四盏。三枚两两重叠，另三枚各只出现一次。地点、窗格都不随时间挪动。
const flashWindows=[
 [46,58,'水塔边'],[118,71,'医院西翼'],[222,57,'钟楼左边'],[324,81,'车站'],
 [406,76,'天线下'],[54,116,'影院'],[174,137,'桥边'],[277,130,'戏楼'],
 [405,139,'船厂'],[34,163,'灯塔'],[150,169,'鱼市'],[323,181,'盐铺'],
 [185,74,'高架左边']
]
const myPane=12
function otherWindows(stubs){
 // 真实印痕由这一局的线路决定。绘景换种子不重排灯点。
 let n=9
 for(const z of stubs)n=mod(n*37+z.id*7+z.d+floor(z.m)+(z.pick||0),10007)
 const pool=Array.from({length:12},(_,i)=>i),p=[]
 for(let j=0;j<6;j++){
  n=mod(n*73+19,10993)
  p.push(pool.splice(n%pool.length,1)[0])
 }
 return [[myPane,p[0],p[2],p[3]],[myPane,p[0],p[1],p[4]],[myPane,p[1],p[2],p[5]]].map(a=>a.sort((x,y)=>flashWindows[x][1]-flashWindows[y][1]))
}
const plateNumbers=['甲','乙','丙']
function openCarbon(){
 if(!g.final||g.end)return
 const list=carbonOrder(),cuts=carbonCuts(list).map(carbonSlip),a=carbonNote()
 const found=a?.found
 go('carbon',{list,cuts,sets:otherWindows(cuts),step:found?'photo':a?'book':'shut',i:0,mistakes:0,read:false,
  focus:a?.to>=0?a.to:list[0]||0,take:a?.take??2,started:ui.t})
}
function drawerChanged(s,step){
 s.step=step;s.started=ui.t
 s.pull=0;s.drag=null;s.tip='';ui.focus='';ui.press=null;ui.down=''
}
function drawerPulled(s){
 if(!carbonNote())g.network.carbon={seen:0,found:false,to:-1,take:2}
 drawerChanged(s,'open')
 foley('wood',-.28,0,true);foley('metal',.1,.18,true,.55)
}
function readPlate(s,i){
 const q=carbonNote();q.seen|=1<<i
 s.i=i;s.wrong=null
 drawerChanged(s,'plates')
 fx('mail');foley('stamp',-.24,.09,true,.6)
 speak(plateNumbers[i]+'片。亮起了四处。找出三张都有的那一盏。')
}
function findWindow(s,j){
 const a=carbonNote()
 if(a.seen!==7){
  const notYet=plateNumbers.filter((_,i)=>!(a.seen&1<<i)).join('、')
  s.tip='先对照三张。还缺'+notYet+'片。'
 }else if(j!==myPane){
  const missed=plateNumbers.filter((_,i)=>!s.sets[i].includes(j)).join('、')
  s.tip=flashWindows[j][2]+'在'+missed+'片没亮。再看看。'
  s.mistakes++
  s.wrong=j;fx('fail')
 }else{
  a.found=true
  if(s.cuts[s.i].id>0)s.focus=s.cuts[s.i].id
  else s.focus=0
  drawerChanged(s,'found')
  foley('metal',-.52,0,true);foley('stamp',.66,.22,true)
  return
 }
 speak(s.tip)
}
function indexPhoto(s,n){
 const chain=[0,...s.list],i=chain.indexOf(s.focus)
 s.focus=chain[mod(i+n,chain.length)]
 s.started=ui.t;s.read=false;fx('mail')
}
function sendCarbon(s,d){
 const a=carbonNote()
 if(!a?.found||g.end||!g.final||d>0&&!answered(d))return
 const who=d===0?'留给自己':'寄给'+echoNames(d)
 const why=d>0?'只寄你'+carbonFaces[s.take]+'的照片。上面没有别人的姓名和号码。':'把自己'+carbonFaces[s.take]+'的试机照留给以后。'
 ask(who+'？',why+'挂断后寄出，在那之前还能换。',()=>{
  a.to=d;a.take=s.take;fx('snap');drawerChanged(s,'sealed')
 },d?'封好信':'留给自己','再想想')
}
function carbonStepBack(s){
 if(s.step==='plates'){drawerChanged(s,'book');fx('mail');return true}
 if(s.step==='index'){drawerChanged(s,'photo');return true}
 if(s.step==='sealed'){drawerChanged(s,'photo');return true}
 return false
}
