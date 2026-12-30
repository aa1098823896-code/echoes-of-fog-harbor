// 所有结尾各有一幅活动尾画。由这次通话、当天的天气和旧物构图。
const fadeReel={}
function endRain(t,n=260,c=0xffd7bd){
 seed=314
 for(let i=0;i<n;i++){
  let h=ri(2,9),x=mod(ri(6,480)-t*(15+h*2),490),y=mod(ri(-5,168)+t*(47+h*8),170)
  for(let j=0;j<h;j++)glaze(x-.23*j,y+j,c,.035*h)
 }
}
function endCurtains(t,lit){
 for(let x of [0,119,351,467]){
  box(x,0,14,99,ink);box(x,0,3,99,wood);box(x+10,0,2,96,0xb5573e)
 }
 box(0,28,480,6,ink);box(0,28,480,1,0xdf8251)
 for(let d of [-1,1]){
  let x=d>0?0:479
  for(let j=0;j<96;j++){
   let w=R(44+8*sin(j*.049+t*.45)+15*cos(j*.038))
   for(let i=0;i<w;i++){
    const k=sin(t*.68+i*.37+.11*R(j*.3))
    p(x+d*i,j,mix(0x3a2039,lit?0xf2704d:0x794363,.56+.4*k))
   }
   p(x+d*w,j,lit?0xffb649:0xc37863)
  }
 }
}
function endWood(y,t,day=true){
 const oak=day?0x9e5439:0x573042
 for(let j=0;j<8;j++)beam(0,y+j*17,480,17,0x2e192c,oak,day?0x823637:0x45253a,day?0xf8964d:0x9a5347)
 for(let i=0;i<4;i++)poly(day?0xba6039:0x692e3e,81+i*110,y,146+i*110,y,74+i*110,165,10+i*110,165)
 for(let j=0;j<7;j++)box(0,y+15+j*17,480,1,0x3c1931)
 lampBloom(220,y+4,250,68,day?0xffa548:0xde5334,.24)
 for(let i=0;i<72;i++){
  let x=ri(10,465),v=ri(-2,140)
  p(mod(x+t*(1+.4*cos(i)),480),v+5*sin(t*.62+i),mix(0x613343,0xffdf8c,.55+.4*cos(t+i)))
 }
}
function riseSteam(x,y,t,r=13){
 for(let j=0;j<r;j++){
  let b=mod(7*j+t*(3+j%3),37),u=R(x+cos(j*6)*14+sin(t*1.2+j)*5)
  for(let i=-2;i<=2;i++)for(let k=-5;k<=5;k++)glaze(u+i+R(.12*k),R(y-b+k),0xfdebcc,.18*(1-abs(i)*.4)*(1-b/38))
 }
}
function riceBowl(x,y,t,d,n,sticks=true){
 let lineCol=0x25192f,c=n?0xb43c32:0x455891
 oval(x+5,y+1,42,7,0x30192a)
 box(x-14,y-9,28,11,lineCol);box(x-12,y-8,24,8,c)
 oval(x,y-20,30,16,lineCol);oval(x,y-20,29,15,c);oval(x,y-23,28,14,0xffddae)
 oval(x,y-26,28,10,lineCol);oval(x,y-26,26,9,0xf8d1a6);oval(x,y-26,24,7,0xb56b42)
 for(let j=0;j<63;j++){
  let d=ri(-22,22)
  oval(x+d,y-27+ri(-6,2)+R(.008*d*d),2,1,pick([0xffdfa1,0xffdca3,0xffefa8,0xe9a360]))
 }
 for(let i=-2;i<=2;i++){
  let a=x+i*10,b=y-11-R(i*i*.8)
  line(a-4,b-1,a,b+2,c);line(a,b+2,a+4,b-1,c)
 }
 if(sticks)for(let j=0;j<2;j++){
  let a=x+37*d,b=x+(j?57:64)*d
  for(let k=0;k<3;k++)line(a+j*4*d+k*d,y-30,b+k*d,y+2,k===1?0xeb9453:0x3a2030)
 }
 riseSteam(x,y-34,t)
}
function redThermos(x,y,t){
 oval(x+1,y,24,6,0x3f1b2e)
 oval(x-13,y-38,14,21,0x482032);oval(x-14,y-38,10,17,0xa94b35)
 chamfer(x-16,y-72,34,70,8,ink);chamfer(x-14,y-71,30,69,6,0x992938)
 box(x-11,y-65,7,56,0xdf4c35);box(x-8,y-65,3,52,0xf18b4e);box(x+9,y-65,4,50,0x72213a)
 for(let j=0;j<7;j++){
  oval(x+1+6*sin(TAU*j/7),y-37+6*cos(TAU*j/7),2,3,0xffc671)
 }
 oval(x+1,y-37,3,3,0xff994f)
 for(let v of [-74,-67,-8]){box(x-14,y+v,30,6,0x3b1b35);box(x-11,y+v+1,22,4,0xffc276);box(x+3,y+v+1,6,4,0xf69455)}
 box(x-10,y-80,21,9,0x502135);box(x-8,y-79,17,8,0xbc6337)
}
function patientFlower(x,y,t,count=5){
 oval(x,y+2,28,5,0x341f37)
 for(let j=0;j<count;j++){
  let a=x+R(cos(j*2.3)*22+2*sin(t*.8+j)),b=y-65+R(10*sin(j*3.44))
  let u=(a+x)/2,v=(b+y-28)/2
  line(x,y-29,a,b,0x301729);poly(0x3f3351,u,v,u+12,v-6,u+10,v)
  poly(0x646492,u,v,u-4,v-7,u-11,v-10)
  for(let i=0;i<5;i++)oval(a+R(4*cos(TAU*i/5)),b+R(4*sin(TAU*i/5)),3,4,j%3===0?0xffb657:j%3===1?0xde492c:0xffe29f)
  oval(a,b,2,2,0x921c31)
 }
 poly(0x412038,x-8,y-38,x+8,y-38,x+15,y-12,x+10,y,x-10,y,x-15,y-12)
 poly(0x81629d,x-6,y-36,x+6,y-36,x+11,y-13,x+7,y-2,x-8,y-2,x-12,y-14)
 box(x-5,y-34,3,22,0xffba86);box(x-8,y-37,16,3,0xffc079)
}
fadeReel.wrong=t=>{
 skyRoad(8,t,334,55,97,17);quay(t,8,337,97,148);paving(8,122,284)
 for(let x of [18,122,438]){box(x,0,6,127,ink);wire(x,9,489,-27,40,ink,2)}
 railing(0,97,480,34)
 booth(209,-29,t,mod(t,4)>.36)
 roadSign(308,85,78,'停用',0x402338)
 box(346,106,3,23,ink)
 serviceLamp(65,38,90,false);catAt(163,134,t,ink,0xfe9957)
 endRain(t,500)
}
fadeReel.lift=t=>{
 seed=4542
 for(let y=0;y<158;y++)box(0,y,480,1,mix(0x1f142c,0x653646,.4+.54*sin(y*.018)))
 for(let j=0;j<24;j++)box(ri(0,480),ri(0,122),1,ri(8,38),0x30172d)
 for(let x of [32,385]){
  panel(x,-15,78,106,ink,0x744441,0x361f36,0x743845)
  for(let i=0;i<3;i++)panel(x+6,5+i*28,66,23,0x201426,0x7a3b40,0x422136,0x6c3b41)
  box(x+6,48,6,4,amberRoad)
 }
 poly(0x251324,122,0,157,0,366,149,241,149)
 for(let i=0;i<16;i++){
  let x=120+12*i,y=i*9
  box(x,y,128,11,0x592c41);box(x,y,125,3,0xc56848);box(x+5,y+1,85,1,0xffc86c)
  box(x+28,y+5,64,2,0x49263b)
 }
 let v=R(14*sin(t*.4)+30)
 poly(0x312034,158+v,20+v*.75,189+v,20+v*.75,286,111,255,112)
 for(let u of [-3,8])for(let j=0;j<3;j++)line(181+v+u,24+v*.75,262+j*2+u,127,0x35182e)
 for(let i=0;i<8;i++){let x=133+24*i;box(x,-35+18*i,5,50,ink);box(x,18*i,5,3,0xac533e)}
 for(let j=0;j<6;j++)line(124,-38+j,356,135+j,j<2?0xe7904b:0x1c1224)
 wire(279,0,343,14,4,ink);oval(341,21,6,9,0xffe68f)
 poly(ink,317,19,331,8,350,8,365,19);lampBloom(343,27,99,78,0xff9d3b,.58)
 catAt(395,126,t,0x1b1326,0xfa9653)
}
fadeReel.two=t=>{
 skyRoad(4,t,301,65,97,22);endCurtains(t,true)
 endWood(86,t)
 redThermos(103,119,t);riceBowl(195,121,t,-1,0);riceBowl(300,121,t+.41,1,1)
 patientFlower(399,117,t,6)
 lampBloom(292,70,154,93,0xffc45d,.31)
}
fadeReel.address=t=>{
 skyRoad(7,t,367,32,88,28);quay(t,7,369,88,161)
 railing(0,87,480,34);endRain(t,132)
 endWood(113,t)
 for(let j=0;j<6;j++){
  const x=148-3*j,y=44+2*j
  panel(x,y,174,86,ink,0xffedb5,j<5?0xd28e61:0xffd199,0x853638)
  path(0xe99458,x+2,y+3,x+86,y+56,x+171,y+2)
 }
 for(let i=0;i<6;i++)panel(143+10*i,63,9,9,P.mark,0xfcce91,0xfcce91,P.mark)
 panel(275,59,23,28,0xd85c42,0xffedb2,0x883548,0xffedb2)
 poly(0xffae62,277,77,285,66,296,80,280,82)
 type(163,94,'雾港　小满收',P.ink,2)
 stampMark(242,107,'余湾');patientFlower(357,134,t)
}
fadeReel.supper=t=>{
 oldSpeaker(t,0)
 riseSteam(355,72,t,29);lampBloom(341,55,137,89,0xffbf69,.35)
 for(let j=0;j<2;j++)for(let k=0;k<3;k++)line(327,75+j+k,416,89+j*5+k,k===0?0xf2a15c:0x3a1d24)
}
fadeReel.sorry=t=>{
 lastSet(t,3)
 lampBloom(195,73,123,113,0xff9736,.29)
 for(let i=0;i<88;i++){
  const x=ri(22,444),y=mod(ri(-28,151)+t*3,153)
  glaze(x,y,0xffe6aa,.59);glaze(x-1,y-1,0xff9d6b,.37)
 }
}
fadeReel.sister=t=>{
 skyRoad(4,t,285,44,112,23);railing(0,93,480,49)
 loftDove(94,92,3,t);loftDove(396,92,0,t)
 const u=mod(t*34+96,600)-60
 loftDove(u,57+R(11*sin(t*2)),2,t,1)
 catAt(431,93,t,ink,0xffb34b)
 endWood(100,t,true)
 // 两支橘子冰棍与它们刚撕下来的包装。
 for(let j=0;j<2;j++){
  let a=204+j*75,b=59-j*9
  oval(a+6,131,30,6,0x712538)
  chamfer(a-5,b+38,11,47,4,0x793135);chamfer(a-4,b+40,8,44,4,0xe89752)
  chamfer(a-19,b,39,61,8,ink)
  chamfer(a-17,b+1,35,57,6,j?0xed5630:0xffaf3f)
  for(let i=0;i<3;i++)chamfer(a-12+i*10,b+5,5,43,2,j?0xff8055:0xffdf81)
  box(a-13,b+12,4,18,0xffef9f)
  const d=j?1:-1
  oval(a+d*11,b+84,16,18,0x56253c);oval(a+d*11,b+84,14,16,0xcb6847)
  for(let i=0;i<4;i++){
   oval(a-d*(5-i),b+73+6*i,7,4,0x772637);oval(a-d*(5-i),b+72+6*i,6,3,0xffaa6d)
   box(a-4,b+70+6*i,6,2,0xffda8e)
  }
  poly(j?0x505897:0xa93338,a+d*4,b+92,a+d*25,b+78,a+d*65,b+124,a+d*22,b+128)
 }
}
