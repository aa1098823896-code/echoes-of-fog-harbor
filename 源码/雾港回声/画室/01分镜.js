// 局部相机，无图像缩小。所有地点都使用统一的港区分钟，大小窗各画各的。
const nightOf=d=>homeDay(d)
const viewSlot=(q,c)=>q.cam===c
const dayCast=(c,d,m)=>naturalCast(c,d,m)
function probe(c,d,m,live=false){
 let t=sceneTime(m),cast=dayCast(c,d,m),subject=null
 const away=!live&&coveringAt(c,d,m)
 if(away)cast=cast.filter(a=>(a.person??a.i)!==c)
 let facts=visible(d,m,c)
 const room=ROOM[c]
 return {c,d,m,t,cast,room,facts,subject,away}
}
function drawCamera(c,d,m,override=null){
 let state=probe(c,d,m)
 const outcome=g.decisions[c+1]
 if(override===null&&!['editor','extra'].includes(g.mode))state.visitor=passerAt(c,d,m)
 state.response=override??(outcome&&outcome.at<=timeVal(d,m)?outcome.pick:-1)
 if(override!==null)state.facts=[]
 if(state.response>=0)state.change=remnants[c]
 if(override===-1)silentSeat=c+1
 try{
  let rendered=renderCamera(state)
  if((rendered.shade=shutterAt(c,d,m)))shutterPicture(rendered)
  return rendered
 }finally{silentSeat=0}
}
function renderCamera(state){
 const {c,d,m}=state
 airDay=d;airRoom=c
 const {cast,t,facts}=state
 board=frame;windowTo();seed=761+d+c*63
 const objects=state.objects=propsFor(c,d,m,facts)
 if(c===0){
  if(state.away)state.clerk={...camera.state(t,d),x:-92,sh:{},k:'gaze',vacant:true,bed:1,lie:0,sit:0,speak:false,mug:null,echo:false,flash:false,tap:false,fire:false,tv:false,cold:0,down:0}
  state.subject=camera.draw(t,d,state.clerk,surface=>{const tmp=board;board=surface;wallPhone(c,state.wire);board=tmp});frame.set(camera.out);homeObjects(d,m,t,state.subject)
  if(ui.dim&&(state.subject.flash||state.subject.echo))spotlight(state.subject.flash?128:95,state.subject.flash?85:40,18,18,0x624344,.56)
  if(state.away)state.subject=null
  else state.subject.harborDay=d
 }else if(c<4){
  ;[null,tower,wharf,pressroom][c](d,m,t)
  dailyObjects(state)
  wallPhone(c,state.wire)
  const live=voiceHere(d,m,c)
  for(const actor of cast.slice().sort((a,b)=>a.y-b.y)){
   const pose={...actor,speaks:state.wire?actor.speaks:actor.i===c&&live}
   human(pose)
   actor.joints=pose.joints
  }
  ;[null,towerFront,wharfFront,pressFront][c](d,m,t)
  dailyObjects(state,true)
  // 印厂柜台压住跑腿员的腿，提到案沿以上的冷箱与手指仍在柜台前。
  if(c===3){
   const a=cast.find(v=>v.i===4&&v.post==='carry')
   if(a){
    const [x,y]=floorThings.inHand(a)
    floorThings.parcel(x,y,m>=565)
    box(x-10,y-3,4,2,suits[4][6]);box(x+6,y-3,4,2,suits[4][6])
   }
  }
  extraObjects(c,d,m,t);cameraLighting(c,d,m,t)
 }else scenic(state)
 windowTo()
 if(c<4)leaveTrace(state)
 if(c<4)floorThings.paintAll(state,'full')
 for(const o of objects)if(o.sprite&&!o.model)drawThing(o,d,m,t)
 roomEffects(state,objects)
 if(state.visitor)drawPasser(state.visitor,state)
 if(state.wire)finishReceiver(state)
 return {...state,image:frame,objects}
}
function propsFor(c,d,m,facts=visible(d,m,c)){
 return facts.map(q=>{
  if(q.link==='task')return {q,sprite:q.place,x:q.x,y:q.y,r:[q.x-12,q.y-21,25,25]}
  const obj=floorThings.locate(q,d,m)
  if(!obj)throw Error('找不到现场物件 '+q.id)
  return obj
 })
}
function drawThing(obj,d,m,t){
 let {sprite:k,x,y}=obj
 oval(x,y+1,12,2,0x261a29)
 if(k==='卷'){
  box(x-10,y-12,21,14,ink);box(x-9,y-12,19,12,0x99353a);box(x-9,y-12,19,1,0xff994d)
  box(x-8,y-10,17,6,cream);box(x-7,y-9,15,4,0x773043)
  for(let a of [x-5,x+5]){oval(a,y-7,2,2,0x2c2139);p(a,y-7,putty)}
  box(x-5,y-3,11,2,0x4c2635);return
 }
 if(k==='箱'||k==='盒'){cooler(x,y-16);return}
 if(k==='波'){
  panel(x-10,y-14,22,15,ink,0xf6c46d,0x6e392c,0x442637)
  box(x-8,y-11,18,7,0x221e33);micro(x-7,y-10,'93.6',0xffbc6c)
  box(x-6,y-3,5,2,0xbe4945)
  for(let n=0;n<3;n++)box(x+2+3*n,y-3,2,2,0xead79f);return
 }
 if(k==='闸'){
  panel(x-8,y-18,16,20,ink,putty,0x97513a,wood);box(x-5,y-16,10,13,ink)
  box(x-3,y-12,5,9,spruce);box(x-5,y-13,9,5,0xdb362b);box(x-4,y-13,7,1,0xff8a47);return
 }
 if(k==='照'){
  poly(ink,x-11,y-13,x+8,y-15,x+11,y-2,x-9,y+1);poly(0xffe0ae,x-10,y-12,x+7,y-14,x+9,y-2,x-8,y)
  poly(0x4b4862,x-8,y-11,x+5,y-12,x+7,y-5,x-6,y-3)
  for(let i=-1;i<=1;i++){oval(x+i*4,y-9-i,1,2,0xe99065);box(x+i*4-1,y-7-i,3,2,0xffbc5c)}
  return
 }
 if(k==='告'){
  panel(x-8,y-20,17,21,ink,0xfff4bb,0xe9bd82,0x622932);box(x-5,y-18,11,2,0xbc3736)
  for(let j=0;j<3;j++)box(x-5,y-14+j*3,9,1,0x92513c)
  box(x+1,y-7,4,4,0xcb4634);box(x-2,y-19,3,3,0xb02a25);return
 }
 artifact(obj,t)
}
function roomEffects(state){
 if(state.c>=4)neighborhoodEffects(state)
}
