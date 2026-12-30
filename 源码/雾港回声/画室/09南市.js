// 南市。两条对街的铺子共用一个檐口，雨天的汤锅更容易亮起来。
function signage(x,y,s,c,gap=0,mirror=false,alpha=1){
 for(let ch of s){
  const g=glyph(ch)
  for(let i=0;i<g.pts.length;i+=2){let u=x+(mirror?g.w-1-g.pts[i]:g.pts[i]),v=y+g.pts[i+1];if(alpha===1)p(u,v,c);else glaze(u,v,c,alpha)}
  x+=g.w+gap
 }
}
function marketFish(x,y,k=0){
 let c=[0x7790a7,0xd06e56,0x60859b][k%3]
 poly(ink,x-12,y-4,x-7,y-1,x-3,y-4,x+5,y-4,x+11,y,x+6,y+4,x-4,y+4,x-7,y+1,x-12,y+4)
 poly(c,x-11,y-3,x-6,y,x-3,y-3,x+4,y-3,x+9,y,x+4,y+3,x-3,y+3,x-7,y+1,x-11,y+3)
 box(x-3,y+2,9,1,putty);box(x-3,y,4,1,0xb6bbbd)
 box(x+4,y-2,3,3,cream);p(x+5,y-1,ink);box(x+2,y,1,2,0xa3383a)
}
function iceBox(x,y,k){
 panel(x,y,56,25,ink,0xb79980,0x694645,plum)
 box(x+2,y+2,52,14,0x42658b)
 for(let i=0;i<46;i++){
  let a=x+ri(3,48),b=y+ri(3,13)
  box(a,b,ri(2,4),ri(1,3),pick([0xbbd4d4,0xeee3bc,0x7099b4,0xaabbbd]))
 }
 marketFish(x+15,y+9,k);marketFish(x+40,y+8,k+1)
 box(x+1,y+16,54,2,0xd3915b);box(x+4,y+20,47,1,0x83544f)
 for(let j of [2,47]){box(x+j,y+17,6,7,0x422938);p(x+j+3,y+20,putty)}
}
function counterScale(x,y,t){
 box(x-8,y-4,17,5,ink);box(x-7,y-5,15,3,copper);box(x-2,y-38,5,34,ink);box(x-1,y-38,2,33,amber)
 let q=R(sin(t)*1.4)
 line(x-19,y-33-q,x+19,y-33+q,ink);line(x-20,y-34-q,x+20,y-34+q,amber)
 oval(x,y-35,3,3,copper);p(x,y-35,cream)
 for(let d of [-1,1]){
  let a=x+18*d,b=y-33+q*d
  path(putty,a-10,b+18,a,b,a+10,b+18)
  oval(a,b+19,10,3,ink);oval(a,b+18,10,2,copper);box(a-10,b+17,21,1,honey)
  if(d===1){box(a-4,b+11,7,6,plum);box(a-2,b+9,3,3,putty)}
 }
}
makeSet(8,[0x48718a,0x47647b,0x414a66,3],[120,23,0xc7eaff],[87,21,109,52,4],[[42,83],[206,119],[152,64],[64,137]],
 [[111,-1,'slice'],[172,1,'weigh'],[69,-1,'raise'],[150,-1,'clean']],
 [[21,28,35,54,'挂秤','指针卡在半斤的位置。铁钩底下垫着一双孩子的毛袜。'],[117,87,30,18,'冰凿','红线拴在把手上，另一头绕过了手腕该在的地方。'],[212,18,17,54,'红尺','没到第七块砖。最上面的刻度已经锈在墙上了。']],
 s=>{
  pipe(0,9,250,9,0xb18668);pipe(198,9,198,92,0x846b62)
  for(let j=0;j<3;j++)for(let i=0;i<18;i++){let a=14*i,b=87+j*10;box(a,b,13,9,[0x817c7c,0x789297,0x5f8394,0x578696][(i+j*5)%4]);box(a+1,b,10,1,0xa4a89f)}
  box(218,16,6,95,ink);box(218,18,5,89,0xbe4342)
  for(let i=0;i<22;i++)box(218,19+i*4,i%5?2:4,1,putty)
  for(let j=0;j<8;j++){
   let a=225+5*j
   line(a,5,a+16,78,0xb89c87);line(a,5,a-16,78,0x968580)
  }
  for(let j=0;j<3;j++){let a=16+j*23
   line(a,10,a,34+j*4,ink);path(putty,a,33+j*4,a,36+j*4,a-3,38+j*4,a-5,34+j*4)
  }
  dialArt(38,46,16,1.05,0xcad4bc);box(37,61,2,10,ink);box(32,72,7,2,putty)
  box(4,84,67,4,ink);box(5,83,66,1,0xab8770)
  tableAt(56,105,89,34,0x916158,0x5e4150);tableAt(175,112,78,28)
  counterScale(207,111,s.t*.85)
  for(let i=0;i<22;i++)box(ri(69,95),ri(96,103),ri(3,7),ri(1,4),pick([0xabc6d0,0x678faa,0xebdec4]))
  box(119,94,8,11,0x653f48);heavy(124,102,142,90,1,0xc5433c);line(121,98,131,104,cream)
  if(s.cast[0]?.post==='slice')for(let i=0;i<6;i++){
   let f=mod(s.cast[0].t/2.24+.15*i,1)
   box(95-R(f*5*i),98-R(sin(PI*f)*i*3),2,2,0xe7ebda)
  }
  lampRail(88,18,65,0xd1e4d9);triangleLight(117,20,112,68,0x98dff1,.15)
 },s=>{
  for(let j=0;j<5;j++){let x=R(142+14*j+sin(s.t+j)*4);box(x,146+j*3,ri(8,21),1,0x648396)}
  iceBox(-5,124,2);iceBox(2,149,0);iceBox(179,132,1);iceBox(189,156,0)
  box(59,139,17,24,ink);box(60,140,14,21,0x7a5147);box(64,145,7,2,ink)
  oval(153,135,14,4,plum);box(139,135,29,18,0x456481);oval(153,152,13,3,0x314264)
  oval(153,134,14,4,0x9eb2b4);oval(153,134,12,3,0x305073);box(142,140,3,9,0x7c98aa)
  box(150,133,9,1,putty)
 })
