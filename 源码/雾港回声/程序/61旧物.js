// 手心里的旧物。局部原点只作整数平移，不做缩放。
function cedarFigure(i,x,y,open,t=ui.dim?1:ui.t){
 const X=x-100,Y=y-72
 const B=(u,v,w,h,c)=>box(X+u,Y+v,w,h,c),O=(u,v,w,h,c)=>oval(X+u,Y+v,w,h,c)
 const A=ps=>ps.map((a,j)=>a+(j%2?Y:X)),F=(c,...ps)=>poly(c,...A(ps)),L=(c,...ps)=>path(c,...A(ps))
 const Q=(u,v,w,h,c,d,e,f)=>panel(u+X,v+Y,w,h,c,d,e,f)
 const T=(u,v,s,c=ink,sp=0)=>type(X+u,Y+v,s,c,sp)
 const N=(u,v,s,c=ink)=>micro(X+u,Y+v,s,c)
 const M=(a,b,w,h,r,c)=>chamfer(X+a,Y+b,w,h,r,c)
 const ink1=0x211425,mar=0x923632,txt=0x4b3549,orange=0xf47938,red=0xca3a2b,umber=0x8e4c43,shade=0x461b2a
 const pale=0xffdfa3,white=0xffedbf,sand=0xe6a061,stone=0xa29aba,silver=0xe1ced1,gray=0x736482,brass=0xf6b342,blue=0x416892
 seed=851+i
 const scratch=(x,y,w,col,h=5)=>{let a=x;while(a<x+w-2){let l=ri(1,3);B(a,y+ri(0,2)-1,l,h-1,col);if(l<3)B(a,y+2,l+1,1,col);a+=l+ri(1,4)}}
 const sheet=(x,y,w,h,c=pale)=>{
  B(x+3,y+5,w,h,shade);B(x+1,y+1,w,h,umber);B(x,y,w,h,c)
  B(x,y,w,1,white);B(x,y,1,h,white)
  for(let j=0;j<91;j++)B(ri(x+1,x+w-4),ri(y+1,y+h-3),ri(1,3),1,mix(c,j%2?white:umber,.16))
 }
 const seal=(x,y,r=15,col=red,word='港')=>{
  for(let k of [0,1,3])for(let a=0;a<123;a++){
   const ang=a*TAU/123
   if(ri(0,9)>1)B(x+R((r-k)*sin(ang)),y+R((r-k)*cos(ang)),1,1,col)
  }
  if(r>=12){T(x-floor(tw(word)/2),y-6,word,col);B(x-r+3,y-8,r*2-5,1,col);B(x-r+3,y+7,r*2-5,1,col)}
 }
 const knob=(u,v,w=4)=>{
  O(u,v,w,w,shade);O(u,v-1,w-1,w-1,brass);L(white,u-1,v-2,u+1,v-2);L(umber,u-1,v,u+2,v-2)
 }
 if(i===0){
  const c=open?0xffcc73:0x69b5c9,f=open?0x905141:0x233b5e
  M(20,34,165,87,3,shade)
  M(17,30,165,86,3,c);B(19,29,161,2,open?white:0xbddfd7)
  for(let a of [17,181]){O(a,72,5,7,shade);O(a,72,4,6,0x652030)}
  for(const u of [24,172,136])B(u,37,1,70,f)
  B(24,37,149,1,f);B(24,106,149,1,f)
  for(let j=0;j<25;j++)B(132,32+j*3,1,1,f)
  if(!open){
   T(31,44,'雾港　七号泊位',f)
   B(32,61,93,2,f);N(33,69,'07   -   09    /   1979',f)
   T(33,83,'领物凭条',f,4)
   N(144,47,'NO.',f)
   for(let k=0;k<2;k++){
    let x=141+k*13
    if(!k){B(x+6,62,3,22,f);B(x+3,64,3,2,f);B(x+2,82,10,3,f)}
    else{for(let y of [62,72,82])B(x+2,y,11,3,f);for(let u of [x+1,x+11])B(u,63,3,20,f)}
   }
   seal(112,79,16,0xb74943)
  }else{
   // 铅笔画里的船，两个人和一只不合比例的太阳
   L(f,31,80,46,94,105,94,119,80,32,80)
   L(f,39,82,53,88,94,89,112,82);L(f,86,81,86,43,110,68,86,68);L(f,88,54,92,60,88,64)
   for(let k=0;k<2;k++){
    let a=53+19*k,v=60+k
    O(a,v,6,6,f);O(a,v,5,5,c);B(a-2,v-2,1,1,f);B(a+2,v-2,1,1,f)
    L(f,a-2,v+2,a+2,v+3,a+3,v+1);L(f,a,v+6,a,v+13,a-4,79,a,v+13,a+5,79)
    L(f,a-6,v+8,a,v+9,a+6,v+6)
    if(!k)for(let d of [-1,1])L(f,a+d*4,v-5,a+8*d,v-4,a+9*d,v+6)
   }
   O(112,49,5,5,orange)
   for(let n=0;n<9;n++)L(f,112+7*sin(n*.7),49+7*cos(n*.7),112+9*sin(n*.7),49+9*cos(n*.7))
   T(148,47,'林',f);T(148,63,'鹭',f);N(142,93,'1979',f)
   for(let j=0;j<89;j++)B(ri(35,156),ri(38,99),ri(1,4),1,mix(c,pale,.48))
  }
  for(let j=0;j<7;j++){
   const u=34+14*j
   N(u,98,String(j+1),f)
   if([0,2,3,6].includes(j)){O(u+1,115,4,6,shade);O(u+2,115,3,6,0x662332)}
  }
  B(23,17,18,11,orange);B(26,17,12,12,sand);B(30,16,3,21,0x985237)
 }
 if(i===1){
  const len=open?4:3,x1=open?6:29
  sheet(x1,31,47*len,79,0xfdd9a7)
  for(let j=0;j<len;j++){
   let u=x1+j*47
   B(u+2,37,43,62,txt)
   for(let k=0;k<3;k++){
    let b=u+4+14*k;B(b,32,10,3,mar);B(b,105,10,3,mar)
   }
   for(let k=0;k<53;k++)B(u+4,40+k,39,1,mix(0xb98066,0x563c51,k/57))
   B(u+6,42,16,24,0xeab17f);B(u+13,42,2,24,umber);B(u+6,51,16,2,umber)
   B(u+24,44,15,4,shade)
   if(j===3){B(u+8,45,32,45,0xe69866);B(u+10,47,28,40,0x5b4352);L(sand,u+12,57,u+21,48)}
   const a=u+(j===3?20:25),v=65
   F(ink1,a-14,96,a-15,83,a-11,78,a+7,76,a+14,82,a+16,96)
   F(j===3?mar:gray,a-12,96,a-14,83,a-8,79,a+6,77,a+13,84,a+14,96)
   O(a,v,10,13,ink1);O(a+2,v+2,8,10,sand)
   O(a-1,v-6,10,7,txt);B(a-10,v-3,7,12,txt)
   B(a+2,v+2,1,2,ink1);B(a+7,v+1,1,2,ink1);B(a+3,v+6,4,1,mar)
   if(j===0){B(a-12,v-13,21,7,gray);B(a-15,v-8,28,3,ink1);B(a-12,v-9,21,1,sand)}
   if(j===1){L(sand,a-10,84,a-16,72,a-16,62);B(a-19,55,8,8,gray);B(a-20,61,11,2,txt)}
   if(j===2){O(a-6,87,10,8,white);O(a-11,84,4,4,sand);L(umber,a-17,89,a-11,94,a,86)}
   if(j===3){B(a+11,66,5,23,sand);O(a+13,64,4,6,sand);B(a+10,62,2,4,pale);B(a+9,63,3,2,white);B(a+11,57,2,7,sand);B(a+14,55,2,7,sand)}
   N(u+18,99,'0'+(j+1),mar)
   for(let k=0;k<20;k++)B(ri(u+5,u+39),ri(45,97),1,ri(1,3),0x976657)
  }
  if(!open)for(let j=0;j<6;j++)B(170,39+10*j,3,5,pale)
 }
 if(i===2){
  // 包角和月牙上的霜花，背面没有指纹的部分保留钢色。
  F(shade,126,95,157,65,183,86,180,120,143,131,126,111)
  F(sand,120,92,157,66,180,84,179,115,141,128,120,113)
  L(mar,126,94,157,71,176,85,175,112,141,124,124,111,126,94)
  T(140,92,'电车',mar);N(141,109,'07  03',txt)
  O(78,80,53,53,shade)
  for(let j=-52;j<=52;j++){
   let w=R(sqrt(52**2-j**2)),c=gradient([[-52,white],[-41,silver],[-26,gray],[10,0xd2b5a8],[15,0xffdfa9],[35,gray],[52,txt]],j)
   B(78-w,74+j,2*w+1,1,c)
  }
  O(78,74,47,47,0x938089)
  for(let j=0;j<238;j++){
   let a=ri(-46,46),b=ri(-46,46)
   if(a*a+b*b<44**2)B(78+a,74+b,ri(1,3),1,open?0xa79595:0xc9c6c3)
  }
  for(let a of [46,51,75])O(a,74+R((a-55)*.4),2,2,gray)
  O(112,49,40,40,shade);O(114,47,41,41,0x692337)
  knob(52,48)
  if(open){
   O(71,102,9,9,txt)
   F(txt,61,99,55,80,49,75,53,64,64,63,70,69,68,81,76,99)
   for(let k=0;k<5;k++)O(39+k*6,69-R(sin(k*.38)*13),k===4?4:2,k===4?5:3,txt)
   O(60,72,5,6,0x998995);L(0x998995,63,83,65,89,67,94)
  }else{
   for(let j=0;j<70;j++){
    let a=ri(36,84),b=ri(54,110)
    if((a-76)**2+(b-73)**2<1690&&(a-105)**2+(b-46)**2>1520)O(a,b,ri(1,6),ri(1,4),pick([0xdbc5b3,0xe5d6ba,0xb0adab]))
   }
  }
 }
 if(i===3){
  O(101,81,62,57,shade);O(100,77,61,57,ink1);O(100,76,59,55,0xb36037)
  O(100,78,57,51,mar);O(100,76,54,50,0x7d352a)
  O(100,76,48,44,0x5c2731);O(100,73,45,41,0xe79751);O(100,76,43,40,ink1);O(100,76,41,38,0x6c2234)
  for(let k=1;k<74;k++){
   let b=k/74*TAU,a=100+sin(b)*57,c=76+cos(b)*53
   B(a,c,2,2,0xe99b53)
   if(open&&k>8&&k<67)L(0x411e29,a-sin(b)*3,c-cos(b)*3,a-sin(b)*6+ri(-3,3),c-cos(b)*7+ri(-3,3))
  }
  Q(83,6,34,38,ink1,brass,0xa9563b,mar)
  Q(76,6,48,14,shade,pale,0xcf8155,0x854237)
  B(78,11,44,6,mar);B(88,20,24,2,shade)
  knob(100,32,7)
  if(open){
   T(94,114,'穗',pale)
   for(let k=0;k<4;k++)L(0xe89b61,111+k*5,118-k*2,113+k*5,122-k*2)
  }else for(let j=0;j<6;j++)L(0xee9746,82+j,118,104+j,121,119+j,117)
 }
 if(i===4){
  sheet(26,11,146,119)
  B(32,16,134,108,red);B(33,17,132,106,pale);B(35,18,128,103,mar);B(36,19,126,101,0xf7cf8a)
  T(49,25,'白沙  出生登记',mar,1)
  N(115,41,'NO. 177',mar)
  for(let y=49;y<119;y+=17)B(37,y,124,1,umber)
  B(83,49,1,69,umber)
  for(let [j,[a,b]] of [['姓名','穗'],['母亲','林鹭'],['记号','左耳小痣'],['见证人','']].entries()){T(42,52+j*17,a,mar);T(90,52+j*17,b,blue)}
  seal(145,67,16,0xbd4c30)
  if(!open){
   F(0xb76b4a,97,129,170,67,171,130)
   F(0xffedb4,99,129,95,69,171,67)
   L(sand,95,69,99,129,170,68)
   L(umber,94,68,99,129,95,117)
  }else{
   L(blue,86,108,83,113);L(blue,94,103,94,116,90,115);L(blue,102,108,105,112)
   L(blue,109,105,111,106);L(blue,109,115,112,111);L(blue,114,105,135,105);B(119,103,1,5,blue);B(130,103,1,5,blue)
   L(blue,115,108,134,108);L(blue,115,116,115,110,133,110,133,117,130,116)
   for(let a of [121,127])L(blue,a,109,a,112,a-3,115,a,112,a+3,115)
   L(sand,99,127,171,68)
  }
 }
 if(i===5){
  sheet(22,20,153,109,0xae342a)
  B(28,25,141,2,brass);B(28,117,141,2,brass)
  T(68,34,'空 船 戏 票',pale,2)
  for(let a of [46,149]){
   O(a,42,12,12,0x78222e);O(a,41,11,11,a===46?white:ink1)
   L(orange,a-8,37,a-5,42,a-2,38,a,43,a+3,38,a+6,42,a+9,37)
   B(a-3,46,7,2,orange)
  }
  B(36,55,125,1,brass)
  if(open){T(49,62,'如果有人先笑了',white,2);T(64,80,'就一起笑',white,3)}
  for(let j=0;j<12;j++)O(39+11*j,111,2,2,brass)
  let y=open?97:59
  B(35,y+2,123,37,shade);B(33,y,123,37,sand);B(36,y+2,117,33,mar);B(37,y+3,115,31,pale)
  T(44,y+6,'戏园里',mar);T(96,y+6,'第七排',mar)
  T(44,y+20,'入场',mar);N(90,y+24,'- -  :  - -',umber)
  for(let j=0;j<7;j++)B(145,y+3+4*j,1,2,mar)
  if(open)L(0xe88d52,32,97,30,87,28,64)
 }
 if(i===6){
  for(let k=0;k<3;k++){
   let x=23+k*51,y=49+(k%2)*7
   F(ink1,x-5,y+47,x+4,y,x+42,y-2,x+49,y+45,x+39,y+64,x,y+60)
   F(0x4d3846,x-3,y+48,x+6,y,x+41,y,x+47,y+44,x+38,y+62,x+1,y+59)
   F(stone,x-1,y+18,x+7,y,x+40,y-1,x+46,y+18)
   Q(x+4,y+18,37,37,ink1,silver,gray,txt)
   B(x+8,y+32,29,26,ink1);O(x+22,y+32,14,11,ink1)
   if(k!==1||!open){
    B(x+9,y+30,27,24,0x634a5a)
    for(let j=0;j<5;j++)B(x+8,y+29+5*j,29,2,txt)
   }else{
    B(x+9,y+41,27,13,blue)
    F(pale,x+10,y+43,x+33,y+44,x+26,y+50,x+15,y+49)
    F(white,x+20,y+44,x+24,y+36,x+29,y+44)
   }
   knob(x+11,y+7);knob(x+34,y+7)
   N(x+20,y+6,'0'+(k+1),txt)
   for(let j=0;j<29;j++)B(x+ri(5,38),ri(y+9,y+18),ri(1,3),1,ri(0,1)?silver:gray)
  }
  const a=open?146:97,b=open?32:82
  O(a,b,22,22,shade);O(a,b-2,21,21,0xbf6436);O(a,b-4,21,21,brass)
  O(a,b-4,18,18,0xac652a);O(a,b-5,16,16,0xf4b440)
  for(let j=0;j<34;j++)B(a+19*sin(j*TAU/34),b-5+19*cos(j*TAU/34),1,1,white)
  T(a-6,b-9,'壹',umber);N(a-7,b+4,'1978',umber)
 }
 if(i===7){
  sheet(24,12,148,117,0xe79a56);B(30,18,134,2,umber)
  T(33,25,'投递存根',mar,1);N(113,29,'NO. 017',txt)
  for(let j=0;j<9;j++){
   let y=44+j*8
   N(34,y,zero(j+1),umber);scratch(48,y,32,txt,3)
   if(j<8){N(102,y,zero(j+10),umber);scratch(118,y,34,txt,3)}
   B(32,y+6,128,1,0xb86738)
  }
  for(let b of [49,63,77,91,105])B(27,b,3,3,shade)
  B(89,40,1,75,umber)
  F(txt,121,91,122,74,129,82,142,82,148,74,149,93,144,99,127,98)
  for(let a of [128,141]){O(a,89,3,2,brass);B(a,87,1,5,txt)}
  L(txt,126,99,116,106,109,104,112,98);L(txt,107,104,111,109,113,103)
  if(!open){
   sheet(101,69,58,47,pale);seal(130,91,20,red,'退回')
  }else{
   F(white,106,68,159,69,175,42,128,43)
   F(pale,105,67,95,57,127,42)
   L(umber,106,68,157,69,174,43)
   seal(139,54,10,0xd58853)
  }
 }
 if(i===8){
  M(16,31,172,100,7,shade)
  M(13,27,172,100,6,ink1);M(15,29,168,96,5,red);M(17,31,164,91,5,mar)
  Q(23,37,151,62,txt,pale,orange,umber);B(26,40,145,55,pale)
  T(34,43,'两面听',txt);N(125,46,'C - 60',mar)
  M(32,57,131,34,14,txt);B(65,62,64,23,ink1)
  const r=open?1:0
  for(let j of [0,1]){
   let a=j?145:50,b=73
   O(a,b,15,15,0x842d2c);O(a,b,10,10,white);O(a,b,8,8,ink1)
   for(let m=0;m<6;m++){
    let ang=m*TAU/6+(open?1.1:0)
    B(a+7*cos(ang),b+7*sin(ang),2,2,white)
   }
   B(a+(j?-33:13),67,r===j?21:8,13,0x97615b)
  }
  F(ink1,41,122,48,104,150,104,158,122)
  for(let j of [54,69,125,140])O(j,114,4,3,gray)
  for(let a of [21,175])for(let b of [34,118])knob(a,b,3)
  if(open){
   L(silver,50,73,63,31,77,19,110,19,143,55);L(white,73,22,108,22)
   O(91,21,5,5,pale);O(91,21,4,4,txt)
   N(82,71,'00  02',white)
  }else{
   L(ink1,46,74,38,36,47,15,74,9,92,26,78,31,74,19,100,17,135,23,144,56)
   L(umber,47,74,39,36,48,15,73,10,91,26,79,30,75,20,100,18,134,24,143,57)
   N(85,71,'--',sand)
  }
 }
 if(i===9){
  sheet(45,48,104,81,0xe49d51)
  sheet(52,35,83,79,open?0xd1be91:0xffe1ac)
  for(let j=0;j<7;j++)B(55,38+j*11,77,1,open?gray:sand)
  for(let j=0;j<8;j++)B(55+11*j,38,1,67,open?gray:sand)
  if(open){
   for(let k=0;k<33;k++)O(ri(61,118),ri(50,87),ri(4,12),ri(2,7),0xc8ac7e)
   T(58,58,'7 + 12',blue,1);T(71,76,'= 19',blue,1)
   L(0x40516d,87,92,106,90,118,81)
  }
  F(0xe2a057,42,73,73,90,100,111,141,77,149,70,153,129,47,130)
  F(0xf5bb64,43,73,98,106,142,81,149,72,148,126,52,127)
  L(umber,50,128,89,101,102,107,116,99,149,126)
  L(red,42,73,97,106,148,71);seal(115,115,10,umber)
  B(130,83,14,18,white);B(132,85,10,14,red);N(136,89,'2',white)
  const a=open?119:106,b=open?23:49
  for(let i=0;i<2;i++)L(i?0x838951:0x48523d,101+i,106,a+i,b+26,a-4+i,b+14,a+1+i,b)
  F(0x556844,a,b+12,a-17,b+8,a-24,b-3,a-11,b-3,a-4,b+3)
  F(0xa6b05e,a,b+12,a-17,b+7,a-24,b-3,a-10,b+4)
  F(0x606d43,a-1,b+8,a+8,b-8,a+24,b-11,a+22,b+2,a+11,b+7)
  F(0x9db052,a,b+7,a+9,b-8,a+24,b-11,a+7,b+2)
  if(open){
   O(a+21,b-3,3,4,0x93c6c4);B(a+21,b-6,2,2,white)
   O(a-22,b+9,2,3,0x8fb5b5);B(a-22,b+8,1,1,white)
  }
 }
 if(i===10){
  sheet(34,6,132,130,0xffce79)
  Q(39,11,122,119,mar,brass,pale,umber)
  for(let a of [43,155])for(let b of [15,126])O(a,b,3,3,red)
  T(68,24,'任用书',mar,7)
  L(umber,65,44,136,44);N(62,50,'19  /  86     NO.  048',txt)
  for(let j=0;j<4;j++){B(54,63+j*9,91,1,0xc67f4d);if(j>0)scratch(69,58+j*9,64,txt,3)}
  B(58,99,80,1,umber);T(53,105,'签收',umber)
  if(open){
   for(let j=0;j<28;j++){
    let x=ri(89,105),a=ri(98,123)
    L(pick([0x948082,0x756674,0x967960,0x575060]),x,a,x+ri(14,29),a-6)
   }
   T(107,99,'满',white)
  }
  seal(140,108,14,red)
  const u=open?158:111,v=open?123:116
  F(ink1,u,v,u+8,v-15,u+30,v-52,u+36,v-46,u+10,v-8)
  F(0xe97035,u+6,v-9,u+30,v-51,u+35,v-47,u+10,v-8)
  L(brass,u+7,v-13,u+31,v-49)
  F(0xffb573,u+2,v-4,u+6,v-11,u+10,v-8)
 }
 if(i===11){
  for(let j=0;j<2;j++){
   let x=j?open?96:116:open?28:14,y=j?open?31:47:open?31:18
   const q=j?0xb18673:0xc5956e
   sheet(x,y,69,89,q)
   Q(x+4,y+4,61,81,mar,sand,0xe6b07d,umber)
   B(x+7,y+9,55,11,0x855357);N(x+13,y+12,j?'07 / 1979':' 19  79',white)
   N(x+15,y+76,'NO. 018',mar)
   let u=x+33,v=y+44
   O(u,v+7,13,20,mar);O(u,v+6,11,19,0xa8736a)
   O(u,v,15,19,txt);O(u,v-2,14,16,gray);O(u,v-5,13,11,0x806b76)
   L(silver,u-11,v-4,u-4,v-10,u+4,v-10,u+11,v-4)
   L(0xb99c8a,u-11,v+6,u+10,v+6);O(u,v+9,9,6,0x553c55)
   if(j)L(sand,u-10,v-13,u-6,v-21,u+3,v-22,u+9,v-17)
   if(open){
    O(u-3,v+15,5,5,0x503744);O(u+1,v+1,6,5,0x513744)
    for(let a=0;a<5;a++)O(u-4+a*3,v-5,1,a%2?2:1,0x523644)
   }
   for(let k=0;k<12;k++){
    const a=j?x:x+67,b=y+3+k*7
    F(open?mar:0x672031,a,b,a+(j?4:-4),b+2,a,b+5)
   }
  }
 }
}
