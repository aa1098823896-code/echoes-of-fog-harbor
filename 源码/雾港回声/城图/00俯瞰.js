// 从外堤上空朝北看。区位、河道和房屋固定。每次换日期只更换天气和窗灯。
// 前一对是地标底座，后一对是纸签落点。下缘留给图例和能翻动的页边。
// 从总图抽取原尺寸的一角印在街坊簿，不把全城压入小窗。
const read=(x,y)=>board[R(x)+R(y)*W]
function glaze(x,y,c,a){p(x,y,mix(read(x,y),c,a))}
const pins=[
 [45,186,48,202], [55,122,48,130], [151,178,148,187], [326,86,326,92],
 [137,80,139,86],[275,134,275,144],[418,160,424,173],[177,130,163,138],
 [419,70,423,81],[48,66,51,71],[239,78,233,86],[324,198,324,212]
]
const bayPalette=[
 // 背景、背光面、走廊暗部、日照、海面。桥梁和航标另配色。
 [0x20203b,0x191629,0x12142e], [0x50374b,0x442c4c,0x1d1e3c],
 [0x8b5360,0x65354b,0x323058], [0xb4756c,0xa85255,0x563751],
 [0xe0a16e,0xe4684d,0x5b3c59],[0xffcd8b,0xff9a60,0x7d4861],
 [0xffefd7,0xffdd91,0x997373],[0x536695,0x605180,0x282847],
 [0x7b99b3,0x8d7297,0x46446c],[0xb0cde0,0xd9959f,0x61638c],
 [0xe64631,0xd02d29,0x8a2433],[0xf89738,0xfb5a2e,0xd9402f],
 [0xffe790,0xffdc78,0xffb85a],[0xfff6ab,0xffffa6,0xffffb3],
 [0x385379,0x563c67,0x202343],[0x507fb4,0x52395e,0x222752],
 [0x78b2d1,0x9c5c75,0x313e73],[0xaddceb,0xde7771,0x5e5994],
 [0x7d6599,0xb35471,0x533764],[0xb58d96,0xef8662,0x4d425e],
 [0xe8c29b,0xffb472,0x66455d],[0x996341,0x8c3743,0x472742],
 [0xbd692f,0xe45734,0x633042],[0xdb9548,0xff852f,0x854034]
]
let T,S,M,O,A,E,L,K,U,Q,Rd,F,G,I,DB,DW,WA,WB,indigo,stone,buff,leaf,fruit,amber
let weather,night,evening,rain,fog,day,minute
const color=(sun,dusk,midnight)=>mix(mix(sun,midnight,night),dusk,evening)
// 亮窗与暗窗用掉相同的两个随机数，才能保证楼房、街树在白天夜晚都对得上。
const win=(a=.5)=>{const chance=rng(),tone=rng();return chance<a?mix(G,I,tone):K}
function canvasLight(d,m){
 day=d;minute=m;weather=camera.daylight(m/60,d)
 const {dawn,sunset,clouds}=weather
 night=sat(1-weather.day);evening=sat(1.37*sunset+.85*dawn)
 rain=weather.rain;fog=weather.fog
 ;[T,S,M,O,A,E,L,K,U,Q,Rd,F,G,I,DB,DW,WA,WB,indigo,stone,buff,leaf,fruit,amber]=bayPalette.map((p,j)=>{
  let c=color(...p)
  return j===12||j===13?c:mix(c,0x555d83,.29*rain+.13*clouds)
 })
}
function crown(x,y,h){
 const w=max(2,R(.65*h)),u=y-h+1
 line(x,y,x,y-h,S)
 oval(x,u+2,w,h-2,S)
 oval(x,u,w-1,h-2,leaf)
 for(let i=0;i<h;i++){
  let a=ri(-w+1,w-1),b=ri(-h+2,2)
  oval(x+a,u+b,ri(1,2),ri(1,3),b>=-1?leaf:a>0?fruit:amber)
 }
 box(x-w,u-h+2,3,1,amber)
}
function pine(x,y,h){
 box(x,y-4,1,5,S)
 for(let j=0;j<h;j+=2){
  let w=R((j+2)*.32)
  poly(j%3?S:M,x,y-h,x-w,y-h+j+1,x+w,y-h+j+1)
  line(x,y-h,x-w,y-h+j,leaf)
 }
}
function pathDots(c,points,wide=3){
 for(let j=1;j<points.length;j++){
  let [x,y]=points[j-1],[u,v]=points[j],n=max(abs(x-u),abs(y-v))
  for(let i=0;i<=n;i++)oval(lerp(x,u,i/n),lerp(y,v,i/n),wide,wide*.6,c)
 }
}
function avenue(points,w=3,kind=0){
 pathDots(S,points,w+1);pathDots(kind?stone:buff,points,w)
 pathDots(kind?K:stone,points,max(1,w-2))
 for(let j=1;j<points.length;j++){
  let [x,y]=points[j-1],[u,v]=points[j]
  for(let i=0;i<1;i+=10/(hypot(u-x,v-y)||1)){
   const k=1/(hypot(u-x,v-y)||1)
   line(lerp(x,u,i),lerp(y,v,i),lerp(x,u,i+3*k),lerp(y,v,i+3*k),kind?Q:L)
  }
 }
}
function pitched(x,y,w,h,c=Rd){
 const edge=w>19?4:w>11?3:2
 poly(S,x-2,y+1,x+edge,y-h-1,x+w-edge,y-h-1,x+w+2,y+1)
 poly(c,x-1,y,x+edge,y-h,x+w-edge,y-h,x+w+1,y)
 poly(mix(c,S,.52),x+w-3*edge,y,x+w-2*edge,y-h,x+w-edge,y-h,x+w+1,y)
 box(x+edge,y-h,w-edge*2,1,E)
 box(x,y,w-3,1,mix(c,S,.26))
 if(w>=14)for(let j=4;j<w-2*edge;j+=4)line(x+edge+j,y-h+1,x+j,y-1,mix(c,E,.21))
}
function windows(x,y,a,b,w=2,h=2,dx=4,dy=4,f=.44){
 for(let i=0;i<a;i++)for(let j=0;j<b;j++){
  let u=x+i*dx,v=y-j*dy
  const glow=win(f)
  box(u,v,w+1,h+1,S);box(u,v,w,h,glow)
  if(h>2)box(u,v+1,w,1,mix(glow,S,.38))
 }
}
function house(x,y,w,h,k){
 const wide=max(2,R(w*.25)),u=x+w-wide,v=y-h,c=[stone,buff,A,U,O,buff,L][mod(k,7)]
 line(x,y+1,x+w+2,y+1,S)
 box(x,y-h,w+1,h+1,S)
 box(x+1,y-h+1,w-wide,h-1,c)
 box(u+1,v+1,wide-1,h-1,mix(c,S,.57))
 if(w>8){
  windows(x+2,y-4,max(1,floor((w-wide-2)/4)),max(1,floor((h-1)/5)),2,2,4,5,.18+night*.61)
  if(w>=13)windows(u+1,y-3,1,max(1,floor((h-1)/5)),1,1,3,5,.19)
 }else{
  p(x+2,y-2,S);p(x+4,y-2,win(.25))
 }
 if(mod(k,3)){
  pitched(x,v,w,min(5,R(w*.3)),[M,O,K,Rd,leaf,S][mod(k,6)])
 }else{
  box(x,v-1,w+1,2,S);box(x+1,v-3,w-1,3,stone)
  box(x,v-2,w,1,buff);box(x,v-1,w,1,L)
  if(w>14){box(x+3,v-5,4,3,S);box(x+3,v-6,3,2,A);line(u,v-2,u,v-9,S);box(u-2,v-9,5,1,S)}
 }
}
function row(x,y,n,minW,maxW,minH,maxH){
 for(let j=0;j<n;j++){
  let w=ri(minW,maxW),h=ri(minH,maxH),v=y+ri(-3,3)
  if(rng()>.75)crown(x,v,ri(4,8))
  house(x,v,w,h,ri(0,25))
  x+=w+ri(0,4)
 }
}
function pier(x,y,w,h){
 box(x,y,w,h,S);box(x,y,w-1,h-2,O)
 for(let j=0;j<h-2;j+=3)box(x,y+j,w-1,1,stone)
 for(let i=0;i<2;i++)for(let j=1;j<h;j+=6){
  let z=x+(i?w-1:0)
  box(z-1,y+j-2,2,4,T);p(z-1,y+j-2,L)
 }
}
function lamp(x,y,h=8){
 box(x,y-h,1,h,T);box(x-1,y-h-1,3,3,S);box(x-1,y-h,2,2,G);p(x-1,y-h,I)
}
function towerFlag(x,y,d=1){
 box(x,y,1,9,S);poly(Rd,x+d,y,x+8*d,y+2,x+d,y+4);p(x+d,y,L)
}
function barge(x,y,w,d=1,large=false){
 const z=d>0?x:x-w,h=large?8:4
 poly(T,z-2,y-h,z+w+3,y-h,z+w-2,y,z,y)
 box(z,y-h+1,w,h-3,Rd);box(z-1,y-h,w+2,1,E)
 let u=z+(d<0?R(w*.54):2)
 box(u,y-h-5,R(w*.43),5,L);box(u,y-h-5,R(w*.43)+1,1,S)
 windows(u+2,y-h-3,max(1,floor(w*.09)),1,2,1,3,2,.89)
 if(large){
  let n=z+R(w*.43)
  box(n,y-h-11,4,6,S);box(n,y-h-10,4,2,F)
  line(n,y-h-14,n,y-h-4,T);line(n,y-h-12,z+w-1,y-h-1,M)
  box(z+w-6,y-h-4,7,4,S)
  box(z+w-6,y-h-4,4,3,amber)
  box(z+w-13,y-h-3,6,3,K)
 }
 box(z,y+1,w-2,1,DB)
}

