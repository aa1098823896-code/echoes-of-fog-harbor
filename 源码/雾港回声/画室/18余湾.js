// 余湾。在露天盐滩上看日光，在蜡烛铺辨暗影，最后让总机接回第一晚的屋子。
function saltHeap(x,y,r,c=0xf5d6c1){
 let h=R(r*.92)
 oval(x,y,r,4,0x5d4465)
 poly(c,x-r,y,x-4,y-h,x+5,y-h+1,x+r,y)
 poly(mix(c,0x614d83,.48),x-r,y,x-3,y-h,x+1,y-h,x+7,y)
 for(let i=0;i<r*2;i++){
  let a=ri(0,h),u=x+ri(-r+1,r-1)
  if(abs(u-x)+a<h)box(u,y-a,ri(1,2),1,u>x?0xffefdd:0xb09298)
 }
}
function saltPattern(s){
 let {m,t}=s
 horizon(0,0,250,116,m,t,2)
 let day=daylight(m/60,s.d)
 for(let j=0;j<66;j++){
  let a=R(102-j*.2),b=R(6+j*1.13),c=mix(0x594975,0x92aac2,day.day-j*.004)
  box(0,j+86,250,1,mix(c,0xff966f,day.warm*ri(2,7)*.11))
  for(let k=0;k<6;k++){let u=ri(0,249)+R(2*sin(j+t));box(u,86+j,ri(5,21),1,mix(c,0xffb774,.4))}
  for(let i=-17;i<22;i++){
   let u=a+i*b
   box(u,86+j,2+R(j*.04),1,0xbc7955);box(u,85+j,2,1,0xffcd8b)
  }
 }
 for(let y of [88,93,105,129,148]){box(0,y,250,y>119?4:2,0x855358);box(0,y,250,1,0xe5966b)}
 for(let j=0;j<10;j++){let a=41+j*14;box(a,83,2,7,0x854848);box(a-1,84,4,1,copper)}
 shortCord(12,47,219,41,18,0x493552)
 box(8,30,4,84,0x663b46);box(216,18,4,103,0x623547)
 for(let j=0;j<8;j++){
  let a=35+j*22,b=R(45-j+18*sin((a-12)/207*PI))
  poly(j%2?0xf9ba54:0xb83437,a,b,a+6,b+1,a+8+R(3*sin(t+j)),b+9)
 }
}
makeSet(44,[0x83556b,0x985649,0x594463,0],[34,25,0xffb075],[1,1,248,141,1],[[163,119],[42,107],[216,120],[99,130]],
 [[135,-1,'shovel'],[82,1,'raise'],[174,1,'look'],[119,-1,'dip']],
 [[16,43,141,25,'风绳','绳子每隔一段打个结。旗子都吹跑了，还能摸着结走到厨房。'],[163,106,79,49,'盐堆','谢鲤用手从里面挖了一条隧道。正午过后几分钟，能从这头看见另一面亮起来。'],[2,120,68,39,'草筐','两顶帽子挨在一处晾干，小的那顶已经干了。']],
 s=>{
  saltPattern(s)
  saltHeap(20,114,29);saltHeap(68,109,13)
  saltHeap(183,119,25);saltHeap(231,111,35)
  for(let i=0;i<4;i++)doveAt(54+mod(i*43+s.t*7,211),37+R(5*cos(i+s.t)+i*2),s.t+i,2,true)
  heavy(37,120,51,74,1,0x53273d);line(29,116,44,121,ink)
  for(let i=0;i<6;i++)box(29+3*i,116+i,1,6,ink)
  bentFence(231,136)
 },s=>{
  box(0,147,250,29,0x61384b)
  for(let i=0;i<4;i++)box(0,148+i*7,250,2,0xb0694f)
  for(let k=0;k<160;k++)box(ri(0,249),ri(148,172),ri(1,7),1,pick([0x895653,0xa66f57,0x483351]))
  saltHeap(215,152,39,0xfacfb1);saltHeap(175,156,21,0xebc79c)
  for(let a of [14,54]){
   riceTub(a,157,16,0x9d5c41)
   let r=a===54?8:12
   oval(a,133,r+7,4,0xb56831);oval(a,129,r,r-4,a===54?0xf5c258:0xcf893d);box(a-r,130,2*r,3,0x803038)
  }
  if(s.cast[0]?.post==='shovel')for(let j=0;j<12;j++){
    let a=mod(s.t*.9+j*.03,1)
    box(117-R(a*38),132-R(a*(75-83*a)),2,1,0xffebd7)
  }
 })