function redLantern(x,y,r,t,k=0){
 const col=[0xd5472c,0x9d2933,0xe9762d,0xaa3439][k%4]
 line(x,0,x,y,ink);x+=R(sin(t*.44+k)*.8)
 oval(x,y,r+1,r+5,ink);oval(x,y,r,r+4,col)
 oval(x-1,y,r-2,r+2,0xff7935)
 for(let j=-r;j<r+2;j+=4)box(x-r+1,y+j,r*2-2,1,mix(col,ink,.2))
 box(x-r+3,y-r-5,2*r-5,4,ink);box(x-r+3,y+r+2,r*2-5,4,ink)
 box(x-1,y+r+6,3,7,0xb7332b);box(x-2,y+r+7,5,2,amber)
 box(x-2,y-6,4,13,0xffbc56);box(x-5,y-3,10,2,0xffd478);box(x-4,y+2,8,2,0xffd478)
 spotlight(x,y,r*2,r*2,0xff7b3d,.33)
}
function kitchenBowl(x,y,n=1){
 for(let i=0;i<n;i++){
  let a=y-i*4
  box(x-4,a-1,9,2,0xd4a682);oval(x,a-5,8,4,ink);oval(x,a-6,8,4,putty)
  box(x-6,a-5,13,1,0x446491);oval(x,a-8,8,2,cream);oval(x,a-8,6,1,0xb47756)
 }
}
function stewPot(x,y,t,r=15){
 box(x-r-5,y-2,r*2+11,5,ink);box(x-r,y-3,r*2+1,16,ink)
 box(x-r+2,y+1,r*2-3,11,0x695567);box(x-r+4,y+3,3,7,0xd5a682)
 oval(x,y,r,4,putty);oval(x,y,r-2,3,0xb5432e)
 for(let j=0;j<6;j++){let u=x+R((r-5)*sin(t*.56+j));box(u,y-1+R(sin(t+j*5)),3,1,j%2?gold:0x6a7a41)}
 box(x-r+2,y+14,r*2-4,7,ink)
 for(let j=-r+5;j<r-6;j+=3){let l=R(2+2*sin(t*11+j));box(x+j,y+19-l,2,l+1,0xff6630);p(x+j,y+19,cream)}
 steamAt(x-8,y-2,t,5)
}
makeSet(9,[0x61324f,0x7e4842,0x553442,1],[65,42,0xff9b39],null,[[39,102],[197,106],[216,60],[93,144]],
 [[138,1,'serve'],[82,-1,'pour'],[181,1,'raise'],[111,-1,'clean']],
 [[40,29,27,43,'纸灯笼','灯罩里钉着几张断断续续的收据。关火以后，里面还会亮一会。'],[137,105,43,25,'老汤锅','锅沿磕出两道槽。梅子分得清哪一根筷子该搁哪一边。'],[25,151,37,22,'高低凳','底下垫了一片拆下来的门槛。坐在这里等面的人，脚能着地。']],
 s=>{
  horizon(0,8,250,108,s.m,s.t,1)
  let night=1-daylight(s.m/60,s.d).day
  for(let i=0;i<8;i++){
   let x=i*32,y=43+ri(-9,11)
   box(x,y,32,74,0x493655);box(x,y-2,34,3,ink)
   for(let j=0;j<5;j++){let a=x+3+j*6
    box(a,y+5,4,14,ri(0,2)?0x51334b:0xd5824f);box(a,y+10,4,1,0x382c46)
   }
   box(x,y+23,31,3,0xbd4938);box(x+2,y+29,28,36,0x262039)
   for(let j=0;j<8;j++)box(x+ri(1,28),y+ri(30,46),ri(1,3),1,pick([amber,0x774763,0xd56a58]))
  }
  for(let i=0;i<58;i++){let a=ri(0,249),v=ri(102,127);box(a,v,ri(1,12),1,pick([0x794457,0xf37946,0x7b5355]))}
  for(let i=0;i<25;i++){let a=mod(ri(1,250)-s.t*18,250),v=mod(ri(0,124)+s.t*108,121);line(a,v,a-2,v+6,0x807190)}
  for(let x of [14,228]){box(x-3,0,10,145,ink);box(x-1,0,6,140,0x814339);box(x,22,1,87,0xce7141)}
  box(0,0,250,13,0x241e37)
  for(let i=0;i<12;i++){
   let a=i*21,y=28+R(2*sin(i+s.t))
   box(a,0,20,y,i%4?0x9b2d34:0xcd5530);box(a,y-4,20,2,0xe59756)
   box(a+2,0,2,y-6,0x612438)
   if(i%4)signage(a+4,7,' 南市口 梅子面 夜通宵'[i],putty)
  }
  shortCord(24,37,233,31,14,ink)
  for(let j=0;j<7;j++){let x=38+j*29,y=37-j+R(14*sin((x-24)*PI/209))
   if(j!==1){box(x,y,3,5,0xffcc69);spotlight(x,y+4,9,9,amber,.37)}
  }
  redLantern(53,48,12,s.t);redLantern(215,34,10,s.t,1)
  tableAt(0,101,64,47);tableAt(177,106,78,38)
  kitchenBowl(10,101,5);jars(197,106,4)
  if(g.decisions[9]?.pick===0&&g.decisions[9].at<=timeVal(s.d,s.m)){
   box(78,29,83,14,0xc65834);signage(82,30,'穗儿免一碗',cream,3)
  }
 },s=>{
  tableAt(56,118,39,21);tableAt(5,135,212,38,0xbb6040)
  stewPot(159,114,s.t,18);stewPot(38,114,s.t*.7,13)
  kitchenBowl(113,134,5);kitchenBowl(195,134,2)
  phial(128,134,0xb8452d,17)
  for(let i=0;i<6;i++){let x=73+ri(-4,4);line(x,131,x+ri(-6,4),ri(108,114),putty)}
  box(66,119,13,15,0xa82a29);box(67,120,3,12,0xd75c34);box(66,121,13,2,amber)
  box(9,143,204,34,0x4b2736)
  for(let i=0;i<20;i++){let a=10+10*i;box(a,145,8,26,0x733538);box(a,145,1,19,0x934532)}
  for(let x of [44,151,224]){box(x-11,161,21,12,ink);oval(x,161,17,5,0x261b2a);oval(x,159,16,4,0xa73e2d);box(x-10,157,16,1,0xe97a38)}
 })


