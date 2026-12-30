// 逆着窗光叠在一起的三张蓝图。剪刀顺着折线划过，邮戳在信角盖了一次。
function crankWheel(x,y,r,n,a,base,lit){
 for(let i=0;i<n;i++){
  const theta=i*TAU/n+a
  let px=x+R(r*sin(theta)),py=y+R(r*cos(theta))
  dowel(px,py,px+R(r*.13*sin(theta)),py+R(r*.13*cos(theta)),R(r*.069),base)
 }
 oval(x,y,r,r,base);oval(x,y,r-2,r-2,lit)
 for(let j=0;j<6;j++){
  const theta=j*TAU/6+a
  oval(x+R(r*.61*sin(theta)),y+R(r*.61*cos(theta)),R(r*.21),R(r*.21),D)
 }
 oval(x,y,R(r*.31),R(r*.31),base);oval(x,y,R(r*.18),R(r*.18),lit)
}
function snips(x,y,k){
 for(let d of [1,-1]){
  const side=y+R((9+12*k)*d)
  oval(x+44,side,19,10,D);oval(x+44,side-1,18,9,0xa34b39);oval(x+44,side,14,6,D)
  dowel(x+28,side,x,y,3,B);dowel(x+28,side-1,x,y,2,corn)
  let b=R(y-d*k*16)
  poly(D,x+3,y+6,x-59,b,x-4,y-6,x+10,y-3)
  poly(0x7f849e,x-56,b,x-5,y-5,x+8,y-3,x+4,y+5)
  poly(0xd7dce0,x-56,b,x-7,y-4,x+8,y-3,x-6,y)
 }
 sideBolt(x,y,corn)
}
function gatePlan(x,y){
 const l=0xbad9da,m=0x819ebb
 // 剖面与水位，闸门的两架绞盘、悬臂和吊链
 box(x,y,207,106,0x244273)
 for(let i=1;i<26;i++)box(x+i*8,y+2,1,102,0x355386)
 for(let i=1;i<13;i++)box(x+2,y+i*8,203,1,0x355386)
 outline(x+4,y+5,200,97,m)
 for(let side=0;side<2;side++){
  let a=x+side*128,b=y+12
  outline(a+35,b+26,11,46,l);outline(a+30,b+23,22,4,l)
  path(m,a+26,b+70,a+26,b+38,a+33,b+38,a+35,b+24,a+45,b+24,a+48,b+38,a+56,b+38,a+56,b+70)
  outline(a+29,b+71,24,5,l)
  oval(a+40,b+12,9,9,l);oval(a+40,b+12,8,8,0x29447a);oval(a+40,b+12,2,2,l)
  line(a+41,b+4,a+40,b+19,l);line(a+33,b+12,a+47,b+12,l)
  for(let j=0;j<8;j++){line(a+36,b+30+5*j,a+45,b+30+5*j,m);box(a+49,b+12+7*j,1,4,l)}
 }
 for(let i=0;i<2;i++)outline(x+46,y+34+i*39,115,5,l)
 for(let i=0;i<9;i++){
  let a=x+46+i*13
  path(l,a,y+40,a+13,y+73,a+13,y+40,a,y+73)
  box(a+4,y+82,4,1,m)
 }
 for(let i=0;i<12;i++)box(x+54+i*9,y+24,5,1,m)
 for(let j=0;j<2;j++)outline(x+22,y+89+j*3,162,2,m)
 micro(x+19,y+10,'B',l);micro(x+102,y+10,'17',l);micro(x+174,y+11,'C',l)
 line(x+12,y+27,x+12,y+86,l);line(x+8,y+32,x+16,y+32,l);line(x+8,y+81,x+16,y+81,l)
 for(let j of [68,139]){box(x+j,y,2,106,0x172b59);box(x+j+2,y,1,106,l)}
 scuff(x+2,y+3,196,99,0x91a8bc,48)
}
function airMail(x,y,stamp){
 box(x+1,y+4,113,66,D);box(x,y,113,66,0xffdca6)
 for(let k=0;k<18;k++){
  let u=x+2+6*k
  for(let j of [1,61]){
   let c=k%2?0xcf413d:0x3a4e7e;box(u,y+j+1,4,3,c);box(u+1,y+j,4,2,c)
  }
 }
 for(let j=0;j<6;j++)outline(x+7+j*8,y+9,6,7,rose)
 for(let j=0;j<3;j++)line(x+24,y+31+j*9,x+92,y+31+j*9,air)
 for(let j=0;j<13;j++)path(B,x+23+j*4,y+29,x+25+j*4,y+22+ri(0,5),x+28+j*4,y+27)
 for(let j=0;j<8;j++)path(V,x+40+j*4,y+38,x+43+j*4,y+30+ri(1,3),x+44+j*4,y+36)
 box(x+86,y+9,21,17,Rd);box(x+87,y+10,19,15,rose);box(x+91,y+18,12,2,sun)
 if(!stamp)return
 for(let j=0;j<160;j++){
  let c=j*TAU/160
  if(j%9!==0)p(x+75+R(29*sin(c)),y+30+R(22*cos(c)),0xb52f31)
 }
 box(x+56,y+21,38,17,0xffdca6);type(x+61,y+24,stampInk('退回'),0xb52e2e,3);line(x+51,y+39,x+98,y+39,rose)
}
paintings[6]=t=>{
 skyfade(t,82,303,19,2)
 // 炉港的屋脊、轮机和从厂房里冒出来的一缕灰烟
 for(let i=0;i<16;i++){
  let x=i*32,y=48+sin(i*17)*12
  poly(0x663345,x,y,x+28,y-19,x+28,86,x,86)
  box(x+5,y,3,28,hot);box(x+13,y,3,28,sand)
  if(i%3===0){box(x,6,14,54,S);box(x+2,6,3,50,0xaa5348);box(x-1,12,17,7,rose)}
 }
 for(let j=0;j<34;j++){
  let f=mod(t+3*j,16)
  oval(200+f*5,12-f*2,3+f,3+f*.57,0x9a5560)
 }
 windowBar(68);windowBar(328)
 pine(0,61,480,15,0xb25841,S,K)
 crankWheel(73,55,39,16,-t*.77,K,V)
 crankWheel(141,24,31,12,t*1.026,D,0x875056)
 crankWheel(468,60,43,19,-t*.08,D,S)
 for(let k=0;k<3;k++)pine(0,76+k*34,480,34,0x844446,0x733644,B,67)
 for(let i of [0,2,4]){seed=i*179;airMail(15+i*3,69+i*5,false)}
 airMail(23,83,t>6.76)
 let rest=R(129*(1-ramp(t,6.25,6.75)+ramp(t,6.92,7.35)))
 if(rest<124){
  box(66,100-rest,65,15,B);box(68,102-rest,61,4,corn)
  oval(98,98-rest,32,9,K);box(90,74-rest,16,30,plum)
  oval(98,62-rest,22,23,D);oval(94,61-rest,17,19,0x904448)
  oval(89,54-rest,6,4,sand)
 }
 let a=145,b=44
 box(a+4,b+6,209,105,K);gatePlan(a,b)
 for(let j=0;j<3;j++){
  let u=a+29+69*j
  oval(u+1,b+4,5,4,deep);oval(u,b+1,5,4,rose);oval(u-1,b-1,2,2,sand)
 }
 // 刀口朝向信封
 let cut=ramp(t,12.47,14.27),press=.5+.5*cos((t-12.57)*14.08)
 let blade=R(379-cut*133+ramp(t,14.23,15.32)*185)
 if(cut>0)box(324-cut*133,96,29+cut*133,2,D)
 let lift=ramp(t,12.02,12.47)-ramp(t,14.41,15.49)
 for(let j=0;j<5;j++){
  seed=849+j
  let a=385+R(104*ramp(t,19.42+.1*j,20.12+.1*j))
  airMail(a+j*3,30+5*j,false)
 }
 snips(blade,R(145-lift*49),.29+press*.69*lift)
 for(let j=0;j<56;j++)box(121+4*j,163,j%2?1:2,j%5?3:8,0xeba652)
 halo(268,80,165,116,0xff823a,.12)
 breeze(t,60,56,0,402,134,sun)
}
