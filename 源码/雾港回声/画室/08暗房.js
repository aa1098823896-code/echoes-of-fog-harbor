// 银幕街。底片、放映轮、唱机和缝纫机各有独立的传动。
makeSet(4,[0x592839,0x8f443e,0x58404f,1],[91,32,0xff4021],null,[[47,103],[211,67],[61,58],[166,103]],
 [[116,-1,'dip'],[164,1,'raise'],[144,-1,'read'],[89,-1,'aim']],
 [[25,50,27,42,'放大机','对焦环上缠着半截纱布。余冬把左手藏进袖子。'],[80,90,31,15,'显影槽','一张湿相纸，边角有四个被指甲掐过的月牙。'],[187,63,30,21,'水龙头','阀柄朝着窗户的方向。可这间屋根本没有窗。']],
 s=>{
  pipe(193,0,193,85,0x876053);pipe(239,0,239,117,0xb15c45)
  pipe(193,50,227,50,0xbc694b)
  for(let j=0;j<10;j++)box(2,7+10*j,14,6,0x3d2133)
  rack(-11,14,34,94,4,0x8f3633,2)
  wallArt(41,19,32,36,0x82333a,1)
  rack(201,12,34,42,2,0x803e44,2)
  box(196,67,47,4,ink);box(197,66,44,1,0xa46a51)
  jars(232,66,1);box(196,72,40,5,0x35213a)
  for(let k=0;k<2;k++){
   const x=78+k*28
   box(x,6,26,15,ink);box(x+1,8,24,12,0x552432);box(x+3,10,18,3,0x972e27)
   for(let i=0;i<6;i++)box(x+3+3*i,15,2,2,k===1&&i===2?0xffb844:0xc8422b)
  }
  // 晾片线上的湿照片微晃，滴下一滴水。
  shortCord(4,18,242,13,20,ink)
  for(let j of [0,1,3,4,5,6,7,8]){
   let x=27+20*j,y=R(18-(x-4)/47+20*sin((x-4)*PI/238))
   let a=x-6+R(1.3*sin(s.m*.44+j))
   wetPrint(a,y,14,j===7?24:19,j%3?0xf0946a:0xb56559,j)
  }
  dialArt(162,64,12,s.m/720*TAU-PI/2,0xf9b47a)
  box(170,84,76,40,0x301a2c)
  panel(177,92,63,23,0x341928,0x743241,0x532530,0x211927)
  for(let i=0;i<3;i++)box(178+20*i,95,14,2,copper)
  lowCabinet(5,102,47,38,0x8a383a)
  tableAt(47,103,129,35,0xa44b34)
  box(23,92,38,9,0x251729);box(29,47,4,51,ink);box(30,47,1,51,0xf3905a)
  panel(24,51,29,17,ink,0xfa7850,0x481b2f,0x261825)
  box(30,49,15,3,ink);box(35,68,9,7,ink);box(34,74,11,3,0xb65240)
  triangleLight(39,77,94,12,0xff5e35,.58)
  box(31,91,17,3,0xdf7244);box(33,91,8,1,cream)
  for(let x of [69,97,140]){
   box(x-12,94,26,10,ink);box(x-11,94,24,7,0xa03b2e);box(x-10,95,22,3,0xff8051)
   box(x-8,96,9,1,0xffc581)
  }
  box(175,85,68,8,ink);box(174,85,68,2,0xf07554);box(178,85,62,1,putty)
  path(putty,204,84,204,76,214,76,214,80)
  box(213,80,4,2,ink)
  let dy=R(mod(s.m*10,10));if(dy<5)box(214,81+dy,1,2,0x907591)
  box(226,111,17,18,0x452138);jars(226,84,2,8)
  ceilingLight(91,21,0xbe2430,true);oval(91,31,7,6,0xfc4221);oval(91,32,5,3,0xffc281)
  triangleLight(91,32,113,48,0xfb3816,.36)
  spotlight(91,33,40,42,0xff3618,.51)
  lampRail(144,3,73,0xc14234)
  shortCord(90,8,215,4,35,0x3d1c2d)
 },
 s=>{
  lowCabinet(205,125,59,48,0x5f323d);jars(218,124,3)
  box(0,141,65,34,0x241426);beam(0,138,65,6,ink,0x421827,0x873333,0xb45435)
  for(let j=0;j<3;j++)wetPrint(6+j*17,142+2*j,15,22,0xffb17d,5+j)
  gearWheel(45,170,14,0,0x62313b)
  if(mod(s.m,5)<2){let a=R(mod(s.m,5)*20);box(158,55+a,1,2,0xff9660)}
 })