function smallBird(x,y,t,k){
 const a=sin(t*.54+k*.89),d=a>-.25?1:-1,h=y-R(max(0,sin(t*2.2+k)-.8)*12),c=[0x281f38,0x47263e,0xab5132,0x282340][k%4]
 box(x-2,h-3,4,3,copper)
 poly(c,x-d*4,h-7,x-d*10,h-2,x-d*4,h-3,x+d*1,h-4)
 oval(x,h-5,5,3,c);oval(x+d*3,h-9+R(a),3,3,c);box(x+d*7-1,h-9+R(a),3,2,gold)
 p(x+d*4,h-10+R(a),cream);box(x-3,h-6,5,1,k%2?0x9b7161:0x665878)
 if(a<-.8){line(x,h-4,x-7,h-10,c);box(x-7,h-12,4,4,c)}
}
function bambooCage(x,y,t,k){
 line(x,0,x,y-21,ink);box(x-3,y-24,7,4,copper)
 oval(x,y-6,16,16,ink);box(x-16,y-6,33,25,ink);oval(x,y-6,14,14,0x553b42);box(x-14,y-5,29,23,0x54383a)
 box(x-14,y+10,29,2,amber);smallBird(x+R(3*sin(t)),y+10,t,k)
 for(let j=-3;j<=3;j++){let a=x+j*4,b=y-20+j*j
   line(a,b,a,y+16,mix(0xb47641,ink,j%2?.15:.46));line(x+j*2,y-21,a,b,0xd59352)
 }
 for(let b of [-5,16,19]){box(x-17,y+b,35,2,0x703132);box(x-16,y+b,33,1,0xdb9350)}
 box(x+10,y,6,10,[0xe8382b,putty,0xf4ad2c,0x5594b4][k]);p(x+12,y+1,ink)
}
function floweringPot(x,y,h,k=0){
 const c=[0x9e413d,0x608087,0x73506d,0xbf6952][k%4],b=y-h
 box(x-7,y-3,15,4,ink);box(x-8,y-13,17,11,c);box(x-10,y-14,21,4,ink)
 box(x-9,y-15,19,3,mix(c,putty,.38));box(x-5,y-10,2,7,mix(c,amber,.49))
 for(let j=-3;j<=3;j++){
  let a=x+j*3+ri(-3,2),v=b+ri(-7,6)
  line(x,y-15,a,v,0x465638)
  oval(a,v+3,ri(2,5),ri(3,6),pick([0x335958,0x53714e,0x879655,0x46716a]))
  if(j%2){let sun=pick([0xd75741,0xd3828f,0xeea960,0xffcb74,0xc9383e])
   oval(a,v,4,3,sun);oval(a,v,3,4,sun);box(a-1,v-1,3,2,0xffde84);p(a+1,v+2,0x8d2937)
  }
 }
}
makeSet(10,[0x506876,0x90524a,0x674047,0],[165,51,0xffbd6a],[10,7,231,92,7],[[37,65],[192,134],[207,69],[84,139]],
 [[115,-1,'pluck'],[149,1,'pour'],[171,1,'raise'],[71,-1,'listen']],
 [[50,7,38,45,'白签竹笼','右边的笼门可以从里面顶开。它每次进食都把门敞开一条缝。'],[174,110,31,20,'小碟子','鱼尾巴不见了，木栏杆上沾着一团灰毛。'],[14,110,34,42,'倒春寒','黄花的根部捂了一圈旧报纸，纸上预报今天会下雪。']],
 s=>{
  for(let a=0;a<250;a+=34){line(a,2,a+25,28,wood);line(a+1,2,a+26,28,0x734551)}
  box(0,2,250,4,ink);box(0,5,250,2,0x9c6155)
  shortCord(2,15,247,11,12,ink)
  for(let j=0;j<4;j++)bambooCage([26,69,163,211][j],[37,30,34,27][j],s.t*.35+j,j)
  for(let x of [0,237])for(let y=4;y<70;y+=4){let a=x+ri(-3,12);oval(a,y,5,3,pick([0x3e6454,0x59764c,0x858842]));p(a,y,putty)}
  tableAt(1,95,97,44);tableAt(181,88,66,56)
  for(let i=0;i<4;i++)floweringPot(12+i*22,95,ri(18,25),i)
  floweringPot(227,88,23,2);floweringPot(191,88,20,1)
  tableAt(153,124,65,19,0xa8785e)
  smallBird(90,104,s.t*.52,0)
  for(let j=0;j<25;j++)box(ri(34,215),ri(135,168),ri(1,3),1,pick([0xaf704f,0x884351,0xa89068]))
 },s=>{
  for(let i=0;i<6;i++)floweringPot(6+i*11,143+i%2*12,ri(21,35),i)
  for(let i=0;i<4;i++)floweringPot(202+i*15,155-i%2*15,ri(18,31),i)
  floweringPot(18,172,25,0);floweringPot(237,170,43,2)
  if(mod(s.m,30)<9)smallBird(171,149,s.t+.2,2)
  if(!s.facts.some(f=>f.link!=='task'&&f.id===44)){
   oval(83,145,13,3,0x975458);oval(83,143,14,3,0xfab88b);oval(83,143,11,2,0x6597b4)
  }
 })
