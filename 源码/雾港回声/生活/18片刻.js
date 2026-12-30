// 认得一个人，也可以从一件平常事开始。只用已经过去的十秒。
// 保存的只有日期、原带的时刻和定格位置。不截屏，不读取其他设备。
const pickedScene=c=>g.network?.stills?.[c]??null
const keptScenes=()=>Object.keys(g.network.stills||{}).map(Number).sort((c,b)=>pickedScene(b).at-pickedScene(c).at)
function barAvailable(a,c,d,m){
 if(!inScene(d,m,c)||m+10>endAt(d)||timeVal(d,m+10)>timeVal(a.day,a.m))return false
 const i=district(d),v=a.network?.windows?.joins?.[i],s=v?.used
 if(v?.c===c&&s?.d===d&&m<s.m&&m+10>s.m-70)return false
 if(homeDay(d)===3){
  const z=returnsOfLight[i],p=a.network?.shade?.[i]
  if(z.c===c&&p&&p.pick!==2&&m<min(p.broke??z.end,z.end)&&m+10>z.start)return false
 }
 return true
}
function dailyBar(c){
 if(!normal()||!ROOM[c])return
 const held=pickedScene(c)
 if(held&&barAvailable(g,c,held.d,held.m))return held
 const day=areaBase(c+1)+1
 for(let d=min(day+3,g.day);d>=day;d--){
  const bars=studio.habitBars(c,d)
  for(let j=bars.length-1;j>=0;j--){
   const m=bars[j].a
   if(barAvailable(g,c,d,m))return {d,m}
  }
 }
}
const trueSlot=c=>Number('201012021201021210102021201201210201021210120102'[c])
const lineChoice=(c,k)=>heldMoments[c][2+mod(k-trueSlot(c),3)]
function openMoment(c,album=false){
 const v=dailyBar(c)
 if(!v)return tell('还没录到一整段，晚些再翻。')
 const mark=pickedScene(c)
 const frame=mark?.f??(ui.dim?51:0)
 go('dayFilm',{c,d:v.d,m:v.m,f:frame,move:!ui.dim&&!mark,origin:ui.t,album})
}
const filmFrame=s=>s.move?floor(mod(s.f+max(0,ui.t-s.origin)*12,120)):s.f
function fixFilm(s,f,start=false){
 s.f=clamp(0,R(f),119);s.origin=ui.t;s.move=start
}
function playFilm(s){
 fixFilm(s,filmFrame(s),!s.move)
 fx('press')
}
function switchMoment(s,n){
 const deck=keptScenes(),c=deck[mod(deck.indexOf(s.c)+n,deck.length)],q=pickedScene(c)
 if(!q)return
 Object.assign(s,{c,d:q.d,m:q.m,hint:false,wrong:null,album:true})
 fixFilm(s,q.f)
}
function noteLife(s,answer){
 const {c,d,m}=s
 if(!normal()||pickedScene(c)||g.report||g.final||g.end||!barAvailable(g,c,d,m))return
 if(answer!==trueSlot(c)){
  s.wrong=answer
  fixFilm(s,0,!ui.dim)
  fx('fail');return
 }
 // 手动拖带保留选中的那一格。正在放映时，如果正好在起手前或收手后，就停在物件最清楚的时刻。
 const head=filmFrame(s),f=s.move&&(head<15||head>105)?51:head
 fixFilm(s,f)
 const t=g.network.stills??={}
 t[c]={d,m,f,at:now()}
 g.rooms[c]=1
 log('记得'+RNAME(c)+'的'+heldMoments[c][0],3)
 fx('snap')
}
function validStills(a){
 const table=a.network?.stills
 if(table===undefined)return true
 if(!['normal','hard','calm'].includes(a.mode))return false
 return numbered(table,0,47,(v,c)=>{
  if(!isObj(v)||!inDay(v.d)||!fitNum(v.m)||!intFit(0,v.f,119)||!fitNum(v.at,timeVal(v.d,v.m+10),timeVal(a.day,a.m)))return false
  if(!barAvailable(a,c,v.d,v.m))return false
  return studio.habitBars(c,v.d).some(s=>abs(v.m-s.a)<1e-5)
 })
}
