// 叙事物件是最终占位格数的精灵。占位以底边中心为锚，不引用其他分辨率。
function artifact({sprite:k,x,y},t){
 const dark=0x231c31,blue=0x4884b2,white=0xffe4b0,red=0xe94a32,gold=0xfeb749
 const B=(a,b,w,h,c)=>box(x+a,y+b,w,h,c)
 if(k==='片'){
  B(-11,-12,23,13,dark);B(-11,-11,22,1,0xa75944)
  for(let i=0;i<3;i++){let u=-10+i*7;B(u,-10,6,7,i===1?0x975354:0x69435a);B(u+3,-8,2,4,white);B(u,-2,3,1,gold)}
  for(let k=0;k<6;k++)B(k*4-11,-12,2,1,white)
 }else if(k==='衣'){
  poly(dark,x-6,y-17,x+6,y-17,x+12,y-12,x+8,y-7,x+7,y-8,x+7,y,x-7,y,x-7,y-8,x-10,y-8,x-12,y-13)
  B(-6,-16,12,15,blue);B(-10,-14,20,5,blue);B(-5,-4,11,2,hiBlue)
  B(-4,-16,8,3,white);B(-1,-14,2,12,dark);B(-10,-13,3,2,red)
 }else if(k==='盘'){
  oval(x,y-8,9,9,ink);oval(x,y-8,8,8,0x764562);oval(x,y-8,7,7,dark);oval(x,y-8,4,4,0x964453)
  oval(x,y-8,3,3,gold);p(x,y-8,dark);B(-5,-15,4,1,white)
 }else if(k==='书'||k==='票'||k==='图'||k==='报'||k==='信'){
  B(-10,-14,21,15,dark);B(-9,-13,19,13,mix(white,0xf87f42,.27));B(-8,-12,17,11,white)
  if(k==='信'){
   path(wood,x-9,y-13,x,y-6,x+9,y-13);B(-2,-7,4,4,red);B(4,-12,4,3,blue)
  }else if(k==='票'){B(-7,-11,14,7,0x67b1ce);B(-6,-9,5,2,dark);B(3,-6,3,2,red);B(4,-12,1,11,dark)}
  else if(k==='图'){path(blue,x-8,y-8,x-2,y-11,x+2,y-7,x+8,y-9);B(0,-6,3,3,red);B(-6,-5,5,1,wood)}
  else{
   if(k==='书')B(-1,-13,2,12,0xc3864d)
   for(let l=0;l<2;l++)for(let j=0;j<3;j++)B(-7+l*9,-11+j*3,5,1,l+j===1?red:0x895354)
   B(4,-5,3,6,red)
  }
 }else if(k==='线'||k==='针'||k==='丝'){
  B(-7,-3,15,3,dark);B(-5,-12,11,10,red);B(-7,-14,15,2,white);B(-6,-2,13,2,honey)
  for(let j=-11;j<-3;j+=3)B(-5,j,8,1,0xff9264)
  line(x-3,y-4,x+5,y-18,0xe9e4dd);p(x+6,y-19,putty)
 }else if(k==='钥'){
  oval(x-6,y-6,5,5,dark);oval(x-6,y-7,4,4,gold);oval(x-6,y-7,2,2,dark)
  B(-4,-8,15,4,dark);B(-3,-8,14,2,gold);B(6,-7,2,5,gold);B(9,-7,2,4,gold);B(-6,-11,3,1,white)
 }else if(k==='钟'){
  dialArt(x,y-9,10,PI*.19,white);B(-1,-16,2,8,0xac3035);B(-5,-1,2,2,dark);B(4,-1,2,2,dark)
 }else if(k==='瓶'||k==='药'||k==='香'){
  phial(x,y,k==='瓶'?blue:k==='香'?0x9e4a66:0xbc5a39,17);B(-3,-10,7,6,white);B(-2,-8,5,1,red);B(0,-9,1,4,red)
 }else if(k==='灯')flashLight(x,y,true)
 else if(k==='花'){
  for(let j=0;j<4;j++){
   let a=x+j*5-7,b=y-12+R(4*cos(j*3))
   line(x,y,a,b,0x445c44);oval(a,b,4,3,j%2?red:0xeda7ac);p(a,b,cream)
  }
  B(-4,-5,8,5,0xffdda1);B(-4,-4,8,2,red)
 }else if(k==='钳'||k==='铁'||k==='刀'){
  for(let j of [-1,1]){
   heavy(x-j*7,y-3,x+j*6,y-13,2,dark)
   heavy(x-j*7,y-3,x,y-8,1,red)
   heavy(x,y-8,x+j*6,y-13,1,0xc4ccd1)
  }
  p(x,y-8,gold)
 }else if(k==='章'||k==='牌'){
  panel(x-8,y-16,17,17,ink,0xffd26b,0xa53731,0x54253a)
  oval(x,y-8,5,5,0xffcd69);oval(x,y-8,3,3,red)
  B(-2,-9,5,2,white);B(-5,-17,11,3,gold)
 }else if(k==='面'||k==='碗'){
  oval(x,y-5,9,6,ink);oval(x,y-6,8,5,0xd6ae99)
  oval(x,y-9,9,3,putty);oval(x,y-9,7,2,0xbd5a32);B(-4,-8,3,1,0x5f8254)
  line(x+5,y-8,x+11,y-17,putty)
 }else{
  panel(x-9,y-16,18,17,ink,amber,0x95443a,plum);B(-5,-12,10,6,putty);B(-2,-10,5,1,wood)
  B(-10,-4,20,2,gold);B(-5,-17,10,2,0xd9552e)
 }
}
const hiBlue=0x72b3cd
function phial(x,y,c,h=13){
 let w=h>13?5:3
 box(x-w,y-h+4,2*w+1,h-3,ink);box(x-w+1,y-h+5,w*2-1,h-6,c)
 box(x-2,y-h+1,5,6,c);box(x-3,y-h,7,2,plum);box(x-2,y-h,4,1,putty)
 box(x-w+2,y-h+6,1,max(2,h-9),mix(c,0xffeebb,.55))
}
function jars(x,y,n,spacing=11){
 for(let i=0;i<n;i++){
  let a=x+i*spacing,h=ri(8,18),c=pick([0xb6543b,0x586996,0xe3ad71,0x757461,0xba6245,0xb33331])
  phial(a,y,c,h)
  if(h>10){box(a-2,y-6,5,4,putty);box(a-1,y-4,3,1,c)}
 }
}
function tableAt(x,y,w,h=36,top=0xbd7353,leg=0x693445){
 for(let a of [x+3,x+w-10]){
  panel(a,y+4,7,h-4,ink,mix(leg,putty,.37),leg,plum)
  box(a-1,y+h-3,9,3,ink)
 }
 box(x+4,y+10,w-9,4,ink);box(x+6,y+10,w-12,2,leg)
 beam(x-1,y,w+2,8,ink,mix(top,ink,.43),top,mix(top,putty,.53))
 box(x,y+2,w,1,top)
}
function wallArt(x,y,w,h,c=0x82465c,k=0){
 if(airRoom>=4&&airRoom<=7)return silverPosters(airRoom,x,y,w,h)
 panel(x,y,w,h,ink,amber,0x934936,0x483146)
 box(x+3,y+3,w-6,h-6,c)
 if(k%3===0){
  oval(x+w*.61,y+h*.33,4,4,0xffca7b)
  poly(0x564564,x+3,y+h*.72,x+w*.36,y+h*.36,x+w*.65,y+h*.63,x+w-4,y+h*.46,x+w-4,y+h-4,x+3,y+h-4)
  box(x+4,y+h-9,w-8,5,0xa26463);box(x+w*.43,y+h-8,6,1,amber)
 }else if(k%3===1){
  let a=R(x+w*.45),b=R(y+h*.43)
  oval(a,b,6,8,ink);oval(a+2,b+1,4,5,0xe8a774)
  poly(0x542938,x+4,y+h-4,a-4,b+7,a+4,b+6,x+w-5,y+h-4)
  box(x+5,y+h-6,w-10,2,putty)
 }else{
  box(x+5,y+5,w-10,5,0xbe4338)
  for(let i=0;i<5;i++)box(x+6,y+12+i*3,ri(3,w-12),1,0x6c4445)
 }
}
function lampRail(x,y,w,c){
 box(x-1,y-1,w+2,5,ink);box(x,y,w,3,c)
 box(x+1,y+2,w-2,1,mix(c,0xffffc3,.82))
}
function shortCord(x,y,u,v,f,c){
 let h=R(max(1,abs(x-u),abs(v-y)+abs(f)*2)),a=x,b=y
 for(let i=1;i<=h;i++){
  let r=i/h,d=R(lerp(x,u,r)),e=R(lerp(y,v,r)+sin(r*PI)*f)
  if(abs(a-d)>1||abs(b-e)>1)line(a,b,d,e,c)
  else p(d,e,c)
  a=d;b=e
 }
}
function rack(x,y,w,h,n,c=wood,kind=0){
 panel(x,y,w,h,ink,mix(c,amber,.58),c,plum)
 for(let i=0;i<n;i++){
  let b=y+4+floor(i*(h-4)/n),a=y+floor((i+1)*(h-4)/n)
  box(x+4,b,w-8,a-b,mix(c,ink,.66))
  if(kind===1)booksAt(x+7,a-1,floor((w-12)/5))
  else if(kind===2)jars(x+8,a-1,floor((w-11)/10),10)
  else if(kind===3)for(let j=x+5;j<x+w-15;j+=14){panel(j,b+1,14,a-b-1,ink,mix(c,amber,.58),c,wood);box(j+5,b+4,4,2,amber)}
  else for(let j=x+6;j<x+w-15;j+=13)box(j,a-7,11,7,pick([amber,plum,copper,0x833a3d]))
  beam(x+1,a,w-2,4,ink,c,mix(c,ink,.5),mix(putty,c,.4))
 }
}
function steamAt(x,y,t,amount=3,col=0xffda97){
 for(let i=0;i<amount;i++)for(let j=0;j<18;j++){
  let a=x+i*5+R(sin(j*.32+i+t*2)*3),b=y-j
  if(a>=0&&a<250&&b>0&&b<173)glaze(a,b,col,.28*(1-j/18))
 }
}
function triangleLight(x,y,b,w,c,l){
 for(let u=y;u<b;u++){
  let d=(u-y)/(b-y),h=R(w*d),a=l*(1-d*.74)
  for(let i=max(0,x-h);i<=min(249,x+h);i++)glaze(i,u,c,a)
 }
}
function gearWheel(x,y,r,t,c=0xa88765,n=7){
 oval(x,y,r+1,r+1,ink);oval(x,y,r,r,c);oval(x,y,r-2,r-2,mix(c,ink,.41))
 for(let j=0;j<n;j++){
  const a=t+j*TAU/n
  oval(x+sin(a)*r*.61,y+cos(a)*r*.61,R(r*.16),R(r*.16),ink)
 }
 oval(x,y,3,3,ink);p(x,y,putty)
}