function projector(x,y,t,go){
 let q=go?t*.9:0
 panel(x-14,y-29,32,28,ink,0xd18d53,0x5f4755,0x422037)
 box(x-20,y-23,10,9,0x201823);box(x-21,y-24,4,12,0x855948)
 box(x-21,y-22,2,8,0xffcf6b);box(x+18,y-21,5,17,ink)
 for(let j=0;j<4;j++)box(x+4,y-23+j*3,9,1,ink)
 box(x+2,y-6,9,2,0xd04433);box(x-12,y-3,25,6,ink)
 gearWheel(x-9,y-41,13,q,0x937071,5);gearWheel(x+19,y-42,12,-q,0xc58757,5)
 path(ink,x-9,y-41,x-6,y-9,x+12,y-35)
 gearWheel(x-6,y-11,6,-q,0x715563,4)
 box(x-8,y,14,31,ink);box(x-6,y+1,8,28,0x554051);box(x-18,y+28,37,4,ink)
 if(go)for(let i=0;i<min(148,x-21);i++){
  let v=y-18-R(i*.14),r=R(3+i*.24)
  for(let j=-r;j<=r;j++)glaze(x-21-i,v+j,0xffed9c,.07+(.84-i/180)*.35)
 }
}
makeSet(5,[0x41324a,0x795761,0x473448,2],[187,24,0xff934b],[9,27,62,62,2],[[183,106],[94,82],[32,105],[219,131]],
 [[146,-1,'wheel'],[92,1,'feel'],[173,-1,'seat'],[68,-1,'look']],
 [[89,47,54,57,'放映机','镜头朝着水面。旅客也能看到最后一幕。'],[19,31,39,30,'小窗','玻璃上贴着三张电影票，票根朝外。'],[194,15,53,65,'片盒柜','空罐上写着大团圆。满罐上写着不用。']],
 s=>{
  wallArt(83,11,27,39,0xcc684e,1);wallArt(114,14,22,30,0x557593,0)
  rack(194,7,59,99,5,0x694155,0)
  for(let j=0;j<4;j++)for(let a of [206,231]){
   let y=26+j*19
   for(let i=0;i<3;i++){
    let u=a+ri(-1,1)
    oval(u,y-i*4,10,3,ink);oval(u,y-i*4-1,10,2,[0x8f5b50,0x906856,0x81656c][i]);box(u-7,y-i*4,6,1,amber)
   }
  }
  lowCabinet(2,104,66,32,0x543348);tableAt(148,106,57)
  paperStack(158,105,19,3)
  box(68,4,8,109,0x552237);box(72,4,4,109,0xb0423e)
  for(let j=0;j<4;j++){
   let x=7+6*j;box(x,15,7,35-j*4,0x5b2441);box(x+3,15,2,32-j*4,0xbe4641)
  }
  projector(111,106,s.m,true)
  gearWheel(165,84,9,-s.m*.66,0xd68a56)
  gearWheel(173,84,8,s.m*.66,0x8b6450);box(164,92,13,12,ink)
  dialArt(158,33,14,s.m/60*TAU,putty)
  ceilingLight(187,17,0x712939,true)
  shortCord(121,1,180,4,16,0x271629)
  for(let j=0;j<23;j++){let x=12+mod(j*9+s.m*.7,79);p(x,70+R(10*sin(s.m*.81+j*3)),0xefab62)}
 },
 s=>{
  tableAt(192,131,65,36,0x8d4436)
  for(let i=0;i<3;i++)gearWheel(204+22*i,155-i*3,12,i,0x745452)
  box(0,147,70,29,0x321e33)
  beam(0,143,72,7,ink,0x421d2b,0x895240,0xc16649)
  for(let j=0;j<3;j++)oval(26,139-j*5,20,4,[0x502137,0x76474b,0xa25645][j])
  shortCord(33,134,68,153,7,ink)
  lampRail(54,14,12,0xfed580)
 })

