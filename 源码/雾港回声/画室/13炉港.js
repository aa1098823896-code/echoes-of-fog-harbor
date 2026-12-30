// 炉港。三种光照分别来自炉口、焊火和水面的反射。
function flareSparks(x,y,t,n,c=0xffba4e,hot=1){
 for(let j=0;j<n;j++){
  let k=mod(t*(.6+.4*sin(j))+j*3.141,1),a=R(32*sin(j*7.3)*k),b=R(-65*(.4+.6*abs(cos(j)))*k+67*k*k)
  if(k<hot)line(x+a,y+b,x+a+R(a*.1),y+b+R((k-.5)*5),j%3?c:0xffeba8)
 }
 spotlight(x,y,41,40,c,hot*(.16+.09*sin(5*t)))
}
function coalPile(x,y,r,c=0x362136){
 for(let i=0;i<r*2;i++){
  let u=ri(-r,r),b=y-ri(1,R((r-abs(u))*.6)+2)
  oval(x+u,b,ri(2,6),ri(2,4),mix(c,ink,rng()*.43));box(x+u-1,b-3,ri(1,5),1,mix(c,0xea976f,.2))
 }
}
function forgeMouth(x,y,t){
 panel(x-42,y-58,86,94,0x271527,0x925448,0x482436,ink)
 for(let i=0;i<6;i++){
  let w=37-3*i;box(x-w,y-66+i*6,2*w,5,0x6c3540)
  for(let j=0;j<4;j++)box(x-w+7+14*j,y-65+i*6,9,1,0xaf4f35)
 }
 oval(x,y-1,32,38,0x251123);box(x-32,y+2,65,31,0x2a1422)
 oval(x,y-1,29,34,0x822737);oval(x,y,26,31,0xb92d27)
 box(x-26,y,53,23,0xea351a)
 for(let i=-25;i<26;i++){
  let a=R(10+8*sin(t*5+i*.57)+3*sin(i*1.3+t*6)+10*cos(i*.087))
  box(x+i,y+14-a,1,a+9,0xff802b);box(x+i,y+22-a*.7,1,a*.7,0xffc73c)
  box(x+i,y+22-a*.38,1,a*.38,0xffec83)
 }
 for(let i=0;i<8;i++)box(x-24+i*7,y+18,3,12,0x451832)
 box(x-37,y+23,76,9,0x3f1d2c);box(x-36,y+23,73,2,0xff8326)
 spotlight(x,y+12,76,69,0xff661e,.48+.13*sin(t*4))
}
function chainLine(x,y,v,c=0xce8260){
 for(let j=y;j<v;j+=7){box(x-2,j,4,6,ink);box(x-1,j,3,5,c);box(x,j+1,1,3,ink);box(x,j+4,1,4,c)}
}
makeSet(24,[0x552534,0x712f2f,0x4a2230,1],[67,76,0xff7924],null,[[121,110],[215,75],[39,130],[192,112]],
 [[124,-1,'shovel'],[181,1,'knock'],[89,1,'lift'],[149,-1,'drink']],
 [[19,37,73,69,'炉口','炉砖凿了两个窝。下班时有人在这里温自己的饭盒。'],[174,3,31,48,'吊链','有一节链子被红线扎住了。俞岸的小孩说，这一节拿来当秋千正好。'],[3,130,44,30,'黑砂','表面结了一层薄壳，上面清清楚楚有一只鞋跟，不像是人的脚踩上去的。']],
 s=>{
  pipe(0,9,250,9,0xb54c30);pipe(153,0,153,102,0xa56243);pipe(237,0,237,115,0x873a42)
  forgeMouth(54,74,s.t)
  for(let x of [9,116,183,196])chainLine(x,0,x<150?61:43)
  box(178,42,25,4,ink);box(178,42,24,1,0xfda357);box(181,33,4,1,0xf33727)
  dialArt(221,38,15,-.32+.16*sin(s.t*.4),0xe89258)
  box(205,74,42,6,ink);box(205,73,43,1,amber)
  tableAt(163,105,89,42,0x793c38,0x693440)
  for(let i=0;i<6;i++){
   let a=170+i*14
   box(a,95,12,10,ink);oval(a+6,94,6,2,0xb74734);p(a+5,94,cream)
  }
  for(let i=0;i<21;i++){
   let x=32+i*2+R(4*sin(s.t+i)),y=90-R(mod(i*5+s.t*(7+i*.83),78))
   box(x,y,1,2,i%3?0xffae4a:cream)
  }
  if(s.cast[0]?.post==='knock')flareSparks(195,99,s.t,21,0xff9e3d)
 },s=>{
  coalPile(22,154,44);coalPile(211,159,43)
  box(51,124,91,6,0x2b182e);box(54,122,89,4,0xa3472e);box(56,123,83,1,0xff932f)
  for(let j=0;j<8;j++){
   let x=55+10*j;panel(x,128,10,26,ink,0x974137,0x572537,0x331d2d)
   oval(x+5,132,2,2,0xbb5038)
  }
  for(let j=0;j<5;j++){let x=62+17*j;oval(x,120,7,4,ink);oval(x,119,6,2,0xff8f2b);box(x-3,119,4,1,cream)}
  flareSparks(94,119,s.t*.89,26,0xff9135,.89)
 })
