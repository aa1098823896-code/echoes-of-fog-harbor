// 两种声音叠着往相反的方向走。远处的船亮着，眼前这班车全黑。
function coastFerry(x,y,t){
 const copper=0xd16c4c,peach=0xff934c
 poly(0x2c244a,x,y-4,x+13,y-5,x+105,y-4,x+134,y-10,x+123,y+3,x+17,y+4)
 line(x+19,y+3,x+121,y+2,rose)
 box(x+15,y-16,95,11,0xb0666f)
 box(x+29,y-25,68,9,air);box(x+62,y-33,30,8,plum)
 box(x+34,y-38,15,13,V);box(x+34,y-34,15,4,rose)
 box(x+24,y-26,78,2,deep);box(x+11,y-18,104,3,deep)
 for(let i=0;i<13;i++)box(x+19+i*7,y-13,4,5,i===1||i===6?S:sun)
 for(let i=0;i<7;i++)box(x+33+i*9,y-23,6,4,i%4?sand:plum)
 for(let i=0;i<4;i++)box(x+65+i*7,y-31,4,4,L)
 box(x+93,y-49,1,34,D);box(x+27,y-41,1,24,D)
 strung(x+27,y-41,x+93,y-49,8,deep);line(x+94,y-44,x+127,y-8,deep)
 for(let j=0;j<8;j++){
  let u=x+28+j*9
  box(u,y-40-j+R(8*j/7*(1-j/7)*4),2,2,j%2?sand:peach)
 }
 halo(x+77,y-16,80,25,0xff8b42,.36+.09*sin(t*2))
 for(let j=0;j<19;j++){
  let f=mod((j+t*1.5),19)
  oval(x+42-f*2,y-41-f*.78,2+f*.51,2+f*.36,mix(0x574463,0x3f3757,f*.04))
 }
 for(let j=0;j<29;j++){
  const f=mod(j*3.6+t*6,81)
  box(x-11+2*f+sin(j)*8,y+5+j%12,3+j%9,1,j%3?0xc56463:ice)
 }
 for(let u=0;u<7;u++)for(let j=0;j<12;j++)box(x+18+u*13+R(sin(j*3+u+t*2)*(1+(j*.4))),y+6+j*2,2+j%6,1,j%3?copper:sand)
 dotLight(x+94,y-49,.74+.25*sin(t*4))
}
function darkCar(x,t){
 const y=49,red=0x7d3353,body=0x3a233e,blue=0x47557c
 for(let i=0;i<4;i++){
  let a=x+25+[0,31,196,227][i]
  spoolRoll(a,132,13,indigo,x/13)
 }
 box(x+6,122,234,10,K);box(x+27,128,196,6,D)
 poly(I,x-4,54,x+6,38,x+234,38,x+255,50,x+253,122,x+235,128,x+5,128,x-4,114)
 box(x,51,251,68,0x4c395a)
 stripe(x,95,251,29,red,0x502140,body)
 box(x,96,251,2,air)
 box(x+1,114,250,2,B)
 box(x+6,40,233,8,indigo)
 box(x+7,39,226,2,sky);box(x+20,33,206,5,deep)
 for(let i=0;i<4;i++)box(x+46+i*41,29,26,5,V)
 line(x+90,35,x+152,7,V);line(x+90,33,x+152,6,K)
 line(x+152,7,x+184,36,K);box(x+138,6,32,2,ice)
 box(x-6,48,263,4,D);box(x-6,48,263,1,rose)
 box(x+4,49,27,8,deep);micro(x+7,51,'07',sky)
 for(let i=0;i<8;i++){
  const a=x+6+i*31,b=i<1||i>6
  if(i===1)continue
  box(a-1,56,27,37,K)
  stripe(a,57,25,33,blue,0x6d6380,0xc96e73)
  poly(0x6c6281,a,57,a+11,57,a,75);line(a+13,57,a+1,77,sky)
  if(i!==7){
   let k=R(sin(i*2+t*1.6))+[0,0,-2,1,5,-1,2][i],cx=a+[14,0,15,9,12,11,16][i]+R(sin(t*.74+i*.7)),side=i===3||i===5?1:-1
   oval(cx,75+k,i===4?5:6,7,I);oval(cx+3*side,78+k,4,5,I)
   poly(I,a+1,89,a+4,84+k,cx,80+k,a+20,82+k,a+24,89)
   line(cx-2,69+k,cx-5,72+k,plum)
   box(cx+side*6,76+k,2,2,I)
   if(i===0){box(a+4,69,17,3,K);box(a+9,66,10,4,K)}
   if(i===2){oval(cx+5,71+k,4,4,I);box(cx-4,74+k,1,1,sky);box(cx+4,77+k,4,7,I)}
   if(i===3){box(cx-6,70+k,17,3,K);box(cx-5,66+k,10,4,I);oval(a+20,84,4,5,B);oval(a+21,79,2,2,Rd)}
   if(i===4){oval(cx-6,73+k,3,3,I);oval(cx+5,72+k,4,4,I);line(cx-3,78+k,cx+1,78+k,bark)}
   if(i===5){box(a+1,70+k,22,2,K);box(cx-5,66+k,11,4,I);box(cx+4,73+k,2,2,sand)}
   if(i===6){oval(cx+5,78+k,4,9,K);line(cx-7,71+k,cx,69+k,K);box(cx-3,82+k,7,1,rose)}
  }
  box(a,61,25,2,V);box(a,87,25,2,deep);box(a-1,92,27,2,V)
 }
 for(let j=0;j<32;j++)box(x+9+j*7,119,2,1,0x744059)
 box(x-4,92,5,4,0xf28351);box(x-3,94,2,19,rose);box(x-8,116,13,7,K)
 oval(x+14,106,7,7,K);oval(x+14,106,5,5,indigo);box(x+11,103,4,2,sky)
 box(x+32,54,34,71,I);box(x+36,59,26,61,deep)
 let f=ramp(t,6.52,7.12)-ramp(t,18.4,18.97)
 for(let j=0;j<3;j++)box(x+31,121+j*5,36,5,j%2?D:indigo)
 const width=R(14-11*f)
 for(let j=0;j<2;j++){
  let a=x+(j?64-width:34)
  box(a,57,width,65,V);box(a+1,59,width-2,59,Rd)
  box(a+1,63,width-2,30,blue);box(a+2,65,width-4,22,0x6e6b8f)
  box(a+(j?0:width-1),58,1,62,K)
 }
 box(x+32,55,2,67,rose)
 if(f>.4){
  let a=x+43+R(5*cos(t*.7))
  box(a,115,12,5,sky);box(a+2,114,8,2,ice);box(a+7,115,4,4,dusk)
 }
 for(let j=0;j<11;j++)box(x+157+j*2,102,1,8,deep)
 fishMark(x+106,108,0xb26961)
 box(x+245,101,4,7,Rd)
}
paintings[3]=t=>{
 skyfade(t,97,97,0,4)
 oval(196,38,16,16,0xfbc399)
 oval(191,35,15,15,0x363254)
 halo(193,39,68,43,0xf4ae80,.13)
 isles(88,0x543557,4)
 isles(98,0x312a4b,5)
 for(let j=0;j<80;j++)box(ri(0,479),ri(84,95),ri(1,3),1,pick([sand,hot,air]))
 water(t,99,50,100,0x995571,0x49416b,0x333050)
 coastFerry(-1+t*3,98+R(1.3*sin(1.53*t)),t)
 for(let j=0;j<20;j++){
  let x=j*24
  box(x,113,4,29,deep);box(x+1,112,2,1,rose)
  strung(x+2,114,x+27,114,5,deep)
 }
 pine(0,138,480,36,0x544660,deep,K,130)
 for(let j=0;j<3;j++)strung(0,4+j*4,479,1+j*2,4+j*4,K)
 for(let u of [13,236,461]){
  box(u,0,6,143,D);box(u+1,0,1,137,plum);box(u-26,12,61,4,D)
  line(u,43,u+33,15,D);line(u,38,u-24,15,D)
 }
 for(let j=0;j<30;j++){
  let x=j*18-15
  poly(I,x+6,142,x+11,142,x+1,170,x-9,170)
  line(x+6,143,x-9,170,V)
 }
 for(let y of [143,161]){
  box(0,y,480,5,I);box(0,y,480,1,sky)
  for(let j=0;j<16;j++)box(ri(0,472),y+1,ri(6,26),1,rose)
 }
 darkCar(212+R(120*(1-ramp(t,-2.6,3.74))-326*ramp(t,19.32,26)),t)
 // 近处一截货轨，朝着登船口
 for(let i of [0,32]){
  for(let j=0;j<10;j++)line(39+i+j,174,146+i+j,136,j===8?0xc26b57:j===1?dusk:deep)
 }
 box(19,0,9,157,I);box(20,0,1,157,V)
 box(7,51,35,49,D);box(9,53,31,45,K)
 for(let j=0;j<2;j++){
  let y=65+j*22
  oval(24,y,10,10,B);oval(24,y,7,7,j?V:0xd44234)
  if(j===0){oval(24,y,4,4,hot);halo(24,y,35,32,0xff4234,.61)}
 }
 sceneBox(23,112,19,12,0xcb976b,bark)
 type(11,106,stampInk('货线'),sun)
 breeze(t,68,0,45,480,119,ice)
}
