// 每个物证按它在房间中的实际格数画。底边中心为局部原点，墙、台、手、地面分别落位。
// 原件另在「物证」绘制，两个小窗口在「袖珍」另画。三种视图都禁止重采样。
const items=[]
const D=0x171529,K=0x352139,V=0x593649,U=0x93504a,RD=0xb1272b,A=0xf34d24,PK=0xf79373,
 J=0xffbb5e,G=0xd78337,BZ=0x9d552f,LE=0xffe1a3,Y=0xffefbd,IV=0xfff0d2,
 WN=0xe4b47f,TA=0xba7a57,SN=0x8c7480,SL=0xb0b4c0,PB=0xbad0df,
 IC=0x68c2ee,DB=0x323c65,BL=0x437da3,SH=0x8891b8,RO=0xcc6048,LIL=0xad7b9b
let X=0,Y0=0,M=0,T=0,Q
const dot=(x,y,c)=>p(X+x,Y0+y,c)
const b=(x,y,w,h,c)=>box(X+x,Y0+y,w,h,c)
const l=(x,y,u,v,c)=>line(X+x,Y0+y,X+u,Y0+v,c)
const e=(x,y,rx,ry,c)=>oval(X+x,Y0+y,rx,ry,c)
const ribbon=(c,...xy)=>path(c,...xy.map((r,i)=>r+(i%2?Y0:X)))
const shape=(c,...xy)=>poly(c,...xy.map((r,i)=>r+(i%2?Y0:X)))
const number=(x,y,s,c,gap=1)=>micro(X+x,Y0+y,s,c,gap)
const rim=(x,y,w,h,lit,mid,dark,edge=D)=>panel(X+x,Y0+y,w,h,edge,lit,mid,dark)
function register(id,x,y,mount,shape,color,inkwork,rect){
 if(items[id]||!F(id))throw Error('现场物件登记 '+id)
 items[id]={id,x,y,mount,shape,color,inkwork,rect,print:mini,behind:['高','夹','钉','挂','架','背','贴','吊'].includes(mount)}
}
function inHand(a){
 let shift=a.dir===1&&a.walk?R(lerp(-9,9,ramp(a.walk.f,.16,.33))):9*a.dir
 const y=a.y-31+(a.walk?.bob||0)-(heights[a.i]-49)+R(.6*sin(a.t*2+a.i))
 const land=ramp(a.t,sceneTime(563),sceneTime(564.96))*ramp(a.t,sceneTime(628),sceneTime(625.05))
 const lift=R(10*ramp(a.t,sceneTime(532),sceneTime(535)))
 return [R(lerp(a.x+shift,159,land)),R(lerp(y+24-lift,109,land))]
}
function locate(q,d,m){
 const model=items[q.id]
 if(!model)return
 let {x,y,rect:r}=model,held=false
 if(q.id===3||q.id===4){
  const a=actorAt(4,q.cam,d,m,sceneTime(m))
  if(a?.post==='carry'){[x,y]=inHand(a);r=null;held=true}
 }
 if(!r)r=[x-12,y-21,25,25]
 return {q,sprite:q.place,model,x,y,r,held}
}
function mountIt(h){
 if(h==='台'||h==='地'||h==='碟'||h==='脚'){
  const w=h==='脚'?7:h==='碟'?9:12
  for(let j=-1;j<=2;j++){
   let a=w-(j===-1||j===2?3:0)
   for(let i=1-a;i<=a;i++){
    let k=X+i+(Y0+j)*W
    if(i+X>=0&&i+X<W)dot(i,j,mix(board[k],0x110c1c,(j===0?.68:j===1?.5:.27)*(1-abs(i)*.03)))
   }
  }
 }
 if(h==='架'||h==='前架'){
  b(-12,-1,25,4,K);b(-12,-1,24,1,TA);b(-11,0,23,1,U);b(-8,1,3,2,V);b(6,1,3,2,V)
  b(-9,1,18,1,K);b(-11,0,3,1,WN);b(4,0,5,1,BZ)
 }
}
function paintOne(o,m,force=false){
 const f=o.model
 if(o.held&&!force)return
 X=o.x;Y0=o.y;M=m;Q=o.q;T=ui.dim?1.7:m-Q.start
 mountIt(f.mount)
 f.inkwork()
}
function paintAll(state,layer){
 for(let o of state.objects)if(o.model&&(layer==='full'||o.model.behind===(layer==='back')))paintOne(o,state.m)
}
function study(id,m,bg=0,view=0){
 const old=board,r=clip,sd=seed
 try{
  const q=F(id),o=locate(q,q.day,m)
  if(!o)return null
  windowTo();board=new Uint32Array(N);board.fill(bg)
  if(view){
   const lens=pocketLens(probe(q.cam,q.day,m),view===2)
   mini(lens,o)
   return {frame:board,x:X,y:Y0,w:lens.w,h:lens.h}
  }
  paintOne(o,m,true)
  return {r:o.r,x:o.x,y:o.y,kind:o.model.shape,mount:o.model.mount,held:o.held,frame:board}
 }finally{board=old;clip=r;seed=sd}
}
function parcel(x,y,sealed){
 X=x;Y0=y;coldChest(sealed)
}
function pin(x,y,c=A){
 e(x,y+1,2,1,K);e(x,y,1,1,c);dot(x-1,y-1,Y)
}
function clipOn(x,y){
 b(x-2,y,5,6,D);b(x-1,y+1,3,4,TA);b(x-1,y+1,2,3,LE);dot(x,y+2,V)
}
function page(w=19,h=15,c=Y,x=-floor(w/2),y=1-h,fold=true){
 b(x-1,y-1,w+2,h+2,K);b(x,y,w,h,mix(c,V,.35));b(x,y,w-1,h-1,c)
 b(x+1,y,w-2,1,mix(c,IV,.69))
 if(fold){b(x+w-4,y+h-3,3,2,mix(c,V,.4));b(x+w-4,y+h-3,2,1,IV);dot(x+w-1,y+h-1,K);dot(x,y+h-2,TA)}
}
function shortLines(x,y,w,count,c=U,step=3){
 for(let j=0;j<count;j++){
  const len=w-(j*3+1)%4,a=min(len-2,3+j%3)
  b(x,y+j*step,a,1,c)
  if(len>a+1)b(x+a+1,y+j*step,len-a-1,1,c)
 }
}
function receipt(c=LE,w=19,h=16,head=RD){
 page(w,h,c)
 b(-floor(w/2)+2,3-h,w-5,2,head);shortLines(-floor(w/2)+2,6-h,w-5,2,BA(c))
}
function BA(c){return c===PB||c===SL?DB:U}
function taped(x,y,c=WN){b(x-3,y+1,7,2,V);b(x-3,y,7,2,c);b(x-2,y,3,1,IV)}
function splitBook(c=LE,left=Y){
 shape(D,-11,-13,-3,-14,0,-12,4,-14,10,-14,11,1,3,0,0,2,-10,1)
 b(-10,-12,9,12,c);b(1,-12,9,12,left);b(-1,-12,2,13,TA);b(-10,-1,9,1,WN);b(1,-1,9,1,WN)
 b(-9,-13,6,1,IV);b(3,-13,7,1,IV)
}
function reels(c=RO,label=Y,offset=0){
 const y=offset
 rim(-11,y-13,23,14,PK,c,mix(c,K,.52));b(-9,y-11,18,7,label)
 b(-7,y-7,14,2,DB)
 for(let x of [-6,5]){e(x,y-7,2,2,K);dot(x,y-7,IV);dot(x+(floor(T*2)%2?2:-2),y-7,SN)}
 b(-6,y-3,12,2,D);b(-4,y-3,7,1,TA);b(-2,y-10,5,1,RD);dot(9,y-2,Y)
}
function badge(x,y,r,c=RD){
 e(x,y,r,r,K);e(x,y,r-1,r-1,c);b(x-r+2,y,r*2-3,1,J);dot(x,y-1,Y);dot(x,y+1,LE)
}
function padClock(hours,minutes,c=Y,r=9){
 const y=-r
 b(-6,0,3,2,D);b(4,0,3,2,D)
 e(0,y,r+1,r+1,D);e(0,y,r,r,BZ);e(0,y,r-1,r-1,c)
 for(let j=0;j<12;j++)dot((r-2)*sin(j*PI/6),y-(r-2)*cos(j*PI/6),U)
 let h=(hours+minutes/60)*PI/6,m=minutes*PI/30
 l(0,y,sin(h)*(r-4),y-cos(h)*(r-4),K);l(0,y,sin(m)*(r-2),y-cos(m)*(r-2),RD)
 dot(0,y,J);dot(-4,y-r+2,IV)
}
function medallion(x,y,c=G,r=4){
 e(x,y,r+1,r+1,K);e(x,y,r,r,c);e(x,y,r-1,r-1,mix(c,IV,.3))
 b(x-2,y-1,4,2,BZ);b(x-2,y-2,3,1,Y)
}
function bottle(x,y,c=BL,w=4,h=14){
 b(x-w,y-h,w*2+1,h+1,D);b(x-w+1,y-h+1,2*w-1,h-1,c)
 b(x-2,y-h-4,5,5,D);b(x-1,y-h-3,3,5,c);b(x-3,y-h-4,7,2,J)
 b(x-w+1,y-h+2,1,h-5,PB);b(x-w+2,y-h+1,2,1,Y)
}
function bowl(c=IV,inside=WN,band=BL,u=0,v=0,w=10){
 const x=u,y=v
 e(x,y,4,1,D);e(x,y-1,4,1,WN)
 e(x,y-6,w,5,D);e(x,y-6,w-1,4,c);b(x-2,y-3,6,1,mix(c,U,.46))
 e(x,y-8,w,3,D);e(x,y-8,w-1,2,c);e(x,y-8,w-2,1,inside)
 b(x-w+3,y-5,w*2-6,1,band);b(x-w+4,y-9,4,1,IV)
}
function slimKey(x=0,y=-6,c=J,n=2){
 e(x-6,y,5,5,D);e(x-6,y,4,4,G);e(x-6,y,3,3,c);e(x-6,y,2,2,V)
 b(x-3,y-2,14,5,D);b(x-3,y-1,13,3,G);b(x-4,y-1,14,1,c)
 b(x-8,y-3,3,1,IV)
 for(let i=0;i<n;i++){b(x+8-i*3,y+1,3,5,D);b(x+8-i*3,y+1,2,i%2?3:4,c)}
}
function portrait(x,y,coat=RD,hair=K,v=WN){
 e(x,y+4,2,2,coat);e(x,y,2,3,hair);b(x-1,y,3,3,v);dot(x,y+2,RO);dot(x+1,y,K)
}
function photoCard(c=DB){
 page(21,16,IV);b(-9,-14,18,10,c);b(-9,-4,18,1,SN)
}
function chip(x,y,c=J){
 b(x-1,y-1,3,3,D);b(x-1,y-1,2,2,c);dot(x-1,y-1,Y)
}
function tagCord(x,y,u,v,c=Y){
 l(x,y+1,u,v+1,K);l(x,y,u,v,c);pin(x,y)
}
function shineAt(x,y,phase=.2){
 if(!ui.dim&&mod(T+.3,3.6)<phase){l(x-2,y,x+2,y,Y);l(x,y-2,x,y+2,IV)}
}
function petals(x,y,c,size=3){
 for(let j of [0,2,4,6,8]){
  const a=j*PI/5,u=x+(size-1)*sin(a),v=y+(size-1)*cos(a)
  e(u,v,size-1,size-1,mix(c,D,.32));e(u,v-1,size-2,size-2,c)
 }
 dot(x,y-1,J);dot(x-1,y-1,Y)
}
function cutLip(c=IV,inside=TA,line=RD){
 bowl(c,inside,line)
 shape(D,-9,-12,-5,-11,-7,-7,-5,-6,-10,-8)
 ribbon(K,-7,-8,-6,-6,-7,-5,-5,-3)
}
function letter(c=WN,open=false){
 if(open){shape(K,-10,-12,0,-19,10,-12);shape(LE,-9,-12,0,-18,9,-12)}
 page(21,13,c,-10,-12,false)
 ribbon(BZ,-10,-11,0,-5,9,-11);l(-10,-1,-3,-7,V);l(9,-1,3,-7,V)
}