sets[4].cues={'片':0,'照':3,'书':2,'针':1}
sets[5].cues={'片':0,'照':2,'盒':3,'书':2}
function vinylRack(x,y,w,h,n){
 panel(x,y,w,h,ink,0xd48a52,0x442334,0x402031)
 for(let j=0;j<n;j++){
  let b=y+floor((j+1)*(h-3)/n)
  for(let i=x+3;i<x+w-6;i+=ri(3,4)){
   let c=pick([0xd04839,0xb88361,0xa94c52,0x575f8e,0xdbaf69,0x953336])
   let h1=ri(12,19)
   box(i,b-h1,3,h1,c);box(i+1,b-h1+2,1,8,putty);box(i+2,b-4,1,3,ink)
  }
  beam(x+1,b,w-2,4,ink,wood,copper,amber)
 }
}
function discAt(x,y,r,t,c){
 oval(x,y,r,r,ink)
 for(let i=0;i<r;i+=3)oval(x,y,r-1-i,r-1-i,i%2?0x3b304a:0x281f34)
 poly(0x543954,x,y,x+r*cos(t),y+r*sin(t),x+r*cos(t+.29),y+r*sin(t+.29))
 oval(x,y,R(r*.34),R(r*.34),c);p(x,y,ink)
}
makeSet(6,[0x574060,0x824052,0x784039,0],[62,22,0xfe9f46],[103,16,87,60,2],[[169,104],[64,103],[37,57],[201,121]],
 [[98,-1,'feel'],[139,1,'raise'],[119,-1,'seat'],[78,-1,'listen']],
 [[9,51,31,44,'旧音箱','音布颤一下就停。每次隔壁有人开门，都会这样。'],[159,30,28,32,'镂空招贴','倒过来挂的唱片招贴，橱窗外的人可以念。'],[55,84,34,20,'唱针','针臂压着两枚硬币。陆亭会从找零里挑最重的。']],
 s=>{
  vinylRack(192,6,60,108,4);vinylRack(0,7,47,83,3)
  box(9,48,31,48,ink);panel(10,49,29,45,ink,0xe09362,0x794137,0x4a2539)
  discAt(24,65,12,0,0x874538);discAt(24,85,6,0,0x67334a)
  wallArt(53,23,35,49,0xbf5337,1)
  discAt(89,20,15,.4,0xffb448);discAt(94,52,12,1.4,0xc13534);discAt(77,63,14,1.7,0xfbbf87)
  shortCord(104,19,193,20,13,0x352037)
  for(let k=0;k<8;k++){
   let a=R(108+k*11),b=R(20+13*sin(PI*k/7))
   oval(a,b,2,3,k%2?0xffaa65:0xffdf83)
   spotlight(a,b,10,11,0xff9846,.22)
  }
  wallArt(160,30,27,32,0x8a363f,1)
  lowCabinet(5,97,45,41,0x75343d)
  tableAt(48,103,130)
  panel(49,91,44,13,ink,0xeeb683,0x62283c,0x301e2e)
  oval(71,93,17,4,ink);oval(71,92,6,2,amber);p(71+13*cos(s.m*2),92+3*sin(s.m*2),cream)
  path(putty,88,85,85,85,75,91);box(87,83,3,10,ink)
  for(let i=0;i<3;i++)box(54+i*5,97,3,2,0xf1bd6b)
  box(148,83,34,21,ink);discAt(162,90,10,.4,0xe84b2a)
  for(let j=0;j<4;j++)box(156+j*5,91,4,10,[0xe09651,0xc14f40,0x3c5269,0x84586e][j])
  leafPot(136,75)
  ceilingLight(62,12,0xb63742,true);ceilingLight(181,9,0x55507b,true)
  lampRail(190,6,52,0xffcc87)
  oval(104,147,76,12,0x332037);oval(104,146,75,11,0x973844);oval(104,146,67,8,0x572638)
  for(let j=0;j<14;j++)box(43+j*9,145,3,2,0xe3904b)
 },
 s=>{
  vinylRack(178,116,76,50,2)
  tableAt(0,145,55)
  panel(4,125,35,20,ink,copper,0x6c3b35,0x431e2a)
  discAt(14,124,12,-.24,0xd26938)
  box(20,126,16,14,0xad5436)
  for(let i=0;i<4;i++)box(22,128+i*3,11,1,amber)
 })