function bentFence(x,y){
 for(let a of [-5,5]){box(x+a,y-36,3,37,0x3f2333);box(x+a+1,y-35,1,30,copper)}
 for(let i=0;i<3;i++){line(x-8,y-33+i*9,x+10,y-34+i*9,ink);box(x-9,y-33+i*9,15,1,0x814242)}
}
function flameStick(x,y,n,c,t,k=1){
 box(x-3,y-n,7,n,0x3b1c2a);box(x-2,y-n,5,n-1,c);box(x-2,y-n,1,n-1,0xffc977)
 box(x-1,y-n-3,2,4,0x492633)
 if(k){
  let b=y-n-6,u=x+R(sin(t*4+x)*.77)
  oval(x,b+1,2,4,0xff661d);poly(0xffba28,x-2,b+2,u,b-5,x+2,b+3);box(x-1,b,2,4,0xfff8c0)
  spotlight(x,b,19,22,0xff731d,.34+.045*sin(t*3+x))
 }
}
function waxRack(x,y,w,h,t,n=3){
 panel(x,y,w,h,0x1b1224,0xb96b4e,0x382136,0x1f1021)
 let m=floor((h-3)/n)
 for(let j=1;j<=n;j++){
  let b=y+j*m
  box(x,b,w,4,0x71353c);box(x,b,w,1,0xd66b39)
  for(let a=x+6;a<=x+w-5;a+=9)flameStick(a,b,ri(7,m-13),pick([0xdaa980,0xe16531,0xaf303c,0xe39f54]),t+j,mod(a+5*j,7)<2)
 }
}
makeSet(45,[0x491d32,0x6d3437,0x492037,1],[112,72,0xfe7722],null,[[101,111],[55,87],[207,92],[168,119]],
 [[123,-1,'dip'],[148,1,'lift'],[83,-1,'stitch'],[117,-1,'hush']],
 [[62,22,105,65,'镂空灯','两张薄板间隔着一根头发。抽出来，墙上两个小人就会碰头。'],[174,11,73,42,'新烛','标着十九岁的空盒里，放着一支短到几乎看不见的蜡烛。'],[4,122,50,29,'烛泪','碎蜡全铲进一只深盘。盘底压着一个不会漏水的小碗。']],
 s=>{
  waxRack(-3,4,61,100,s.t);waxRack(174,8,79,91,s.t)
  panel(64,22,104,64,ink,0x94403a,0x742333,0x401f2b)
  box(67,26,98,57,0xbb623b)
  spotlight(111,48,52,43,0xffb257,.8)
  let wander=R(3*sin(s.t)-6*ramp(cos(s.t*.57),.85,1))
  for(let j=0;j<(s.response===0?1:2);j++){
   let x=102+j*23+(j?1:-1)*wander
   oval(x,49,7,8,0x923335);oval(x+(j?5:-5),43,4,4,0x983134)
   poly(0x943236,x-4,55,x+5,55,x+11,78,x-12,78)
  }
  shortCord(31,3,223,6,18,0x69343b);redLantern(70,43,10,s.t,1)
  redLantern(159,26,8,s.t+.4,1)
  tableAt(0,106,67);tableAt(185,101,74)
  for(let i=0;i<5;i++)flameStick(196+i*12,102,14+i%3*4,0xc33230,s.t,i%2)
 },s=>{
  tableAt(36,120,165,52,0x954235)
  box(46,127,145,36,0x672338)
  for(let i=0;i<17;i++)flameStick(48+9*i,155,ri(13,22),pick([0xffd280,0xbc3030,0xe36734]),s.t,i%5===2)
  for(let i=0;i<5;i++)flameStick(141+10*i,119,13+(i%3)*4,i%2?0xac253a:0xffa55c,s.t,i===1)
  oval(94,118,15,5,0x2d1223);oval(94,115,14,4,0x8b5236);oval(94,114,13,3,0xffcc7c)
  oval(30,141,27,7,0x8f513b);oval(30,139,25,5,0xdb9450)
  for(let a of [15,31,44,211,225,244])flameStick(a,143,ri(14,42),0xb5232e,s.t*.71,true)
 })