function hullArt(x,y,n,t){
 const w=n
 poly(ink,x-11,y-3,x+w+9,y-3,x+w-19,y+36,x+15,y+36)
 poly(0x763244,x-7,y+1,x+w+5,y,x+w-20,y+32,x+16,y+33)
 poly(0xb64c36,x-7,y+1,x+w+5,y,x+w-3,y+10,x+1,y+10)
 for(let j=0;j<4;j++){let a=x+j*5,b=y+3+7*j;box(a,b,w-10*j,2,0x50263a);for(let k=0;k<7;k++)p(a+4+17*k,b-1,0xe5996a)}
 for(let i=0;i<4;i++){let u=x+25+31*i
  oval(u,y-6,10,10,ink);oval(u,y-6,8,8,0xb24a2c);oval(u,y-6,6,6,0x264058);box(u-4,y-10,5,1,0x8fb5cc)}
}
makeSet(25,[0x493c58,0x6c4e60,0x443245,4],[123,85,0x658def],[1,6,248,94,6],[[50,105],[175,106],[128,57],[205,142]],
 [[111,1,'repair'],[145,-1,'knock'],[79,-1,'read'],[169,1,'wheel']],
 [[72,34,110,20,'船号','上次下水时还没有名字。船舷上有两块油漆，盖住了一句骂人的话。'],[16,38,31,32,'滑轮','轮外边套着一圈废皮带。有人怕吵醒岸上看门的老人。'],[192,82,25,29,'焊帽','镜片上留着一枚清楚的指纹。透过这里看光，像透过落了一层灰的月亮。']],
 s=>{
  for(let a of [0,202])steelSpar(a,0,144,0x544359)
  box(3,11,243,6,ink);box(2,11,246,1,copper)
  for(let j=0;j<3;j++){let x=18+j*66;line(x+24,18,x,50,0x503646);line(x+24,18,x+55,50,0x503646)}
  chainLine(31,16,55);gearWheel(31,54,11,s.t*.29,0xa27451)
  panel(54,33,142,52,ink,0xb33e34,0x6d6175,0x483955)
  box(56,37,138,16,0x974337);signage(108,40,'无 名',0xfbaa64,3)
  hullArt(50,69,148,s.t)
  for(let x of [67,177]){box(x,104,11,22,ink);box(x-9,119,29,6,0x674041)}
  box(60,92,127,2,0xf0152c)
  for(let i=0;i<12;i++)box(65+i*10,91,4,3,0x95393b)
  toolChest(4,101,48,33);toolChest(197,94,43,39)
  panel(195,87,17,21,ink,0x866744,0x473645,plum);box(199,91,10,5,0x879098)
  let f=sin(s.m*7)
  if(s.cast[0]?.post==='repair'){flareSparks(130,104,s.t*1.3,34,0x9ad2ff);spotlight(130,104,43,62,0x74acf9,ui.dim?.25:.4+.19*f)}
  shortCord(137,18,236,29,16,ink);gearWheel(191,85,9,0,0xb04536)
 },s=>{
  for(let i=0;i<6;i++)shortCord(23+i,126,182+i,125,20+i*2,0x291a2d)
  gearWheel(8,147,25,s.t*.12,0x604459);gearWheel(49,155,16,-s.t*.13,0x725465)
  box(156,156,99,18,0x3f2a40);box(156,154,96,4,copper)
  for(let i=0;i<6;i++){let x=166+i*14;oval(x,154,6,5,ink);oval(x,153,4,3,0x7a4054)}
  phial(229,151,0xbd5032,24)
 })
