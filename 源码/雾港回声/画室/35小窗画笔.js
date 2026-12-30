// 两台把景物直接绘进小窗的相机。大窗和小窗只交换时刻、光源、动作和物件位置。
// L(四窗坐标,侧窗坐标) 选择两份构图，不做位图缩放。像素密度和大画面相同。
const insetPlaces=[]
// 小窗按各自的原格绘制。复用行遮罩，避免每个像素都创建一次查窗回调。
const insetGlass=new Uint8Array(122)
const insetFalloff=[93,122].map(width=>Float64Array.from({length:width},(_,x)=>((x-width*.5)/(width*.5))**4))
const smallSky=(p,q,r,l)=>mix(mix(q,p,l.day),r,l.warm)
function pocketLens(s,big){
 const {c,m,d,t}=s,plan=sets[c],L=(a,b)=>big?a:b,w=L(122,93),h=L(84,44),floorY=L(57,30)
 const X=k=>R(k*w/250),Y=k=>R(k*h/173)
 const sky=camera.daylight(m/60,d)
 const {day,warm,rain}=sky
 const red=0xc74332,signal=0xff6a32,plank=0x8c4b3d,shine=0xed9450,light=0xffdf9e,ivory=0xffedbe
 const [wall,seat,ground,pattern]=plan?.theme||[
  [0x333344,0x8f4735,0x905142,0],[0x244052,0x995742,0x735551,3],
  [0x4f7376,0x953933,0x855144,4],[0x8c3f36,0x874742,0x744548,1]
 ][c]
 const bulb=plan?.light||[[47,79,0xffb45a],[114,29,0xffb457],[67,17,0xffb457],[139,21,0xffc36c]][c]
 const windowBoxes=[],suns=[]
 const lampX=X(bulb[0]),lampY=Y(bulb[1])
 const tint=(col,v=.3)=>mix(col,nightInk,v),lit=(col,v=.3)=>mix(col,light,v)
 const strip=(x,y,n,col=plank)=>{
  box(x,y,n,3,nightInk);box(x+1,y,n-2,1,lit(col,.5))
  box(x+1,y+1,n-2,1,col)
 }
 const frame=(x,y,u,v,a=seat,b=tint(a),edge=ink)=>{
  box(x,y,u,v,edge);box(x+1,y+1,u-2,v-2,b)
  box(x+1,y+1,u-3,v-3,a);box(x+1,y+1,u-3,1,lit(a,.43))
  p(x+1,y+2,lit(a,.23))
 }
 const canvas=(x,y,u,v,col=0x715477,inset=0)=>{
  frame(x,y,u,v,plank);box(x+2,y+2,u-4,v-4,col)
  if(v>7&&u>6){
   const a=x+u-5,b=y+v-3
   if(inset===1){oval(a-1,y+4,1,1,0xffb96c);poly(0x534465,x+2,b,x+4,b-3,a,b-1,a+2,b)}
   else if(inset===2){box(x+3,y+3,u-6,1,red);for(let k=5;k<v-2;k+=2)box(x+3,y+k,u-6-k%3,1,0x975146)}
   else{oval(x+R(u/2),y+R(v*.4),1,2,plum);box(x+R(u/2)-2,b-2,5,3,0x59303a)}
  }
 }
 const woodFloor=()=>{
  seed=336+c
  box(0,0,w,h,wall)
  let color=lit(wall,.065),shade=tint(wall,.16)
  if(pattern===1||pattern===4){
   const width=L(12,8),breadth=L(5,3)
   box(0,0,w,floorY,tint(wall,.28))
   for(let y=0,n=0;y<floorY;y+=breadth,n++)for(let x=(n%2?-1:0)*floor(width/2);x<w;x+=width){
    let q=mix(shade,color,rng());box(x,y,width-1,breadth-1,q);box(x,y,ri(1,width-1),1,lit(q,.05))
   }
  }else{
   for(let u=0;u<w;u+=pattern===3?L(6,4):L(11,7)){
    box(u,0,1,floorY,shade);box(u+1,0,1,floorY,color)
   }
   for(let j=0;j<L(81,31);j++)box(ri(0,w-2),ri(2,floorY-2),ri(1,3),1,mix(wall,seat,.25))
  }
  box(0,floorY-4,w,5,tint(seat,.6));box(0,floorY-4,w,1,lit(seat,.16))
  box(0,floorY-2,w,1,seat)
  const board=L(4,2)
  for(let y=floorY,n=0;y<h;n++,y+=board){
   const col=mix(ground,seat,.14+(.12*(n%2)))
   box(0,y,w,board,tint(col,.24));box(0,y,w,1,tint(col,.47))
   for(let j=0;j<7;j++)box(ri(2,w-1),y+ri(1,board-1),ri(2,12),1,mix(col,ground,.15))
  }
  for(let j=-5;j<6;j++){
   let x=floor(w/2)+j*L(13,10)
   line(x,floorY,x+j*L(9,5),h,tint(ground,.58))
  }
  if(c!==18&&c!==44){
   box(0,0,w,2,ink);box(0,1,w,1,lit(wall,.22))
   box(0,2,w,1,tint(wall,.48))
  }
 }
 // 屋外沿用同一天的天气。海面只有几格，仍然要有潮线、船和能反光的楼窗。
 function coast(x,y,u,v,kind=0){
  const a=x+u,b=y+v,base=y+R(v*(kind===2?.86:kind===3?.55:.71)+(kind===2?0:1-2*sky.tide))
  const col=(q,r,z)=>smallSky(q,r,z,sky)
  const top=mix(col(0x639abd,0x151834,0x785178),0x596380,rain*.48)
  const end=mix(col(0xffe8b0,0x875173,0xffcf71),0xa8aeb5,rain*.53)
  const far=col(0x95909a,0x3a3558,0xbc6260),near=col(0x4d6680,0x28213e,0x803e4d)
  for(let j=y;j<base;j++){
   let f=(j-y)/(base-y)
   box(x,j,u,1,mix(top,end,f))
  }
  let mx=R(x+u*(c===0?.72:.62)),my=y+R((base-y)*(.16+.61*warm))
  for(let j=0;j<9;j++){
   let u1=ri(x,a-5),y1=ri(y,base-1),l=ri(2,7)
   box(u1,y1,min(l,a-u1),1,mix(near,end,.62))
  }
  if(rain<.5&&sky.clouds<.75&&(warm>.27||day<.37)&&u>17){
   let r=day<.37?L(3,2):L(5,3)
   my=max(my,y+r)
   if(day<.37)paintMoon(mx,my,r,sky,0xffefbd)
   else{oval(mx,my,r,r,0xfff0ad);box(mx-r,my+1,r+6,1,0xffbc77)}
  }
  if(kind===1||kind===2||kind===3){
   let last=ri(1,3)
   for(let n=x;n<a;n++){
    last=clamp(1,last+ri(-1,1),L(7,4))
    let q=R(L(3,2)*(1+sin(n*.17+c)))+last
    box(n,base-q,1,q,far)
    if(kind===2)box(n,base-last,1,last,near)
   }
  }
  if(kind!==2&&kind!==3){
   for(let j=0;j<2;j++)for(let i=x;i<a;){
    const w1=ri(2,L(7,5)),n=ri(2,min(base-y-1,L(11,6)))-j*2
    box(i,base-n,min(a-i,w1),n,j?near:far)
    if(j&&n>2&&i<a-1)for(let k=2;k<n;k+=2)if(rng()>.31)p(i+1,base-n+k,day<.82?0xffcc79:lit(near,.51))
    if(n>4&&i<a-1)box(i+1,base-n-2,1,2,j?near:far)
    i+=w1+ri(0,1)
   }
  }
  const water=col(kind===3?0xc99b77:0x527b92,0x1c284c,0xb35852)
  box(x,base,u,b-base,water)
  for(let q=0;q<floor(u*.69);q++){
   const i=ri(x,a-2),j=ri(base,b-1)
   let off=mod(q+floor(t*.8),5)
   box(i,j,min(1+off,a-i),1,abs(mx-i)<L(6,4)&&warm>.2?0xffcb6d:off===4?tint(water):lit(water,.22))
  }
  if(kind===1&&u>27){
   const k=x+mod(floor(t*.26)+c*9,u-8),z=base+min(3,b-base-1)
   box(k,z,7,1,nightInk);box(k+2,z-2,3,2,0xffde9e);box(k+3,z-4,1,3,plum);p(k+4,z-3,red)
  }
  seaFog(x,y+R(v*.1),u,R(v*.85),sky,t)
  if(rain>.15){
   for(let i=0;i<floor(rain*u*.63);i++){
    let a1=x+mod(i*93+floor(t*sky.wind*1.52),u),b1=y+mod(i*i+floor(t*28),v-2)
    box(a1,b1,1,2,0xabb9c0)
   }
  }
  windowBoxes.push([x,y,a,b])
 }
 function pane(x,y,u,v,cols=3,kind=0){
  frame(x-2,y-2,u+4,v+5,seat,plum);coast(x,y,u,v,kind)
  const bar=lit(wood,.12),q=R(y+v/4)
  box(x,q,u,1,ink);box(x,q-1,u,1,lit(bar,.65))
  for(let i=1;i<cols;i++){
   let a=x+floor(u*i/cols)
   box(a,y,L(2,1),v,tint(bar,.56));box(a,y,1,v,lit(bar,.25));p(a,q,ivory)
  }
  strip(x-3,y+v,u+6)
 }

 // 几格货架上的物件也有前沿和背光面。每个镜头指定密度。
 function shelf(x,y,u,v,n=3,style='书',wood=plank){
  frame(x,y,u,v,tint(wood,.5),ink)
  let col=[0xd76036,0xf8b35c,0xbbc1ae,0x824952,0xad573d,0x524369,0x496a8a]
  for(let i=0;i<n;i++){
   let base=R(y+1+(v-3)*(i+1)/n),a1=R(y+1+(v-3)*i/n),size=base-a1
   for(let j=x+2;j<x+u-3;){
    let q=ri(2,max(2,size-2)),fill=pick(col),ww=big?ri(2,4):ri(1,3)
    if(style==='书'){
     box(j,base-q,ww,q,tint(fill,.34));box(j,base-q,1,q,fill)
     if(q>3)box(j,base-q+1,ww,1,lit(fill,.52))
     j+=ww+mod(i+j,2)
    }else if(style==='药'||style==='酒'){
     if(j+3>=x+u-1)break
     const k=style==='药'?pick([0xfcd08a,0xc05437,0x763033]):pick([0x6a5263,0x4d5367,0xad4333])
     const z=max(2,q-1)
     box(j,base-z+1,L(3,2),z-1,k);box(j+1,base-z-1,1,2,lit(k))
     p(j+1,base-z-1,light);box(j,base-2,2,1,0xe7b885)
     j+=L(5,4)
    }else if(style==='碟'){
     const area=min(x+u-j-1,L(13,8))
     for(let k=1;k<q;k+=2)box(j,base-k,area-1,1,mix(fill,ivory,.43))
     j+=area
    }else{
     let width=L(8,6)
     if(j+width>x+u)width=x+u-j
     if(style==='收音'){
      box(j,a1+1,width-2,size-2,tint(wood,.2));box(j+1,base-3,3,2,ink);box(j+width-5,base-3,2,2,shine)
     }else{
      box(j,a1+1,width-1,size-1,ri(0,3)?wood:tint(wood,.35));box(j+1,a1+2,max(1,width-4),1,lit(wood,.6))
     }
     j+=width
    }
   }
   box(x+1,base,u-2,1,lit(wood,.37))
  }
  box(x+1,y+1,1,v-3,lit(wood,.42))
 }
 function cabinet(x,y,u,v,n=2,col=plank){
  frame(x,y,u,v,col)
  let f=L(6,4),rows=clamp(1,floor((v-1)/f),3)
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
   let z=floor((u-3)/n),q=floor((v-2)/rows),a=x+2+i*z,b=y+2+j*q
   box(a,b,z-1,q-1,tint(col,.49))
   box(a+1,b+1,z-3,q-3,col);box(a+1,b+1,z-4,1,lit(col,.24))
   box(a+floor(z/2)-1,b+1,L(3,2),1,light)
  }
 }
 function desk(x,y,u,h=L(17,9),ac=plank,kind=0){
  if(kind===1)cabinet(x,y+1,u,h,max(1,floor(u/L(19,15))),ac)
  else if(kind===2){frame(x,y+1,u,h,ac);box(x+2,y+3,u-4,h-5,tint(ac,.3))}
  else for(let j of [x+1,x+u-L(5,4)]){
   box(j,y+1,L(4,3),h,ink);box(j+1,y+2,L(2,1),h-3,tint(ac,.2));box(j+1,y+4,1,h-5,lit(ac,.2))
   box(j-1,y+h,L(6,4),1,ink)
  }
  strip(x-1,y,u+2,ac)
 }
 function pile(x,y,u,n=3,col=0xe9c498){
  for(let j=0;j<n;j++){
   let a=x+j%2
   box(a-1,y-2-2*j,u+2,2,ink)
   box(a,y-2-2*j,u,1,j%4===3?0xe69265:col)
  }
 }
 function crate(x,y,u,v,col=0xb77448){
  frame(x,y,u,v,col)
  line(x+2,y+v-2,x+u-2,y+1,lit(col,.4));box(x+3,y+2,3,2,tint(col,.5))
 }
 function lamp(x,y,shade=0xb34833){
  box(x,0,1,y,ink)
  const r=L(5,3)
  poly(ink,x-r-1,y,x-2,y-r,x+2,y-r,x+r+1,y)
  poly(shade,x-r,y-1,x-1,y-r+1,x+1,y-r+1,x+r,y-1)
  box(x-r,y,r*2+1,1,0xffb254);box(x-r+1,y,r*2-1,1,0xffefac)
  oval(x,y+1,L(2,1),1,0xffd262);suns.push([x,y,L(15,9),.23])
 }
 function dial(x,y,r,face=ivory,hands=m){
  oval(x,y,r+1,r+1,ink);oval(x,y,r,r,seat);oval(x,y,r-1,r-1,face)
  if(r>4)for(let j=0;j<12;j++)p(x+sin(j*PI/6)*(r-2),y+cos(j*PI/6)*(r-2),plank)
  for(let [p0,f]of [[hands/60,.73],[hands/720,.58]]){
   line(x,y,x+sin(TAU*p0)*r*f,y-cos(TAU*p0)*r*f,plum)
  }
  p(x,y,red)
 }
 function disc(x,y,r,a=t,col=0xa74d37,n=5){
  oval(x,y,r+1,r+1,ink);oval(x,y,r,r,col)
  for(let j=0;j<n;j++){
   let f=a+j*TAU/n
   oval(x+.63*r*sin(f),y+.63*r*cos(f),max(0,floor(.19*r)),max(0,floor(.19*r)),ink)
  }
  p(x,y,light);p(x-1,y-r,lit(col))
 }
 function plant(x,y,flowers=false){
  let col=[0x394450,0x604542,0x936543,0x7c6341]
  box(x-3,y-3,7,3,ink);box(x-2,y-3,5,2,plank);box(x-3,y-4,7,1,shine)
  for(let k=-3;k<=3;k++){
   let a=x+k*L(2,1),b=y-L(5,3)-ri(2,L(8,5))
   line(x,y-4,a,b,pick(col));p(a,b,0xae9255);p(a+1,b+1,0x869250)
   if(flowers&&k%2){oval(a,b,L(2,1),1,red);p(a,b,light);p(a-1,b-1,0xff9662)}
  }
 }
 function fire(x,y,u,v,col=0xf54b26){
  for(let j=0;j<u;j++){
   let d=R(v*(.47+.18*sin(t*6+j*.9)+.24*cos(t*8.5-j*.47)))
   box(x+j,y-d,1,d,col);box(x+j,y-R(.63*d),1,R(.63*d),0xfd942c);box(x+j,y-R(.29*d),1,R(.29*d),0xffd97e)
  }
  suns.push([x+R(u/2),y-v,L(15,10),.35])
 }
 function puff(x,y){
  for(let j=0;j<L(8,5);j++)if(mod(j+floor(t*9),4)!==0)p(x+R(1.2*sin(j+t*5)),y-j,mix(0xe2ccb4,wall,.3))
 }
 const when=()=>s.facts.length>0
 function bulbs(){
  seed=3441+c*14
  const ux=lampX,uy=lampY,heat=bulb[2],litA=heat>>16,litB=heat>>8&255,litC=heat&255
  const lampW=L(27,21),lampH=L(22,15)
  const side=insetFalloff[big?1:0]
  if(c===0){
   suns.push([X(205),Y(85),L(23,15),s.home?.kit?.25:.09])
   if(s.home?.tv)suns.push([X(77),Y(93),L(15,9),.10,0xaaceef])
  }
  for(let y=0;y<h;y++){
   let dy=((y-uy)/lampH)**2,edge=((y-h*.5)/(h*.5))**4
   insetGlass.fill(0,0,w)
   for(let j=0;j<windowBoxes.length;j++){
    const z=windowBoxes[j]
    if(y>=z[1]&&y<z[3])insetGlass.fill(1,max(0,Math.ceil(z[0])),max(0,min(w,Math.ceil(z[2]))))
   }
   for(let x=0;x<w;x++){
    let i=x+W*y,a=framePixels[i],r=a>>16,g=a>>8&255,b=a&255
    const uv=insetGlass[x]
    const corner=.11*(edge+side[x])
    const f=uv?1-corner*.52:.99-corner-(1-day)*.32-rain*.06
    const g1=uv?.05:Math.max(0,1-((x-ux)/lampW)**2-dy)*(.68-.28*day),aa=warm*(uv?.03:.20)
    const hot=r>224&&g>150,gain=hot?.96:0
    framePixels[i]=rgb(r*max(gain,f+aa)+g1*litA*(.08+r*.0015),g*max(gain-.15,f+aa*.36)+g1*litB*(.05+g*.0011),b*(f+.2*(1-day))+g1*litC*.15+5*(1-day))
   }
  }
  for(const [x,y,r,u,light] of suns)for(let a=max(0,y-r);a<=min(y+r,h-1);a++)for(let b=max(0,x-r);b<=min(x+r,w-1);b++){
   const e=((a-y)**2+(b-x)**2)/(r*r)
   if(e<1)glaze(b,a,light||0xff973f,(1-e)**2*u)
  }
 }
 const framePixels=board
 return {L,X,Y,w,h,big,c,d,m,t,s,sky,red,signal,plank,shine,light,ivory,wall,seat,ground,pattern,floorY,tint,lit,strip,frame,canvas,woodFloor,coast,pane,shelf,cabinet,desk,pile,crate,lamp,dial,disc,plant,puff,fire,when,bulbs,suns}
}