function porthole(x,y,r,m,t,k=0){
 oval(x,y,r+3,r+3,ink);oval(x,y,r+2,r+2,0xa75738);oval(x,y,r,r,0xc38049)
 oval(x,y,r-3,r-3,0x3d2035)
 let L=daylight(m/60,airDay)
 let v=R(y+r*.21+sin(t*.53+k)*(2+L.rain)+3-6*L.tide)
 for(let j=-r+5;j<=r-5;j++){
  let w=R(Math.sqrt((r-4)**2-j*j)),a=j+y,b=a<v?mix(0x323054,0x8199b0,L.day):mix(0x272447,0x465c7c,L.day)
  box(x-w,a,2*w+1,1,mix(mix(b,a<v?0xfa7a43:0x8b4a68,(a<v?.26:.15)+L.warm*.56),0xa1adbf,L.fog*.4+L.rain*.17))
  if(a>=v){let h=R((w-4)*sin(j*3+t*.89))
   box(x+h-2,a,ri(1,5),1,mix(0xd6683b,0xffcb82,L.day))
  }else if(j<-12)box(x-R(w*.4),a,w,1,0xc69ea1)
 }
 for(let i=0;i<8;i++){
  let a=x+R((r-1)*sin(i*PI/4)),b=y+R((r-1)*cos(i*PI/4))
  oval(a,b,1,1,0x42233e);p(a,b-1,0xe8c89a)
 }
}
function mealBell(x,y,c){
 oval(x,y,9,3,ink);oval(x,y-2,8,3,0x985245)
 oval(x,y-5,7,6,c);box(x-8,y-4,17,2,c);box(x-2,y-13,4,4,copper)
 p(x-3,y-8,cream)
}
makeSet(46,[0x65404d,0x6e4256,0x593851,3],[167,21,0xffab5e],null,[[75,109],[196,89],[112,120],[36,117]],
 [[107,-1,'serve'],[142,1,'slice'],[183,1,'pour'],[89,1,'dip']],
 [[4,11,57,55,'舷窗','有一条鱼每到开饭的点就会游过来。今天它在水下绕了两圈。'],[172,14,75,58,'手写菜单','葱字写了又描，最后用铅笔打上一个问号。'],[9,85,43,43,'筷笼','只要有人拿走一双筷子，南舟就往旁边的笼子里放一双新的。']],
 s=>{
  pipe(0,5,250,5,0x93534a)
  for(let i=0;i<3;i++)porthole(31+54*i,39,23,s.m,s.t,i)
  blackboardAt(172,15,75,57,'要加葱吗')
  for(let i=0;i<4;i++){
   let a=18+i*9
   box(a,64,1,12,0xda9d71);oval(a,74,4,5,i%2?0x934432:0xbc7460)
  }
  box(0,67,166,3,0x4f2637)
  box(0,88,250,4,0x4c2031);box(0,88,250,1,0xd3906b)
  for(let i=0;i<6;i++)phial(171+i*12,88,[0x78455b,0x994834,0xa26231][i%3],ri(10,16))
  tableAt(0,109,92,46);tableAt(161,111,91,45)
  kitchenBowl(52,109,4);kitchenBowl(74,109,3);stewPot(222,91,s.t,18)
  box(3,83,31,22,0x513044);box(6,84,25,5,0xf19c40)
  lampRail(58,8,54,0xffdd98)
 },s=>{
  tableAt(0,128,250,47,0xca693b)
  for(let i=0;i<4;i++){
   let x=86+28*i;mealBell(x,127,[0xec3424,0xffe5bf,0xffab2a,0x5b85d9][i])
   box(x-7,142,14,13,0x5d2a3f);signage(x-6,143,['肉','饭','糕','汤'][i],putty)
  }
  for(let i=0;i<2;i++){
   let x=18+i*21
   box(x-7,108,17,20,0x843d3d);box(x-8,110,19,4,0xcd7039)
   for(let j=0;j<8;j++)line(x-5+j*2,109,x+3*j-8,ri(87,99),pick([putty,0xcd792c,0x823b27]))
  }
  stewPot(215,108,s.t+.9,20)
  box(0,159,250,17,0x432237);box(0,159,250,1,0xcf6847)
  for(let i=0;i<12;i++)box(i*22,164,16,3,0x22172a)
 })