function hangingCoat(a,b,c,k=0){
 const d=mix(c,ink,.44),l=mix(c,putty,.27)
 path(putty,a,b,a+2,b+1,a,b+4,a-7,b+7,a+7,b+7,a,b+4)
 poly(ink,a-8,b+7,a+7,b+7,a+11,b+32,a+7,b+33,a+6,b+37,a-7,b+37,a-8,b+33,a-11,b+32)
 poly(c,a-6,b+7,a+6,b+7,a+9,b+31,a+5,b+30,a+5,b+35,a-6,b+35,a-6,b+29,a-10,b+31)
 box(a-5,b+12,2,21,d);box(a+3,b+9,2,21,l);box(a,b+9,1,20,d)
 if(!k)poly(putty,a-3,b+7,a+4,b+7,a,b+13)
 for(let i=0;i<4;i++)p(a+1,b+14+5*i,putty)
}
makeSet(7,[0x946066,0xa4785d,0x885444,0],[151,24,0xffce75],[40,15,78,65,3],[[28,97],[163,104],[71,104],[225,123]],
 [[122,1,'stitch'],[170,1,'raise'],[96,-1,'seat'],[83,1,'read']],
 [[139,76,42,31,'缝纫机','踏板下有支铅笔，用来卡住不听话的轮子。'],[5,25,27,73,'改衣镜','映在里面的背影比真人矮了一截，镜面上方是后来补的。'],[196,23,22,37,'旧制服','肩胛的位置用粉笔画了道线。这件衣服穿过三个人。']],
 s=>{
  panel(4,19,29,84,ink,0xeebc77,0x985954,0x703349)
  box(7,23,23,75,0x887a88);poly(0xbaa495,8,65,30,29,30,45,8,79)
  for(let i=0;i<3;i++)line(8,30+i*5,24,24+i*5,0xc8a1a3)
  wallArt(124,23,20,32,0xf4be87,2)
  box(163,20,87,3,ink);box(161,19,89,1,copper)
  for(let i=0;i<5;i++)hangingCoat(173+i*17,22+i%2*3,[0xe26e47,0xce4352,0x4a587a,0x967096,0xb4493c][i],i%2)
  tableAt(51,104,130)
  lowCabinet(184,79,51,50,0x924445)
  for(let j=0;j<4;j++){
   let a=199+ri(-2,2)
   box(a,74-j*4,31,5,ink);box(a,73-j*4,30,4,[0xffbe7b,0xb44332,0x675578,0xea8f69][j])
   box(a+2,73-j*4,7,1,putty)
  }
  leafPot(57,80,9);leafPot(97,80)
  for(let j=0;j<6;j++){
   let a=64+5*j
   box(a,96,5,8,ink);box(a+1,96,3,7,[0xc03438,0xffc25a,0x557da2][j%3]);box(a,95,5,1,putty)
  }
  panel(141,99,39,6,ink,0xdd9754,0x432330,plum)
  box(164,86,10,16,ink);box(144,83,29,7,ink);box(143,84,6,10,ink)
  box(145,85,18,1,amber);box(145,95,1,6,putty)
  gearWheel(174,87,7,s.m*2,copper)
  poly(0xcc4646,123,99,145,99,139,108,117,110)
  box(140,78,2,13,plum);ceilingLight(151,16,0xb14d3e,true)
  box(130,131,37,6,0x43243e);line(157,104,145,132,ink);box(145,130,14,2,0x77443a)
  shortCord(14,0,131,5,17,0x382029)
 },
 s=>{
  hangingCoat(211,88,0x603750,0)
  line(210,121,210,145,ink);oval(210,146,9,2,ink)
  tableAt(5,134,66)
  for(let j=0;j<4;j++){
   let x=14+j*14,y=134-ri(18,43)
   box(x-5,y,12,134-y,ink);box(x-4,y+1,10,132-y,[0x89303b,0x6e4057,0xc3644a,0xd69467][j])
   oval(x+1,y+1,5,2,putty);p(x,y,wood)
  }
 })
sets[6].cues={'盘':0,'书':2}
sets[7].cues={'衣':1,'线':0}

