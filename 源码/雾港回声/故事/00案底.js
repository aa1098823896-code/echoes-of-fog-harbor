// 编排索引。地点、人物、日期、证据和决定有彼此独立的编号。序号不会因开档改变。
const DIST=[],ROOM=[],CASES=[],FACTS=[],ERRANDS=[],CROSS=[]
const homeDay=d=>mod(d-1,4)+1,district=d=>floor((d-1)/4),areaBase=d=>district(d)*4
const date=d=>{let n=3+d-1;return (n>30?10:9)+'月'+(n>30?n-30:n)+'日'}
const dayLine=s=>date(s.day)+'　'+DIST[district(s.day)].area+'　'+hm(s.m)
const startAt=d=>d===1?1056:420
const endAt=d=>d===48?1300:1430
const timeVal=(d,m)=>d*1440+m,now=()=>timeVal(g.day,g.m)
const episode=()=>ui.review||{day:g.day,m:g.m,cam:g.cam}
const when=q=>timeVal(q.day,q.m),passed=q=>when(q)<=now()
const anytime=(m,q)=>q&&m>=q.start&&m<q.end
const clues={letter:{start:1118,end:1269},seal:{start:565,end:633},coin:{start:882,end:1004}}
const caseOf=d=>CASES[d-1],hereCase=()=>caseOf(g.day)
const F=id=>FACTS[id],RNAME=i=>ROOM[i].name
const dayKey=d=>'case'+d
const postOf=i=>String(2000+((i*2381+206)%7811))
const lineName=i=>idFor(i)+'  '+ROOM[i].spot
// 线索数据依次为线路、时刻、可持续分钟、原格锚点或物件位置、留底关键词、观察描述和当时说的话。
function ev(cam,m,span,place,name,text,say=''){return {cam,m,span,place,name,text,say}}
function person(spot,name,job,about,look,kind,recall){return {spot,name,job,about,look,kind,recall}}
function dossier(title,lead,words,story,facts,directory,ask,reply,puzzle,truth,wire,help,air,cut){
 return {title,lead,words,story,facts,directory,ask,reply,puzzle,truth,wire,ways:[help,air,cut]}
}
function choice(text,reply,later){return {text,reply,later}}
function side(lead,friend,night,task,title,request,thing,answer,good,bad,code=0){
 return {lead,friend,night,task,title,request,thing,answer,good,bad,code}
}
function spool(from,to,word,sender,other,answer,otherEnd){return {from,to,word,sender,other,answer,otherEnd}}
function volume(area,title,chapter,found,seal,residents,cases,jobs,cross){
 const i=DIST.length,base=i*4
 if(residents.length!==4||cases.length!==4)throw Error(area+' 分配错误')
 let dist={id:i,area,title,chapter,found,seal,base}
 DIST.push(dist)
 residents.forEach((r,k)=>ROOM.push({...r,id:base+k,district:i,number:postOf(base+k)}))
 function define(f,d,link,order){
  let id=FACTS.length,cam=base+f.cam
  const item={...f,day:d,start:f.m,end:min(endAt(d),f.m+f.span),cam,id,order,link}
  FACTS.push(item)
  return id
 }
 cases.forEach((s,k)=>{
  const day=base+k+1,lead=base+s.lead
  const ids=s.facts.map((q,j)=>define(q,day,'main',j))
  const conn=s.wire.map(n=>n>=0?base+n:n)
  const sheet={...s,ids,day,lead,conn,base,index:k,district:i}
  CASES.push(sheet)
 })
 dist.jobs=[]
 jobs.forEach((q,k)=>{
  let id=ERRANDS.length,day=base+q.night
  let itemId=define(q.thing,day,'side',id)
  dist.jobs.push(id)
  ERRANDS.push({...q,id,lead:base+q.lead,friend:base+q.friend,day,due:base+min(4,q.night+1),itemId})
 })
 CROSS.push({...cross,id:i,from:base+cross.from,to:cross.to>=0?base+cross.to:-cross.to-1})
}
function visible(d,m,c){
 if(g?.mode==='extra'||g?.mode==='editor')return taskObjects(c,d,m)
 return FACTS.filter(q=>q.day===d&&q.cam===c&&anytime(m,q))
}
const visitMap={warn:[1,0],name:[1,2],post:['j',0],repair:['j',1],badge:[2,0],cold:['j',2],sold:[3,2],carbon:[3,1],bribe:[2,2],return:[4,0],cupStory:['s',0]}
let silentSeat=0
function visited(name,d,m){
 const def=visitMap[name];if(!g||!def)return false
 const [src,what]=def,q=src==='j'?g.errands[what]:src==='s'?g.cross[what]:g.decisions[src]
 return silentSeat!==src&&!!q&&q.at<=timeVal(d,m)&&(src==='j'||src==='s'?q.good:q.pick===what)
}
function voiceHere(d,m,cam){return visible(d,m,cam).some(q=>q.say&&m-q.m<10)}
function available(d,m,c){return visible(d,m,c).find(q=>!g.seen[q.id])}

