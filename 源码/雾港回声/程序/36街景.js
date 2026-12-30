// 十二处街景使用各自的天色、剪影、光源。检修员的姿势、步子按工具和目光联动。
const roadPal=[
 [0x60568a,0xffba79,0xffe0a0,0x76475f,0x472f4c],
 [0x171631,0x974767,0xfba56a,0x362240,0x201931],
 [0x7e81af,0xffc78a,0xffe5bf,0x78576c,0x412944],
 [0x453f77,0xefa077,0xfedda3,0x61456a,0x33253e],
 [0x6088ae,0xffd4ac,0xfff4ce,0x61688a,0x322f47],
 [0x161931,0xc84f57,0xffc260,0x54243d,0x261932],
 [0x321e47,0xff8045,0xffd369,0x803b4d,0x341932],
 [0x514e87,0xf7a584,0xffdb97,0x754769,0x2d2843],
 [0x11152d,0x645387,0xffc493,0x323156,0x1a172f],
 [0x716596,0xffcf8d,0xffeaad,0x815371,0x3b2e43],
 [0x635283,0xff9577,0xffeeae,0x633953,0x31172e],
 [0x201833,0xea7163,0xffd990,0x663557,0x241730]
]
function skyRoad(id,t,x,y,horizon=103,r=20){
 const [sky,flare,pearl,distant,depth]=roadPal[id]
 seed=421+id*996
 for(let i=0;i<=horizon;i++)box(0,i,480,1,mix(sky,flare,.027+.96*(i/horizon)**1.3))
 box(0,horizon,480,194-horizon,depth)
 if([1,5,8,11].includes(id)){
  for(let j=0;j<120;j++){let a=ri(0,479),b=ri(1,horizon-24);glaze(a,b,0xfffcd2,.38+.3*sin(j*.84+t*.9))}
 }
 lampBloom(x,y,120,94,pearl,.39)
 oval(x,y,r,r,pearl)
 lampBloom(x,y,r+18,r+20,pearl,.34)
 for(let i=0;i<52;i++){
  let a=ri(-72,496)+R(4*sin(i+t*.09)),b=ri(4,horizon-7),w=ri(11,68),c=mix(read(214,b),ri(0,4)===1?sky:flare,.27)
  box(a,b,w,1,c);box(a+3,b-1,w-7,1,mix(c,flare,.19))
  if(i%7===1){box(a+9,b-4,w-19,3,c);box(a+15,b-6,w-32,2,c)}
 }
 for(let v=0;v<480;v++){
  let y=horizon-16+R(4*sin(v/7)+6*cos(v*.028)+sin(v*.34)*1.6)
  box(v,y,1,horizon-y,mix(distant,flare,.46))
 }
 for(let j=0;j<47;j++){
  let a=ri(-8,479),b=ri(horizon-29,horizon-2),w=ri(10,25),c=mix(distant,flare,ri(1,4)*.06)
  box(a,b,w,horizon-b,c);box(a+2,b-2,w-8,3,c)
  if(j%4===0){box(a+4,b-11,1,12,c);box(a+2,b-8,5,1,c)}
  for(let i=0;i<9;i++)if(ri(1,4)>1)box(a+ri(2,w-2),ri(b+1,horizon-1),ri(1,3),ri(1,3),mix(c,pearl,rng()*.93))
 }
 for(let i=0;i<6;i++){
  let a=mod(x+91+22*i+t*(4+.6*i),549)-30,v=R(32+12*sin(i)+5*cos(t*.43+i)),b=2*sin(t*3+i)
  path(depth,a-6,v-b,a-3,v-b,a,v+1,a+4,v-b-1,a+6,v-b)
 }
}
function quay(t,i,x,horizon=103,y=154){
 const [sky,flare,pearl,distant,depth]=roadPal[i]
 for(let j=horizon;j<y;j++)box(0,j,480,1,mix(distant,depth,(j-horizon)/(y-horizon)))
 for(let j=0;j<580;j++){
  let a=ri(-15,476),v=ri(horizon+1,y),d=v-horizon,w=ri(1,14)
  box(a+R(3*sin(t*.9+j)),v,w,1,mix(depth,abs(a-x)<d*.38+ri(6,32)?pearl:pick([sky,flare,distant]),rng()*.62+.32))
 }
 for(let i=0;i<4;i++){
  let a=mod(t*(3+i)+i*132,603)-48,v=horizon+4+5*i
  poly(depth,a-19,v,a+9,v,a+3,v+4,a-12,v+4);box(a-12,v-4,11,5,depth);box(a-5,v-12,1,10,depth)
  box(a-9,v-3,3,2,pearl);box(a-6,v-12,2,2,0xff6d39)
 }
}
function paving(id,y,lit=252){
 let [sky,flare,pearl,distant,depth]=roadPal[id]
 seed=802+id
 for(let k=y;k<194;k++)box(0,k,480,1,mix(distant,depth,.21+.72*(k-y)/(194-y)))
 for(let j=0;j<8;j++){
  let v=y+7*j
  box(0,v,480,1,depth)
  for(let a=(j%2?19:3);a<480;a+=42)line(a,v,a+floor((a-238)/39),v+6,depth)
 }
 for(let j=0;j<530;j++){
  let a=ri(0,478),v=ri(y,193)
  box(a,v,ri(1,19),1,mix(read(a,v),abs(a-lit)<ri(26,105)?pearl:pick([distant,depth,flare]),.1+rng()*.36))
 }
}
function serviceLamp(x,y,h,on=true){
 box(x-1,y,6,h,0x1f1829);box(x,y,1,h,0x945163);box(x-5,y+h-17,14,18,0x22172a)
 poly(ink,x-7,y+14,x-9,y-6,x+10,y-6,x+8,y+14)
 poly(on?0xffb348:0x785263,x-6,y+12,x-7,y-4,x+8,y-4,x+6,y+12)
 if(on){box(x-4,y-3,9,14,0xffebac);lampBloom(x,y+1,36,48,0xff873b,.47)}
 box(x,y-4,2,17,0x56253a);box(x-11,y-7,25,3,ink)
 poly(0x3c2036,x-11,y-7,x,y-16,x+13,y-7)
 line(x-10,y-7,x,y-16,0xe07653);oval(x+1,y-16,2,2,ink)
}
function railing(x,y,w,h,c=0x20172b){
 for(let n=x;n<x+w;n+=21){
  box(n,y,3,h,c);box(n,y,1,h,0xb86348)
  if(mod(n-x,63)===0)box(n-1,y-6,5,h+7,c)
 }
 for(let u of [y,y+floor(h*.6)]){box(x,u,w,4,c);box(x,u,w,1,0xdc7555)}
}
function roadSign(x,y,w,label,c=0x923345,tone=0xffdda0){
 panel(x,y,w,22,0x2f1830,0xfec276,c,0x593043)
 center(x,y+5,w,label,tone,1)
 for(let a of [x+4,x+w-6]){box(a,y+5,2,2,0x412135);p(a,y+5,0xfeae7c);box(a,y+16,2,2,0x412135)}
}
function abandonedBase(x,y,k){
 poly(0x160e20,x-5,y+3,x+61,y+3,x+90,y+12,x-13,y+12)
 box(x-2,y-3,71,8,0x533245);box(x-1,y-4,69,5,0x9d6657)
 for(let i=0;i<4;i++){let a=x+5+i*17;oval(a,y-2,2,2,ink);p(a,y-3,amberRoad)}
 path(ink,x+13,y-3,x+10,y-13,x+15,y-23,x+11,y-34)
 if(k===1){box(x+33,y-36,4,36,ink);roadSign(x+5,y-42,56,'上山',0x465676)}
}
const amberRoad=0xffb753
function phoneBox(s,x,y,t,hot=false){
 const q=kioskData(s.i)
 oval(x+43,y+155,63,7,0x241529)
 if(q.pick==null||q.pick===0)booth(x,y,t,hot||q.fix)
 else abandonedBase(x,y+146,q.pick)
}
function brassCoin(x,y,c=0xf2a851,r=9){
 oval(x,y+2,r+1,r+1,0x231527);oval(x,y+1,r,r,0x784435)
 oval(x,y,r,r,c);oval(x,y,r-2,r-2,mix(c,0x6f3034,.51))
 oval(x,y,r-3,r-3,c);box(x-2,y-2,5,4,0x824235);line(x-r+3,y-5,x-1,y-r+1,0xffedac)
}
function serviceCase(x,y,open=false){
 oval(x+6,y+1,22,4,ink)
 panel(x-13,y-20,32,21,ink,amberRoad,0x9d342f,0x58273a)
 panel(x-6,y-26,18,7,ink,0xad7552,0x472839,0x2d1728)
 box(x-11,y-9,28,2,ink)
 if(open){
  for(let i=0;i<4;i++){
   let u=x-7+i*6
   box(u,y-32+i*4,2,23-i*4,0xa7a1b1);box(u-1,y-34+i*4,4,7,i%2?0xe7b767:0xd13e29)
  }
  box(x-11,y-14,28,5,0xe07943)
 }
 box(x,y-12,6,7,amberRoad);box(x+2,y-11,2,3,ink)
}
function mechanic(x,y,t,d=1,wave=false){
 const lineCol=0x1e1525,cap=0xf39b39,shirt=0x586989,lit=0xb6bad2,skin=0xffbd85,shade=0xb9664a
 const b=R(.66*sin(t*2)),B=(u,v,w,h,c)=>box(x+(d===1?u:1-u-w),y+v,w,h,c)
 oval(x-4,y,23,4,lineCol)
 for(let j of [-1,1]){
  let a=x+d*j*6,k=j===-1?3:0
  poly(lineCol,x-6,y-30,x+7,y-30,a+6,y-5+k,a-5,y-5+k)
  B((j===1?2:-8),-28,7,24,0x33243b)
  B(j===1?8:-9,-25,2,16,j===1?0xb5644c:0x60415c)
  B(j*7-4,-7+k,12,6,lineCol);B(j*7-2,-4+k,10,3,0x73444a);B(j*7+4,-5+k,3,2,0xf0a265)
 }
 oval(x,y-41+b,11,15,lineCol);B(-9,-48+b,18,19,shirt)
 B(-11,-37,21,8,0x3c405e);B(-9,-36,18,3,shirt);B(8,-48+b,2,16,0xf99d56)
 B(3,-51+b,2,18,lit);B(-9,-32,19,3,lineCol);B(-8,-31,13,1,0x914c44);B(1,-33,3,3,amberRoad)
 B(-13,-33,8,11,0x39213b);B(-12,-33,6,8,0x9a5347)
 B(-4,-56+b,8,7,lineCol);B(0,-55+b,4,5,shade)
 B(-5,-53+b,6,3,0xffc76d);B(1,-50+b,5,3,0x9a322d);B(4,-47+b,2,7,0xdb4129)
 for(let i of [-1,1]){
  let pulse=wave&&i===1
  let sx=x+d*i*6,sy=y-47+b,a=x+d*(pulse?15:i*11),v=y-(pulse?42:36)
  let u=x+d*(pulse?18+R(4*sin(t*4)):i===1?13:-6),r=y-(pulse?56:30)+b
  const thick=(x,y,u,v,r,c)=>{for(let i=-r;i<=r;i++){line(x+i,y,u+i,v,c);line(x,y+i,u,v+i,c)}}
  thick(sx,sy,a,v,4,lineCol);thick(sx,sy,a,v,3,i===1?shirt:0x3c415e)
  thick(a,v,u,r,3,lineCol);thick(a,v,u,r,2,shirt)
  line(sx,sy-3,a,v-2,i===1?0xfed77e:lit)
  oval(u,r,3,3,lineCol);oval(u,r-1,2,2,skin);p(u+d,r,shade)
 }
 oval(x+2*d,y-61+b,9,10,lineCol);B(-3,-68+b,13,14,skin)
 B(-4,-58+b,7,5,shade);B(-9,-66+b,8,11,0x402237);B(-6,-69+b,13,6,0x30182b)
 B(-3,-60+b,4,5,shade);B(-2,-60+b,2,3,skin)
 B(9,-59+b,3,2,skin);B(6,-56+b,4,1,lineCol);B(4,-62+b,4,1,lineCol)
 B(6,-61+b,2,mod(t,5.7)<.19?0:3,lineCol);p(x+8*d,y-58+b,0xffffba)
 oval(x,y-67+b,10,7,ink);oval(x,y-68+b,9,5,cap)
 B(-11,-68+b,22,4,cap);B(-11,-64+b,26,2,lineCol);B(-10,-65+b,26,2,0xfab355)
 B(-8,-69+b,15,1,0xffde91);B(2,-71+b,5,6,0x9d362d);B(4,-70+b,2,3,puttyRoad)
}
const puttyRoad=0xffdfbc