function abacusBoard(x,y,t){
 panel(x,y,39,19,ink,0xb7693c,0x432338,0x512639)
 for(let i=0;i<8;i++){
  let u=x+i*4+5
  box(u,y+2,1,14,copper)
  for(let j=0;j<(i===7?3:4);j++){
   let a=j<2?2+j*3:3+j*3+(i%2&&j===3?R(2*sin(t*1.8+i)):2)
   box(u-1,y+a,3,2,(i+j)%3?0xd58d48:0xffb563)
  }
 }
 box(x+1,y+8,37,1,ink)
}
makeSet(11,[0x593033,0x794139,0x48333d,0],[101,46,0xffaf53],[178,18,54,76,2],[[69,110],[158,78],[211,112],[26,90]],
 [[115,-1,'tap'],[161,-1,'write'],[185,1,'weigh'],[84,1,'read']],
 [[81,90,39,19,'旧算盘','最右的一档只有三颗珠子。账房说算多了就用别的手指。'],[174,14,64,26,'药材匾','匾是反挂的，好让对面街上照镜子的老人念药名。'],[2,127,63,33,'挂好的纸包','包上扎着不一样的结。用手摸一摸，就知道该送到哪一家去。']],
 s=>{
  box(3,10,168,104,ink)
  for(let i=0;i<9;i++)for(let j=0;j<7;j++){
   let a=6+i*18,y=14+j*13,c=pick([0x6f302f,0x783731,0x8c4436,0x612c32]),open=(i===2&&j===3)||(i===6&&j===5)
   if(open)box(a,y,17,6,ink)
   panel(a,y+(open?4:0),18,13,0x261328,0xb25e36,c,0x4e1d28)
   box(a+4,y+2+(open?4:0),9,4,0xd69c5b)
   for(let p=0;p<3;p++)box(a+5+3*p,y+3+(open?4:0),1,ri(1,2),wood)
   box(a+7,y+8+(open?4:0),4,2,0x22172a);box(a+7,y+7+(open?4:0),4,1,honey)
  }
  panel(174,14,64,25,ink,copper,0x8f382e,0x342231)
  signage(178,20,'参丹术白',0xf9bc69,3,true)
  rack(204,75,52,44,2,0x8f4436,2)
  ceilingLight(103,27,0xbd6338,true);triangleLight(103,38,113,50,0xffb342,.15)
  tableAt(45,110,130,43);paperStack(131,110,23,3);phial(164,109,0xa32c35)
  abacusBoard(81,91,s.t)
  counterScale(205,112,s.t*.5)
 },s=>{
  for(let k=0;k<3;k++){let a=12+21*k
   line(a,78,a,137,putty);panel(a-10,131+k*3,20,22,ink,0xffca7e,0xb38150,wood)
   box(a,132+k*3,1,19,0xe5c291);box(a-9,140+k*3,18,1,0xf4d9a4);box(a-1,140+k*3,4,3,0x9c251f)
  }
  tableAt(-6,105,63,33);jars(5,105,5,11)
  tableAt(176,122,83,53);jars(232,122,2)
  box(177,131,73,42,0x432233)
  for(let i=0;i<5;i++){box(179+i*15,133,13,37,0x6e3233);box(180+i*15,134,1,24,0x935039)}
  floweringPot(222,164,33)
 })
sets[8].cues={'牌':1,'碗':0}
sets[9].cues={'碗':0,'书':1}
sets[10].cues={'花':2,'碗':1}
sets[11].cues={'书':0,'章':1}

