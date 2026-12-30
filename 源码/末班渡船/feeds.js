function draw(...args){return fullCamera(...args)}
function drawSmall(...args){return miniCamera(...args)}
function cast(...args){return actorsHere(...args)}
function faceSmall(...args){return facePort(...args)}

function cameraLighting(cam,d,m,t){
 let L=daylight(m/60),night=1-L.day,rain=L.rain
 const windows=[[0,0,0,0],[148,16,90,73],[74,13,126,68],[146,12,95,61]]
 const [x0,y0,width,height]=windows[cam]
 const lights=[[0,0],[110,26],[57,23],[111,22]]
 const [a,b]=lights[cam]
 const open=cam!==1||d===1||d===2&&m<930||visited('repair',d,m)
 const strength=open?1:.28,hot=cam===3?.55:.24
 for(let y=0;y<H;y++){
  const yy=(y-b)/98,diff=((y-96)/74)**2
  for(let x=0;x<W;x++){
   let n=x+y*W,c=frame[n],r=c>>16,b1=c&255,g1=c>>8&255
   let edge=1-.16*(((x-126)/126)**4+((y-87)/93)**4)
   let left=(x-a)/73,lamp=max(0,1-left*left-yy*yy)*strength
   let second=max(0,1-((x-(cam===2?173:cam===3?57:51))/71)**2-diff)
   let windowHit=x>x0&&x<x0+width&&y>y0&&y<y0+height
   let q=windowHit?1:(.93-.39*night-.13*rain)
   let sun=L.warm*max(0,1-abs(x+R(y*.48)-x0-width*.6)/104)
   let cast=max(0,1-abs(x+.52*y-(x0+width*.56+32))/60)*L.day
   if(y>112&&mod(floor(x+y*.52),32)<5)cast*=.25
   let yellow=1.36*sun+.52*cast+.79*lamp+second*(hot+.56*night)
   let red=r*(q*edge+.54*yellow)+17*yellow
   let green=g1*(q*edge+.3*yellow)+8*yellow+4*night
   let blue=b1*(q*edge+.07*yellow+.34*night)+9*night
   if(r>=232&&g1>=175&&b1<144){red=max(red,r*.94);green=max(green,g1*.9)}
   frame[n]=rgb(red,green,blue)
  }
 }
 spotlight(a,b,54,47,0xffbd51,.16*strength)
 if(cam===1){
  if(camera.state(t,d).echo)spotlight(194,90,29,19,0xffef8a,ui.dim?.18:.83)
  if(m>1100&&open)spotlight(136+R(sin(t*.67)*123),60,44,76,0xffde95,.13)
 }
 if(cam===3)spotlight(63,85,43,45,0xff873d,.12)
}
let roomState=null
function fullCamera(cam,d,m){
 board=frame;windowTo();seed=17+d
 const t=sceneTime(m),cast=actorsHere(cam,d,m)
 if(cam===0){
  roomState=camera.draw(t,d);frame.set(camera.out)
  if(ui.dim&&(roomState.flash||roomState.echo)){
   const x=roomState.flash?128:95,y=roomState.flash?85:40
   spotlight(x,y,17,14,0x61474a,.63)
  }
  homeObjects(d,m,t,roomState)
 }else{
  roomState=null
  ;[0,tower,wharf,pressroom][cam](d,m,t)
  const speech=voiceHere(d,m,cam),who=speech?liveLine(speech,m)[0]:-1
  for(const actor of cast.slice().sort((a,b)=>a.y-b.y))human({...actor,speaks:who===actor.i})
  ;[0,towerFront,wharfFront,pressFront][cam](d,m,t)
  extraObjects(cam,d,m,t)
  cameraLighting(cam,d,m,t)
 }
 for(const f of visibleFacts(d,m,cam))if(f.sprite)taskObject(f)
 return {image:frame,cast,subject:roomState,t}
}