function exchangePanel(x,y,w,h,t,k=0){
 panel(x,y,w,h,ink,0xcc7c45,0x653543,0x3b1f31)
 box(x+3,y+4,w-6,h-9,0x34213a)
 for(let j=0;j<floor((h-10)/10);j++){
  let b=y+10+j*10
  for(let i=0;i<floor((w-7)/8);i++){
   let a=x+8+i*8,lit=mod(floor(t*.73)+3*i+j*17+k,19)<2
   oval(a,b,3,3,0x865043);oval(a,b,2,2,lit?0xf78d31:0x180f1b)
   if(lit){p(a-1,b-1,putty);spotlight(a,b,5,5,0xff8132,.47)}
  }
  box(x+6,b+4,w-12,1,0x593340)
 }
}
function exchangePlug(x,y,u,v,f,c){
 let a=min(x,u),b=max(x,u)
 for(let j=0;j<2;j++)shortCord(a,(x===a?y:v)+j,b,(x===a?v:y)+j,f,j?0x4b182e:c)
 for(let [a,b] of [[x,y],[u,v]]){oval(a,b,3,3,0x251024);oval(a,b,2,2,c);p(a,b-1,0xffd297)}
}
makeSet(47,[0x542638,0x7b3234,0x582c44,0],[125,46,0xffb054],[82,9,89,67,2],[[117,115],[22,86],[186,95],[59,112]],
 [[101,1,'dial'],[77,-1,'tap'],[164,1,'sort'],[137,-1,'call']],
 [[10,36,61,52,'红线','比你手里的旧一些。护套外面扎着一根褪到发白的红线，线头烧过。'],[135,34,36,44,'电话亭','外面是余湾仅剩的一间公用电话亭。门没有关。有人在玻璃上画了两下。'],[178,105,66,56,'两把椅子','一把椅背磨得很平，一把还留着细细的木刺。两把都垫着一张折起来的旧报纸。']],
 s=>{
  for(let j=0;j<2;j++){
   let a=j?174:2
   exchangePanel(a,13,75,80,s.t,j*3)
   lampRail(a+8,7,57,0xffb967)
   for(let i=0;i<4;i++)exchangePlug(a+8+8*i,33+10*i,a+64-8*i,73-i*10,22+i*3,[0x486ac9,0xfb432f,0xf49627,0xa43a4e][i])
   lowCabinet(a,92,75,45,0x783742)
  }
  box(140,39,24,37,0x37192e);box(143,42,18,34,0xb4472a);box(145,50,14,23,0x473445);box(146,45,13,3,putty)
  if(s.m>1020){box(146,51,11,15,0xf7a055);spotlight(151,50,26,28,0xff7432,.4)}
  box(145,68,16,2,0x803543)
  ceilingLight(127,21,0xcc5129,true)
  panel(81,80,91,30,ink,0xa56646,0x402337,wood)
  for(let i=0;i<9;i++){let a=89+9*i,b=92
   box(a-2,b-6,5,14,ink);box(a-2,b+(i%2?0:-5),5,5,0xdc7342);p(a,b-6,putty)}
  box(0,0,250,4,ink)
 },s=>{
  tableAt(63,114,113,44)
  paperStack(146,113,22,3);booksAt(73,113,5)
  box(66,126,106,15,0x55253b);for(let j=0;j<12;j++)box(70+j*8,127,4,9,0x341c2f)
  chairAt(181,143,0x954537,33);chairAt(218,139,0x854332,29)
  box(181,139,23,4,0xddbc83);box(218,135,21,3,0xffbe80)
  for(let j=0;j<3;j++)exchangePlug(13+8*j,84,51+10*j,90,37+16*j,[0xc43c2b,0xbb7744,0x4868a8][j])
  box(0,162,250,11,0x2b172c);box(0,162,250,1,0xd67a4c)
 })

