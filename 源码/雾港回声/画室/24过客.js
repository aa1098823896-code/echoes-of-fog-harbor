// 靠近镜头的一条通道，左右脚在接触地面时固定。画面里和相纸上读同一只钟。
function passerAt(c,d,m){
 const q=meetingAt(c,d,m)
 if(!q)return null
 const rel=m-q.m,enter=rel<-3.2,leave=rel>3.2,edge=q.dir>0?-26:276
 let walk=enter?strideAt({x:edge,b:-10.5},{x:q.x,a:-3.2},rel):leave?strideAt({x:q.x,b:3.2},{x:edge,a:10.5},rel):null
 const x=walk?.x??q.x,y=164
 if(x<-24||x>274)return null
 const a={i:50+q.who,x,y,t:m+.46*q.who,dir:rel<3.05?q.dir:-q.dir,post:walk?'walk':'parcel',blend:1,turn:abs(rel-3.04)<.18||abs(rel+2.5)<.15,sit:0,walk,step:walk?.step||0,speaks:false,offer:ramp(rel,-3,-1.6)*ramp(rel,3.03,1.5),errand:q}
 const left=abs(rel+2.5),right=abs(rel-3.05)
 if(min(left,right)<.34)a.poseYaw=min(left,right)<.141?0:a.dir
 return a
}
function drawPasser(a,s){
 const l=daylight(s.m/60,s.d),night=1-l.day,{x,y}=a
 for(let j=0;j<4;j++)oval(x+5*j,y+3,12-j,3-j,mix(0x392537,ink,.62))
 const prev=board;board=passerLayer
 board.fill(0)
 human(a)
 // 侧逆光只打在人物的实心轮廓上，不影响房内的静物。
 const minX=max(0,x-43),maxX=min(249,x+43)
 for(let j=56;j<170;j++)for(let k=minX;k<=maxX;k++){
  const u=j*250+k,h=board[u]
  if(!h)continue
  const edge=k&&(!board[u-1]||!board[u-250]),tint=night*.2+l.rain*.072
  let tone=mix(h,0x281939,tint)
  if(edge)tone=mix(tone,0xffc36f,.27+l.warm*.52)
  else if(l.warm>.1)tone=mix(tone,0xff945b,.115*l.warm)
  frame[u]=tone
 }
 board=prev
}
const passerLayer=new Uint32Array(250*173)
function heldParcel(a,x,y){
 const z=a.errand.thing,d=a.dir,w=a.t
 let u=x+3*d,v=y+2
 const bone=0xfbe4ad,deep=0x301c2a,metal=0xd5d2b9,red=0xec4633,brass=0xe99b43
 const gl=(b,c)=>mix(b,c,.5)
 const rod=(j,k,b,c,col=ink)=>line(u+j,v+k,u+b,v+c,col)
 const frameBox=(dx,dy,b,h,base)=>{
  box(u+dx-1,v+dy-1,b+2,h+2,deep);box(u+dx,v+dy,b,h,base)
  box(u+dx+1,v+dy,b-2,1,gl(base,bone));box(u+dx+b-2,v+dy+1,2,h-1,gl(base,ink))
  box(u+dx,v+dy+h-2,b-1,2,gl(base,ink))
 }
 function handle(h=4,c=ink){rod(-5,h,-4,-1,c);rod(-4,-1,3,-1,c);rod(3,-1,5,h,c)}
 if(z===0||z===18){
  u+=3*d
  handle(4,brass)
  for(let i=-9;i<=9;i++){
   let b=R(10-sqrt(84-i*i))
   box(u+i,v+b,1,2,ink);p(u+i,v+b,brass)
   if(i%3===0)box(u+i,v+b+2,1,15-b,0xae7b45)
  }
  if(z===0){
   oval(u+1,v+10,4,3,ink);oval(u+1,v+9,3,3,0xffd517);oval(u+3,v+7,2,2,0xffed69);p(u+3,v+7,ink)
   box(u+5,v+8,2,1,red);rod(-6,8,-3,10,0xffc432);p(u,v+8,bone)
  }
  frameBox(-10,16,21,4,0xbd5733);box(u-8,v+13,17,1,brass);box(u,v+4,1,12,bone)
 }else if(z===1||z===2){
  const c=z===1?0xfd3a21:0x479efc
  u+=3*d
  rod(-5,-3,-5,1);rod(-5,1,-2,1);rod(-2,1,-2,-5);rod(-2,-5,1,-5);rod(1,-5,1,34)
  poly(ink,u-7,v+4,u-3,v+7,u,v+3,u+4,v+7,u+7,v+4,u+2,v+31,u-1,v+31)
  poly(c,u-6,v+7,u-3,v+9,u,v+5,u+3,v+8,u+6,v+6,u+1,v+30,u,v+30)
  rod(-4,8,0,27,gl(c,bone));rod(3,9,1,28,mix(c,ink,.45));box(u-4,v+14,9,3,ink);box(u-4,v+14,9,2,z===1?0xffd442:bone)
 }else if(z===3||z===4){
  handle(5);frameBox(-11,4,23,15,z===3?0xd3342b:0x345cbd)
  box(u-11,v+8,22,1,deep);box(u-10,v+5,20,2,z===3?0xf5583e:0x6299fe)
  if(z===3){box(u-4,v+10,9,3,bone);box(u-1,v+7,3,9,bone)}
  else for(let i of [-7,5]){box(u+i,v+7,3,5,deep);box(u+i,v+7,2,4,brass)}
 }else if(z===5){
  handle(3,0x6d493c);frameBox(-10,2,21,12,0x322a3a)
  box(u-10,v+2,20,3,metal);box(u-5,v,8,3,ink);box(u+6,v,3,2,red)
  for(let i=5;i>0;i--)oval(u+1,v+8,i,i,[0,0x0f1428,0x344e70,0x0f1428,0xc1bca6,deep][i])
  box(u,v+5,2,2,0xd7ffff)
 }else if(z===6||z===7){
  u+=5*d;let c=z===6?0xfff3ce:0xf43f24
  for(let j=0;j<7;j++){
   let b=u+R(8*cos(j*2.2)),z=v+R(7*sin(j*2.2))-15
   line(u-2*d,v+5,b,z,0x4a693b)
   oval(b,z,4,4,0x592331);oval(b,z,3,3,c);line(b-2,z-1,b,z-2,0xffecd4);box(b,z,2,2,brass)
  }
  poly(0xb67849,u-8,v-9,u+9,v-9,u+1,v+7,u-1,v+7)
  poly(0xffddaa,u-7,v-8,u+7,v-8,u,v+5)
  box(u-5,v-3,11,2,red)
 }else if(z===8){
  u+=d*2;oval(u,v,13,8,ink);oval(u,v-1,12,7,0xf5d298);oval(u+8*d,v-4,5,5,bone)
  for(let j=-1;j<2;j++)for(let k=0;k<2;k++)rod(j*5-4+k,-6,j*5+3+k,5,0x5163b3)
  rod(3*d,-4,6*d,-9,bone);box(u+6*d,v-2,3,1,0x957975)
 }else if(z===9||z===20){
  frameBox(-10,1,22,24,0xc27336)
  if(z===20){
   box(u-7,v+4,16,17,0x7b6881)
   oval(u,v+11,4,5,deep);oval(u,v+12,3,3,0xefbb80)
   poly(0x3c2f51,u-6,v+20,u-4,v+15,u+4,v+15,u+7,v+20)
  }else{
   // 镂空处透出房间和手臂，四边铜片保留。
   box(u-7,v+4,16,17,0)
   box(u-8,v+19,2,3,0xffd98a)
  }
  box(u+7,v+1,5,4,0xffd15a);box(u-10,v+1,3,23,0xe89d49)
 }else if(z===10){
  oval(u,v+8,11,11,ink);oval(u,v+8,10,10,0xb4a6a1);oval(u,v+8,8,8,0x756776)
  oval(u,v+8,2,2,ink)
  for(let i=0;i<5;i++)oval(u+6*cos(i*1.26),v+8+6*sin(i*1.26),2,2,0x30283b)
  rod(10,10,11,22,ink);rod(11,22,17,25,ink)
 }else if(z===11){
  handle(4);frameBox(-12,4,23,17,0x9e5332);box(u-11,v+4,20,6,0xc77548)
  box(u-5,v+6,11,6,bone);rod(-5,6,1,9,red);rod(1,9,5,6,red);box(u-2,v+13,3,4,0xffae58)
 }else if(z===12||z===13){
  let n=z===12?1:2;handle(6,0x795442)
  for(let j=0;j<n;j++){
   let b=u+(j*10-(n-1)*5)
   box(b-4,v+3,9,14,ink);box(b-3,v+4,7,11,red);box(b-4,v+4,9,2,0xffaf58)
   box(b-4,v+12,13,7,ink);box(b-3,v+12,11,5,red);box(b+4,v+13,2,1,bone)
  }
 }else if(z===14){
  for(let k=-2;k<=2;k++)rod(k-2,-5,k+6,17,abs(k)===2?ink:metal)
  oval(u-3,v-10,6,6,metal);box(u-5,v-16,5,8,0);oval(u+6,v+16,2,2,deep)
 }else if(z===15){
  frameBox(-10,19,22,4,0x5b3831);oval(u,v+10,11,11,ink);oval(u,v+10,10,10,brass);oval(u,v+10,8,8,bone)
  rod(0,10,0,3);rod(0,10,4,13);box(u-7,v+10,1,1,ink)
 }else if(z===16||z===21){
  handle(4);frameBox(-7,4,15,17,0x44313b);box(u-5,v+7,11,10,z===16?0xffde68:0x655458)
  box(u-9,v+19,19,3,0x713733)
  if(z===16){
   oval(u,v+12+sin(w*8),3,4,0xff9a33);box(u-1,v+10,3,6,bone);p(u-2,v+7,0xffeee1)
  }
 }else if(z===17){
  handle(4);frameBox(-8,4,17,22,0x646384);box(u-4,v+2,6,3,0xc73025)
  for(let i=0;i<3;i++)box(u-9,v+6+i*8,20,2,0xaca6a0)
 }else if(z===19){
  u+=3*d
  poly(deep,u-13,v-7,u-4,v-3,u+1,v-11,u+7,v-3,u+14,v-7,u+9,v+3,u-7,v+3)
  poly(0xfff2d4,u-11,v-5,u-4,v-2,u+1,v-9,u+6,v-2,u+12,v-5,u+8,v+2,u-7,v+2)
  path(0xa48476,u-5,v-2,u,v+1,u+7,v-2)
 }
 oval(x,y,2,2,suits[a.i][6]);box(x-2,y-1,4,1,bone)
}