function drawHoist(x,y,w,t){
 let u=x+R(w*(.5+.30*sin(t*.06))),b=R(20+10*cos(t*.23))
 box(x,y,w,6,0x6f3646);box(x,y,w,1,0xd06740);box(x,y+16,w,3,0x8f4032)
 for(let i=x;i<x+w-14;i+=14){line(i,y+5,i+7,y+15,0x733643);line(i+7,y+15,i+14,y+4,0x733543)}
 box(u,y+12,14,10,ink);box(u+1,y+14,12,6,copper)
 for(let i of [0,1,6,7])line(u+3+i,y+19,u+3+i,y+19+b,0x432439)
 box(u,y+b+17,14,7,ink);box(u+1,y+b+18,12,4,0xe17737)
 path(0x432239,u+7,y+b+23,u+7,y+b+29,u+14,y+b+31,u+18,y+b+27)
 const edge=u+9,low=y+b+24
 for(let j=0;j<15;j++){
  let z=low-R(3*sin(j*.4-t*4)*j/15)
  box(edge+j,z,1,3-floor(j/8),0xdd2334);p(edge+j,z,0xff773b)
 }
}
makeSet(26,[0x504066,0x85494a,0x3d3550,0],[147,16,0xffc15d],[0,0,249,117,5],[[191,116],[87,60],[43,98],[158,93]],
 [[143,1,'wheel'],[94,-1,'stamp'],[159,-1,'scope'],[81,1,'call']],
 [[54,13,146,58,'吊臂','铁钩上绑了一条很小的红带。司机靠它分辨海风的方向。'],[8,89,34,29,'红色按钮','边缘有个冰凉的缺口。抽屉钥匙只有抵在这里才能拔出来。'],[177,127,55,25,'一圈绳子','从吊车顶端垂到老屋阁楼，需要八个这样的圈。']],
 s=>{
  windowTo(1,3,248,111)
  drawHoist(15,14,206,s.t)
  for(let j=0;j<8;j++){
   let a=j*34,b=85+R(8*sin(j))
   for(let k=0;k<3;k++){box(a,b+k*10,31,9,pick([0xa63139,0xdb6735,0x3b4f74,0x71475b]));for(let z=3;z<31;z+=5)box(a+z,b+k*10,1,8,0x683848)}
  }
  windowTo()
  for(let a of [4,62,183,236])steelSpar(a,0,122,0x914933)
  box(0,4,250,7,0x402342);box(0,0,250,6,0xe77b3d)
  lampRail(124,6,41,0xffca7a)
  shortCord(12,2,103,6,17,ink)
  panel(0,65,84,68,ink,0xf5a15c,0x8b523e,0x52273a)
  for(let j=0;j<3;j++)dialArt(15+j*25,79,10,s.t*.21+j,putty)
  for(let j=0;j<10;j++){box(5+j*7,94,6,9,ink);box(6+j*7,95,4,4,j%3?0xe79c51:0xdc3123)}
  box(18,110,47,3,plum);box(19,110,11,2,putty)
  tableAt(161,111,79);gearWheel(165,91,14,s.t*.22,0x804539)
  leverAt(199,112,0,.83);leverAt(219,112,1,-.24)
 },s=>{
  for(let i=0;i<7;i++){oval(205,147-i*2,25,6,0xa86442);oval(205,146-i*2,19,4,0x4b283b)}
  box(0,153,250,20,0x24182e);box(0,152,250,3,0x975139)
  for(let j=0;j<21;j++)poly(j%2?0x2b1e31:0xd27638,j*13,159,j*13+12,159,j*13+3,172,j*13-9,172)
 })
makeSet(27,[0x784740,0x884039,0x604150,4],[167,40,0xffc373],[4,11,96,62,4],[[62,111],[150,79],[198,123],[97,127]],
 [[126,1,'serve'],[78,-1,'dip'],[154,1,'pour'],[112,-1,'write']],
 [[109,12,84,50,'菜单板','活页上写着一行小字，饱了再走。字经常会被菜单盖住。'],[29,66,33,34,'短柄勺','一把勺子前端凿成了两半，左边深，右边浅。'],[217,108,31,32,'搪瓷桶','锅盖上画着四十七道平行的白线。最底下一笔画歪了。']],
 s=>{
  blackboardAt(111,12,81,50,'饱了再走')
  pipe(198,0,198,108,0xb86a4b);rack(202,13,54,64,3,0x93483e,2)
  ceilingLight(61,17,0x9f3034,true);ceilingLight(151,9,0xbb4a35,true)
  redLantern(28,39,9,s.t,2)
  tableAt(1,105,107,40);tableAt(141,104,112,42)
  for(let i=0;i<4;i++)kitchenBowl(164+i*19,103,3+i%3)
  for(let i=0;i<6;i++)kitchenBowl(6+i*16,104,i%2?4:2)
  heavy(43,78,61,101,1,putty);oval(43,78,5,5,copper)
  box(110,67,91,4,wood)
  for(let x of [118,132,154,169,190]){box(x,69,1,11,amber);oval(x,83,4,5,0xe3b876)}
 },s=>{
  tableAt(20,132,239,47,0xb7664a,0x71354a)
  for(let i=0;i<4;i++)stewPot(49+i*48,110,s.t*.6+i,20)
  box(21,139,230,41,0x613044);box(21,139,229,4,copper)
  for(let i=0;i<4;i++){
   let x=29+i*48
   panel(x,146,40,20,ink,0xffc676,0xf8cd85,wood)
   signage(x+7,150,['杂粮','煎鱼','肉羹','例汤'][i],0x632133,3)
  }
  box(6,121,8,51,0x331830)
 })

