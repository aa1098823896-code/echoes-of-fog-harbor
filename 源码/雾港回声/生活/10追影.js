// 即使漏看一班也能从值班录像取证。分拣只认自己冲洗过的片子，保存在街区，不依赖页面缓存。
const filmLog=i=>g.network.chase?.[i]
const printed=q=>!!filmLog(q.i)?.neg[q.k]
const chaseDone=()=>Object.values(g.network.chase||{}).filter(q=>q.finish!==null).length
const hiddenFaces=()=>Object.values(g.network.chase||{}).filter(q=>q.finish===0).length
const photoCount=()=>sum(Object.values(g.network.chase||{}).map(a=>Object.keys(a.neg).length))
const pairFits=(i,p)=>p.length===2&&chaseRolls[i].pair.every(k=>p.includes(k))
function freshFilm(){
 return {neg:{},pair:[],finish:null,verified:false,misses:0,covered:[0,0]}
}
function editFilm(i){
 const shelf=g.network.chase??={}
 return shelf[i]??=freshFilm()
}
function openPhotos(i=district(episode().day)){
 if(!normal())return go('clips')
 if(i>district(g.day))return tell('那一带还没通线')
 ui.playing=false;ui.side=null;ui.intro=null
 go('chase',{i})
}
function snapVisitor(q){
 if(!normal())return recordClip(q.cam)
 let ep=episode()
 if(q!==meetingAt(ep.cam,ep.day,ep.m))return tell('人已经走了，试试键盘上的照片')
 if(!passed(q)){ui.playing=false;return waitFor(q.day,q.m,q.cam)}
 // 从进入画面的这段短片中固定取人停稳、递出东西的那一格。
 let roll=editFilm(q.i),old=printed(q)
 if(!old){
  roll.neg[q.k]=now();log('洗出底片　'+ROOM[q.cam].spot+' · '+hm(q.m),2)
  fx('snap',.09)
 }
 openPhotos(q.i)
 ui.s.last=q.k
}
function locatePrint(q){
 if(q.day>g.day)return tell(date(q.day)+'才会经过这里。先看别的。')
 moment(q.day,q.m,q.cam)
 if(!ui.ask)tell('点前面那个人，或右上角的相机',3)
}
function choosePrint(s,q){
 if(!printed(q))return locatePrint(q)
 const roll=editFilm(q.i)
 if(roll.verified)return go('portraitFile',{i:q.i,k:q.k})
 let p=roll.pair
 s.last=q.k;s.feedback=false;s.clue=false
 if(p.includes(q.k))p.splice(p.indexOf(q.k),1)
 else if(p.length<2)p.push(q.k)
 else return tell('先点一张带圈的相片撤下它')
}
function checkPrints(s){
 const roll=editFilm(s.i)
 if(roll.verified)return go('print',{i:s.i})
 if(!pairFits(s.i,roll.pair)){
  roll.misses++;s.feedback=true;s.clue=false;s.last=null;fx('fail');return
 }
 roll.verified=true;roll.pair.sort((a,b)=>chaseRolls[s.i].frames[a].when-chaseRolls[s.i].frames[b].when)
 s.last=null;fx('win');go('print',{i:s.i})
}
function sendPrints(i){
 let roll=filmLog(i),r=chaseRolls[i]
 if(!normal()||g.end||g.final||!roll?.verified||roll.finish!==null)return
 let n=sum(roll.covered),mask=n===2
 if(n===1)return tell('遮住两张脸，或撕掉已贴的黑纸。')
 ask(mask?'把两张脸都遮住？':'把两张原片登出来？',mask?'相馆交出物证，保留姓名。信任加一。'+(casual()?'':'暴露最多减十四。'):'报社按原样印出来。拿十六元稿费。'+(casual()?'':'暴露最多加八。')+'他们会被认出来。',()=>{
  save('decision')
  roll.finish=mask?0:1;roll.at=now()
  if(mask){g.trust++;addHeat(-1.4,'匿名寄片')}
  else{balance(16,'照片稿费');addHeat(.8,'见报')}
  let tip=mask?'物证刊出':'原片见报'
  log('追影 · '+r.title+'　'+tip,3)
  letter('暗房 · 岑照',r.title+'　'+tip,mask?r.hide:r.give,'chase',i)
  if(chaseDone()===6)letter('岑照','底片凑够半卷了','总机拆走前，记得接一次相馆。集齐十二组，我再请你照最后一张。','chase',i)
  fx('win');go('print',{i},true)
 },mask?'寄出遮脸版':'公开原片')
}
function inviteChase(i){
 let r=chaseRolls[i]
 letter('照相馆 · 岑照','追影　'+r.title,'键盘上有张相片，点开能翻底片。看见一个手上拿着东西的人走过来，点他留个影。错过的人也能从录像里找回来。\n'+r.challenge,'chase',i)
}

