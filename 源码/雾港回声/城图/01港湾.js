function skyAndBank(){
 const H0=color(0x5b82bc,0xbc536e,0x19172d),H1=color(0xffe0ac,0xffbd70,0x674266)
 const light=color(0xede0c7,0xffe09b,0x977388)
 for(let j=0;j<85;j++)box(0,j,W,1,mix(mix(H0,H1,ramp(j,-3,53)),0x6e708f,weather.clouds*.62))
 for(let j=0;j<95;j++){
  let x=ri(0,479),y=ri(1,47)
  if(night>.62)p(x,y,j%4?K:L)
 }
 const sx=R(175-47*weather.dawn),sy=R(11+30*evening)
 if(weather.clouds<.71){
  for(let j=23;j>12;j--)for(let k=-j;k<=j;k++){
   let v=R(sqrt(j*j-k*k))
   glaze(sx+k,sy-v,H1,.18);glaze(sx+k,sy+v,H1,.18)
  }
  if(night>.86)paintMoon(sx,max(14,sy),11,weather,0xffecc7)
  else oval(sx,sy,12,12,0xffffb8)
 }
 for(let j=0;j<23;j++){
  const x=ri(-12,488),y=ri(5,50),w=ri(6,54)
  box(x,y,w,2,mix(H1,light,.33));box(x+4,y-2,R(w*.65),3,mix(H1,H0,.18))
  box(x-3,y+3,w+9,1,light)
  if(j%2)box(x+8,y+5,ri(3,16),1,light)
 }
 const ridge=[[-8,39],[36,26],[61,32],[79,23],[125,43],[158,49],[194,44],[244,33],[279,46],[331,30],[360,39],[417,31],[479,51]]
 for(let band=0;band<3;band++){
  let col=mix(H1,indigo,.5+band*.23),tw=ri(0,29)
  for(let x=0;x<480;x++){
   let z=ridge.findIndex(u=>u[0]>=x),[u,v]=ridge[z],[a,b]=ridge[z-1]
   const h=R(lerp(b,v,(x-a)/(u-a))+band*6+3*sin((x+tw)*.11)+1.6*cos(x*.28)+ri(-1,1))
   box(x,h,1,98-h,col)
   if(x%5===1)box(x,h+4,2,1,mix(col,L,.24))
  }
 }
 for(let j=0;j<120;j++){
  let x=ri(0,479),y=ri(59,85),h=ri(3,11),w=ri(2,6)
  box(x,y-h,w,h,j%3?K:indigo);box(x,y-h,w,1,stone)
  if(j%4)lightsAt(x,y-h+1,w-1,min(5,h-2),j)
 }
 // 前景山坡。背面向晚霞，渔埠坐落在海湾两端。
 poly(M,0,61,38,42,75,49,104,72,139,71,280,68,341,81,396,48,445,50,480,74,480,199,0,213)
 poly(leaf,0,50,47,39,87,53,111,71,94,110,0,125)
 poly(M,355,84,390,57,433,42,480,61,480,127)
 for(let i=0;i<66;i++){
  const x=i<33?ri(0,99):ri(379,488)
  const y=R(54+abs(x-(x<110?45:427))*.28)+ri(-4,17)
  pine(x,y,ri(4,14))
 }
 for(let j=0;j<6;j++)row(-8,81+j*16,41,6+j,11+j*2,5+j,13+j)
}
function lightsAt(x,y,w,h,j){
 for(let u=0;u<w;u+=2)for(let v=0;v<h;v+=2)p(x+u,y+v,mod(u+v+j,6)?U:night>.46?G:stone)
}
const river=[
 [176,60,4],[166,80,7],[185,91,11],[209,98,9],[191,109,14],[213,117,13],[221,127,11],
 [210,141,18],[211,151,21],[247,161,30],[240,171,41],[231,181,58],[217,196,68],[207,209,81]
]
function tidalRiver(){
 for(let j=1;j<river.length;j++){
  let [a,b,w]=river[j-1],[x,y,r]=river[j]
  for(let z=b;z<y;z++){
   let f=(z-b)/(y-b),left=R(lerp(a-w,x-r,f)),width=R(lerp(2*w,2*r,f))
   let v=mix(DW,WA,ramp(z,60,150)*.58)
   box(left-4,z,width+8,1,T);box(left-3,z,width+6,1,buff)
   box(left-2,z,width+4,1,DB);box(left+2,z,width-4,1,v)
   if(rng()>.23)box(left+ri(2,max(2,width-6)),z,ri(1,5),1,rng()>.55?WB:DW)
  }
 }
 for(let [x,y,w] of [[167,77,14],[184,91,32],[193,109,40],[210,142,48]]){
  for(let j=4;j<w-2;j+=7)box(x-w/2+j,y,2,6,T)
  box(x-w/2,y-1,w,5,S);box(x-w/2,y-1,w,3,E);box(x-w/2,y,w,1,stone)
  box(x-w/2,y-2,w,1,M)
  for(let j=3;j<w-2;j+=6)p(x-w/2+j,y-2,G)
 }
}
const shore=[[0,147],[36,162],[70,161],[101,173],[150,167],[185,154],[203,158],[204,166],[191,173],[170,180],[152,185],[188,194],[145,201],[81,189],[50,191],[0,208]]
function waterLine(){
 const y0=148,h=269-y0
 const seaEdge=mix(WA,DB,.3)
 for(let j=0;j<=h;j++)box(0,y0+j,W,1,mix(seaEdge,DW,j/h))
 for(let j=0;j<1750;j++){
  let x=ri(-4,478),v=ri(148,269),light=abs(x-177)<ri(9,77)
  const shade=pick(light&&evening>.2?[A,E,WB,WB,G]:[DB,DW,WA,WA,WB])
  box(x,v,ri(1,8),1,shade)
 }
 for(let x of [31,96,194,261,392,444]){
  for(let j=0;j<35;j++)box(x+ri(-7,7),ri(172,235),ri(1,6),1,win(.37))
 }
}
function quay(points,c,sea=4){
 const flat=points.flat()
 for(let i=sea+1;i>0;i--)poly(i===sea+1?DB:i===1?stone:S,...flat.map((v,j)=>j%2?v+i:v))
 poly(c,...flat);path(buff,...flat);path(E,...flat.map((v,j)=>j%2?v-1:v))
}
function docks(){
 waterLine()
 quay(shore,stone)
 quay([[249,147],[289,145],[336,142],[413,143],[479,145],[479,167],[439,172],[402,172],[385,163],[339,164],[296,171],[267,162],[245,159]],stone)
 quay([[277,160],[307,158],[323,167],[354,166],[369,188],[355,201],[324,211],[275,201],[258,188]],M)
 quay([[265,185],[316,170],[355,176],[368,188],[355,200],[328,208],[284,201]],buff)
 for(let j=0;j<6;j++){
  const x=274+13*j,y=189-R(sin(j*.68)*6)
  for(let k=0;k<3;k++)poly((j+k)%2?WB:L,x+2*k,y+k*5,x+10+2*k,y+k*5-3,x+12+2*k,y+k*5,x+2*k+2,y+k*5+3)
 }
 for(let [x,y,w,h] of [[-4,184,17,25],[52,187,12,15],[78,187,8,21],[116,183,13,26],[159,185,19,18],[273,196,7,12],[372,155,13,20],[395,164,13,19],[452,163,19,20]])pier(x,y,w,h)
 for(let j=0;j<6;j++){
  let x=366+j*20,y=ri(155,161)
  box(x,y,14,6,T);box(x,y,14,4,j%2?K:Rd);box(x,y,14,1,E)
  for(let b=0;b<5;b++)box(x+b*3,y+1,1,3,S)
 }
}
function streetPlan(){
 avenue([[0,92],[70,91],[105,106],[164,101],[210,117],[283,96],[338,81],[430,114],[488,113]],4)
 avenue([[18,157],[49,137],[83,126],[145,134],[160,152],[188,158]],4)
 avenue([[89,90],[80,103],[96,121],[105,148],[116,173]],3)
 avenue([[207,138],[242,127],[278,141],[332,134],[385,151],[470,145]],4)
 avenue([[274,88],[283,103],[328,121],[363,118],[413,142]],3)
 avenue([[159,48],[145,70],[128,101],[139,125]],3,1)
 for(let j=0;j<3;j++){
  let y=96+21*j
  row(0,y,11,8,16,5,11);row(256,y,17,8,15,6,13)
 }
 tidalRiver()
}

