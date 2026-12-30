// 旧木、蓝釉瓷、手织物
const pine=0x13333c,jade=0x28605a,fern=0x58905c,leaf=0xb9bf61;
function pot(x,y,r,col=honey){
 let s=mix(col,plum,.59);
 oval(x,y,r-1,1,ink);box(x-r+1,y-r-2,2*r-1,r+2,s);box(x-r+2,y-r-1,r+1,r+1,col);
 box(x-r,y-r-3,2*r+1,3,plum);box(x-r,y-r-3,2*r,2,col);box(x-r+1,y-r-3,r,1,cream);p(x-r+2,y-2,gold)
}
function plant(x,y,r,col=honey,flowers=false){
 let top=y-r-3;
 for(let i=0;i<13;i++){
 let a=i*2.38,w=R(cos(a)*(r+ri(1,r))),h=ri(4,r*2+6),X=x+w,Y=top-h,c=[jade,fern,pine,fern][i%4];
 line(x,top,X,Y,c);oval(X,Y,ri(1,3),ri(1,2),c);line(X,Y,X+Math.sign(w)*3,Y-2,c);
 if(i%3)box(X-1,Y-1,2,1,leaf)
 if(flowers&&i%3===0){oval(X,Y-2,2,2,0xac3131);box(X-1,Y-4,3,2,0xff7051);p(X,Y-3,cream)}}
 pot(x,y,r,col)
}
function ivy(x,y,w,h){
 for(let j=0;j<w;j+=4){
  let b=ri(4,h);
  for(let d=0;d<b;d++){
   let l=x+j+R(sin(d*.26+j)*2);p(l,y+d,pine);
   if(d%4==0){let side=rng()<.5?1:-1,c=pick([pine,jade,fern,jade]);
   oval(l+side*2,y+d+1,2,1,c);box(l+side*3,y+d+1,1,3,c);p(l+side*2,y+d,fern);if(d%3===0)p(l+side*3,y+d,leaf)}}}
}
function books(x,y,n){
 for(let i=0;i<n;i++){let w=ri(2,4),h=ri(6,12),c=pick([0x85413a,0x36636a,0x47445b,0xbf7040,0x8b6650,0x9f4342])
 box(x,y-h,w,h,ink);box(x+1,y-h,w-1,h-1,c);box(x+1,y-h+1,w-1,1,mix(c,cream,.42));if(w>2)box(x+1,y-3,w-1,1,gold);x+=w}
}
function jar(x,y,h,c){
 box(x-3,y-h+1,7,h,ink);box(x-2,y-h+1,5,h-1,c);box(x-2,y-h,5,1,honey);box(x-2,y-h+2,1,h-4,mix(c,cream,.5));box(x-1,y-4,3,2,cream)
}
function wall(){
 seed=226
 box(0,0,W,H,ink);box(0,0,W,118,0x264553)
 for(let i=0;i<120;i++){let x=ri(0,249),y=ri(1,115);box(x,y,ri(1,10),ri(2,12),pick([0x294854,0x234250,0x284555]))}
 for(let x=0;x<W;x+=8){
 box(x,85,7,35,0x283343);box(x,85,1,35,0x40505a);box(x+7,85,1,35,0x1b2537)}
 beam(0,83,250,4,ink,wood,plum,honey);box(0,114,W,6,0x261b2a);box(0,116,W,1,wood)
 // 地板
 let row=0
 for(let y=119;y<H;){let h=5+row;
  let x=-ri(0,68);
  while(x<W){let w=ri(45,89),base=pick([0x8a4837,0x874934,0x794636,0x714032,0x96553d]);
   beam(x,y,w-1,h,0x412739,base,mix(base,honey,.29),mix(base,gold,.21));
   box(x,y,1,h,plum);p(x+2,y+2,plum);p(x+w-3,y+h-2,plum)
   for(let j=0;j<4;j++){let a=ri(x+1,x+w-11),b=ri(y+1,y+h-2);box(a,b,ri(1,10),1,mix(base,ink,.18))}x+=w}
  y+=h;row++
 }
 // 织毯
 poly(0x392635,69,127,170,127,193,159,43,159);
 for(let y=128;y<159;y++){
  let x=68-R((y-128)*.8),end=171+R((y-128)*.68),w=end-x
  box(x,y,w,1,0x873539);
  if(y%2) {box(x-2,y,3,1,0xd08b53);box(end-1,y,3,1,0xbe6746)}
  for(let i of [0,2,5,w-1,w-3,w-6])p(x+i,y,0xcf824b)
  if([129,131,155,157].includes(y))box(x,y,w,1,0xde9653)
  if(y>131&&y<155)for(let j=x+6;j<end-5;j++){
   let m=(j-119)*111/w,a=abs(mod(m+12,24)-12)+abs(y-143)*1.35
   if(a<9||a>=12&&a<15)p(j,y,0x393241)
   if(a>=6&&a<7.6||a<=2||a>=17&&a<18)p(j,y,0xc58350)
   if(y%4===1&&R(m)%6===0)p(j,y,0xbb5640)
  }
 }
 // 木窗框与窗下暖气
 box(54,7,126,91,ink);box(56,8,122,85,wood);
 panel(72,96,91,23,ink,0x826356,0x483940,0x2b2536)
 for(let i=75;i<163;i+=4){box(i,98,2,18,0x9e755e);box(i,99,1,16,0xc69b75);box(i,116,2,1,0x302537)}
 box(158,101,8,2,plum);box(165,99,2,19,0x47343b)
 for(let i of [54,177]){box(i,3,5,95,plum);box(i+2,3,1,94,honey)}
 // 木梁
 beam(0,0,250,10,ink,0x3a2330,0x512934,0x784135);box(0,0,250,4,nightInk);box(0,10,250,2,0x192032);
 box(0,0,6,125,ink);box(4,8,2,104,0x543237)
 // 海浪版画
 panel(15,40,26,30,ink,honey,0xd59a67,wood)
 box(18,43,20,23,0xf1ce8b);box(19,44,18,20,0x538194);oval(30,50,4,4,0xf89351)
 poly(0x243b55,19,55,24,52,31,58,36,54,36,63,19,63)
 path(0xc4b897,19,55,24,52,30,57);box(20,59,8,1,0x527180);box(26,61,10,1,0x4a7483)
 for(let i=0;i<3;i++){let x=43+i*3,y=54+i*10;box(x,y,6,8,0xd8a875);box(x+1,y+1,4,5,pick([jade,wood,sea]));p(x+2,y,honey)}
 beam(3,30,55,4,ink,wood,0x8e4a39,gold);books(13,30,7);plant(45,29,5,0x3c7772);plant(8,29,4)
 ivy(4,29,9,43);ivy(46,28,8,21)
 // 寝具上方的细线与小灯
 for(let x=4;x<62;x++){let y=R(29+10*sin((x-4)/58*PI));p(x,y,ink);if(x%9===2){box(x-1,y,2,3,ink);box(x-1,y+2,2,2,gold);p(x,y+3,cream)}}
}
function wallClock(h){
 const x=48,y=46
 oval(x+1,y+1,6,6,0x182737);oval(x,y,6,6,ink);oval(x,y,5,5,0xbd6540)
 oval(x,y,4,4,0xe7b978);path(cream,44,46,45,43,48,42)
 for(let i=0;i<4;i++)p(x+4*cos(i*PI*.5),y+4*sin(i*PI*.5),0x74463b)
 line(x,y,x+sin(h*PI/6)*2,y-cos(h*PI/6)*2,ink);line(x,y,x+sin(h*TAU)*3,y-cos(h*TAU)*3,plum)
 p(x,y,honey);p(x+1,y+5,gold)
}
function panes(t,L){
 wallClock(L.h)
 for(let x of [58,88,125,156,175]){
 let w=x===125?4:3
 box(x,10,w,83,0x482a38);box(x+w-1,11,1,81,0xf4b466);box(x,11,1,81,ink);if(w>3){box(x,58,2,6,0xcd8650);box(x-3,60,4,1,0xfdd180)}}
 for(let y of [11,28,88]){box(57,y,121,3,0x512f37);box(58,y,119,1,0x241f30);box(61,y+2,113,1,0xe59a58)}
 beam(53,91,130,6,ink,wood,0x8d4a38,0xffca75)
 if(L.rain>.01){
 seed=817;for(let i=0;i<L.rain*50;i++){
 let x=ri(62,173),y=R(mod(t*ri(1,5)+i*28,70))+16;if([88,89,90,125,126,127,156,157,158].includes(x))continue;
 p(x,y,0xb6d6e3);p(x,y+1,0x637e9a)
 }}
 // 窗纱按行重画，每格只落一次
 for(let i of [0,1]){
 for(let y=12;y<99;y++){
 let n=(y-12)/86,f=R((sin(t*1.26-y*.037)+.5*sin(t*1.89+y*.03))*n*n*(L.rain?1:2.6)),w=R(15-9*sin(n*2.45)+3*max(0,n-.68)*8),x=i?178-w+f:56+f;
 for(let j=0;j<w;j++){
 let q=sin(j*12/w-.7),c=q>.7?0xffcf89:q>0?0xdd9364:q>-.67?0xba6551:0x8c4243
 if(i===1)c=mix(c,0x823437,.23)
 if(y>=69&&y<73)c=y===69?gold:wood;
 if(y>95+R(1.3*q))continue;
 p(x+j,y,j===(i?0:w-1)?cream:c)}}
 }
 seed=884;plant(160,90,5,0xcd5636,true);plant(148,90,3,0x508d94);ivy(159,87,7,25);plant(73,90,4,0x9a593f)
 // 吊篮
 path(ink,160,11,151,29,167,29,160,11);line(160,6,160,28,wood);plant(159,34,6,0xc67949);ivy(151,27,7,19);ivy(164,26,6,26)
}
function bed(){
 oval(27,132,42,5,0x342131)
 box(0,83,8,49,ink);box(5,86,2,41,wood);oval(6,82,3,3,wood);p(6,80,gold)
 box(3,112,65,18,0x341f2d);beam(3,120,63,7,ink,wood,0x824432,honey);box(61,123,5,11,ink);box(62,123,3,9,wood)
 // 床垫、靠枕
 box(7,101,60,18,0x744349);box(8,101,58,14,0xd59574);box(7,112,58,1,0x9b5951);
 poly(0x805655,8,99,11,91,25,91,33,98,28,104,10,105)
 poly(0xffd29b,8,99,11,91,24,92,29,96,25,102,15,103)
 path(0xffedbd,9,97,12,92,23,93,28,96);path(0xcd9276,11,101,18,99,22,99,16,101)
}
function quilt(height=0){
 let d=R(height*6)
 poly(0x1b263c,18,104-d,27,98-d,45,100-d,63,100,67,104,67,120,57,124,39,122,24,124,21,117)
 poly(0x325575,19,103-d,28,98-d,48,100-d,63,101,65,104,65,118,58,121,39,120,25,122)
 for(let i=0;i<44;i++){
 let x=21+i,y=R(101-d*(1-i/44)+sin(i*.39)*.75),q=i%13;
 box(x,y,1,5+R(sin(i*.34)),q<2?0xd79a69:q<4?0x366782:0x568198)
 if(q==0||q==3)box(x,y+5,1,14,0xab705e)
 if(q>7&&q<11)box(x,110+q%4,1,6,0x26405d)
 p(x,y+1,0x9fb6ae);p(x,117+R(sin(i*.43)),0x9f7566)
 }
 poly(0x9daea5,17,103-d,25,97-d,35,98-d,29,104-d,27,114,23,117)
 path(0xf9d89e,17,103-d,24,97-d,34,98-d,29,103-d,25,104-d,24,111)
 path(0x588196,19,104-d,22,106-d,24,114,27,110)
 for(let i=29;i<67;i+=6)path(0x18304b,i,121,i+2,118,i+2,111)
}
function bedside(S){
 panel(38,90,20,21,ink,honey,wood,plum);box(43,94,7,1,gold)
 panel(40,92,15,7,plum,0x9e5643,wood,0x532537);box(46,95,4,1,ink);box(46,94,3,1,gold)
 // 小灯
 box(47,76,2,14,wood);box(43,89,10,1,gold);poly(0x9f4635,43,74,51,74,55,83,39,83)
 poly(0xf29b4e,44,74,49,74,51,82,41,82);box(40,82,15,1,cream);let cord=4+(S.k==='lightOut'?R(3*ramp(S.a,.86,1.08)*ramp(S.a,1.45,1.08)):0);
 box(53,83,1,cord,honey);p(53,83+cord,gold)
}
function chair(){
 oval(117,138,13,2,0x492537)
 box(110,117,14,4,ink);box(111,118,13,2,honey)
 for(let x of [111,121]){line(x,120,x+(x<115?-3:3),138,ink);line(x+1,120,x+(x<115?-2:4),138,wood)}
 box(124,99,3,22,plum);box(125,100,1,17,honey);box(122,97,6,9,wood);box(123,98,4,6,honey)
}
function desk(t,S){
 const on=S.tv
 box(66,109,42,5,0x332133);box(70,110,16,22,0x593137)
 box(85,113,16,5,0x472633);box(85,118,14,2,0x331e2e)
 box(86,113,2,21,0x312031);box(86,120,1,11,0x994432)
 line(87,133,101,133,0x392537);line(87,132,101,132,wood)
 // 脚边的帆布邮包，旧信封露出封蜡。
 poly(0x251c30,86,131,88,123,94,122,98,125,100,132)
 box(88,125,10,6,0x954937);box(88,125,9,3,0xcb7645);box(92,126,2,4,0x553238);p(93,128,gold)
 path(0x5a3336,89,124,90,121,94,121,96,124);box(93,122,4,3,0xe0aa71);p(96,123,0xc04035)
 deskFront()
 box(67,114,4,22,ink);box(69,116,2,18,wood);panel(72,112,13,18,ink,wood,0x683335,plum);box(72,120,13,1,plum);box(77,116,4,1,honey);box(77,124,4,1,honey)
 for(let y of [114,122]){box(74,y,9,1,0x86433e);box(74,y+4,9,1,0x432438);p(76,y+2,plum);box(77,y+2,3,1,gold);p(80,y+2,plum)}
 beam(65,105,44,6,ink,wood,0x9d503a,gold)
 box(69,109,36,1,0x4f2332);p(66,107,0xe6904e);p(105,107,gold)
 box(87,105,6,9,0x243a45);box(88,105,4,8,0x417678)
 for(let i=87;i<93;i++){p(i,108,0xf3c276);p(i,109+(i%2),0xf3c276);p(i,113+(i%2),0xe99966)}
 // 老式小电视
 panel(67,85,22,20,ink,0xce7547,0x6b3939,0x432333)
 panel(69,87,15,14,ink,0x463b43,0x233444,0x182535);box(86,89,2,2,cream);box(86,93,2,2,gold)
 for(let y=96;y<102;y+=2)box(85,y,3,1,ink)
 path(ink,71,79,77,85,82,77)
 if(on){seed=floor(t*8);box(71,89,11,10,0x8dc9cc);for(let i=0;i<16;i++)box(ri(71,78),ri(89,98),4,1,pick([0xdaeff3,0x5a96b0,0x95e2de]));oval(76+sin(t*2),93,2,2,0x285074);box(74,95,6,4,0x397798)}
 else path(0x536074,71,93,73,90,77,90)
 if(S.k==='watch'&&S.a>4&&S.a<10.9){
  // 新闻节目切到海岬，屏幕上的塔和窗外的塔相互呼应。
  box(71,89,11,10,0x47707e);box(71,95,11,4,0x32557b)
  box(74,91,3,5,0xd8e6c1);box(74,93,3,1,0xef6352)
  box(73,90,5,1,0x20324e);p(75,91,0xffffa6)
  box(71,96,6,2,0x254060);box(77+R(sin(t*3)),96,4,1,0x95dad2);box(72,98,9,1,0x93d0c9)
  if(S.a<4.21||S.a>10.76)for(let j=0;j<7;j++)box(ri(71,75),ri(89,98),7,1,pick([0xf4fbd9,0x324f81]))
 }
 // 信纸，笔筒
 box(89,104,14,1,0xffcd8b);box(97,103,7,1,0xd8996b);box(89,99,4,5,sea);line(90,101,89,95,plum);line(91,100,92,94,honey)
}
function deskFront(){
 box(101,111,3,26,ink);box(101,112,2,22,wood);box(102,111,1,20,honey)
}

function kitchen(t,S){
 seed=887
 box(180,38,70,73,0x203846)
 for(let y=44;y<101;y+=7)for(let x=181;x<250;x+=7){
 let c=pick([0x457075,0x507375,0x4c7077,0x41666d,0x375e67])
 box(x,y,6,6,c);box(x,y,5,1,mix(0xb0b085,c,.75));p(x,y+1,0x7c9687)
 if(ri(0,8)===0){p(x+1,y+2,0x88a098);p(x+2,y+1,0x7c948f)}
 }
 // 吊柜、碗、小瓶
 for(let x of [182,204,226]){
 panel(x,11,22,23,ink,0xaa5e40,0x804338,0x522936)
 panel(x+3,14,16,17,wood,0x743738,0x6b3436,0xb36542);box(x+15,27,3,2,ink);box(x+15,27,2,1,gold)
 }
 box(181,34,69,19,0x202434)
 for(let j=0;j<4;j++){let y=51-j*3;box(211,y-1,13,2,0x879e99);box(213,y+1,9,1,0x577681);box(210,y-2,15,1,0xeec190)}
 jar(185,51,8,0x719090);jar(194,51,11,0xb45d38);jar(202,51,9,0xc3915c)
 beam(179,52,70,5,ink,wood,0x955538,0xe69456);box(183,57,37,1,0xffca72)
 // 镜子与厨具
 panel(181,61,21,24,plum,0xe28957,0x669292,wood);poly(0x9ab0a1,184,66,186,64,195,64,184,77)
 line(184,80,198,66,0x96b1a4);line(190,82,199,72,0x50767e)
 for(let x of [206,216,222]){
 box(x,58,1,11,ink);p(x,59,gold);box(x+1,61,1,6,honey);
 if(x===206){oval(x,72,5,6,ink);oval(x+1,72,4,5,0x6b3840);oval(x,71,3,4,0xad5c3f);path(gold,203,72,203,70,205,68)}
 else{box(x-1,67,3,8,wood);oval(x,75,2,3,x===216?0xa0b1a1:ink);p(x-1,74,cream)}}
 panel(171,104,56,26,ink,wood,0x50303a,plum)
 for(let x of [172,188]){panel(x,107,16,21,plum,0xb46b44,0x894337,0x582934);box(x+5,110,6,1,ink);box(x+6,111,4,1,gold)}
 for(let x of [172,188]){
 box(x+2,114,12,1,0x673233);box(x+3,115,10,1,0x995037)
 box(x+3,125,10,1,0xaf5b3b);box(x+2,115,1,10,0x61303a)
 for(let j=0;j<5;j++)box(x+4+j*2,116+ri(0,3),1,ri(2,6),0x803739)
 }
 panel(204,106,22,22,ink,0x605051,0x34303c,0x211f31)
 for(let x=207;x<225;x+=5){box(x,108,3,3,ink);p(x+1,109,gold)}
 panel(207,113,16,12,ink,0x8b5a4d,0x191929,wood);box(209,116,11,1,0x593b41);path(0x363246,209,122,213,118,216,118,211,122)
 box(207,112,16,1,0x552938);box(209,112,12,1,0xc38357);p(210,112,0xffd284)
 beam(169,101,61,5,ink,0x684047,0x764341,0xffbf75)
 // 水龙头
 path(ink,191,100,191,91,189,89,186,89,184,91,184,94);path(0xe6bc86,192,100,192,90,190,88,185,88,183,90,183,93)
 box(189,96,6,1,gold);box(178,101,15,1,0x33505a);box(179,102,13,1,0x152131);
 jar(197,100,7,0x5e9672);box(196,91,3,3,cream)
 if(S.tap)for(let i=0;i<7;i++){p(184,94+i,i%3===floor(t*17)%3?0xa0ddd4:0x78a6a9);p(181+R(3*sin(i+t*17)),99+i%2,0x9dc2bc)}
 // 灶台与珐琅锅
 box(203,99,20,2,ink)
 if(S.fire)for(let x=206;x<220;x+=2)box(x,97+R(sin(t*13+x)),1,3,0x62dcec)
 box(207,92,12,7,ink);box(208,93,10,5,0xa9372c);box(214,93,4,4,0xf76537);box(205,92,16,1,ink);box(208,93,9,1,0xffbb63);box(218,94,6,2,ink);box(202,94,6,2,ink)
 if(!S.fire){box(207,91,12,1,0xd75136);box(211,89,4,2,ink);p(212,89,gold)}
 // 冰箱
 panel(226,63,27,68,ink,0xe6bc81,0x86a29a,0x47596a);box(228,65,2,62,0xb5bc99);box(227,85,24,3,0x3d4854);box(227,85,24,1,ink)
 for(let y of [74,91]){box(229,y,3,9,0x47313b);box(230,y,1,7,0xf7c289)}
 box(236,69,9,12,0xf0d297);box(237,72,5,1,0xaa7750);box(237,74,7,1,0xaa7750);box(238,77,3,1,0xaa7750)
 oval(240,69,1,1,0xd53f24);box(237,95,8,8,cream);box(238,96,6,5,sea);p(241,97,gold)
 box(240,99,4,2,0x478093);box(239,98,1,3,0xdfbe8b);p(242,98,cream)
 // 釉面冰箱，一张照片、鱼形磁贴
 box(233,89,13,1,0x9ead9a);box(231,125,18,1,0x61858b);box(230,127,20,2,0x557179)
 box(239,94,3,2,0x8e3836);p(239,94,0xf95d45)
 oval(242,111,3,1,0xb24236);box(239,110,5,1,0xf26b3e);box(241,112,3,1,gold);p(240,111,plum)
 path(0xe95835,247,109,245,111,247,113)
 for(let i of [234,245]){box(i,65,1,1,cream);box(i,128,1,1,0x425e76)}
 plant(238,62,7,0xd98b50);ivy(240,55,9,29)
 if(S.cold>0){
 box(228,89,23,39,0x364350);box(229,89,21,36,0xa4d0bf)
 for(let i=0;i<3;i++){box(229,98+12*i,21,1,cream);jar(234,97+12*i,6,0xb57632);jar(243,97+12*i,7,0x798e63)}
 let xx=R(227+S.cold*19);box(xx,87,251-xx,42,0x4f7979);box(xx,88,2,39,0xf6cc91);box(xx+3,92,2,7,0x503a3f)
 }
}
function near(t){
 // 近景的木台和散落摆件
 seed=540
 poly(0x211b2d,180,159,216,144,249,144,249,172,155,172)
 poly(0x5a3034,179,161,214,145,249,145,249,172,158,172)
 for(let y=147;y<173;y+=6)box(222-(y-144)*2,y,42+(y-144)*2,1,plum)
 for(let j=0;j<3;j++){let x=186+j*2,y=159-j*4;box(x,y,31,5,ink);box(x+1,y,28,3,j===2?0x315360:0x975033);box(x+5,y+1,22,2,0x97634d);box(x+2,y,1,3,honey)}
 // 前景胶片相机
 panel(197,140,21,13,ink,0x7f6260,0x292335,0x151827);box(200,138,5,2,ink);box(209,137,7,4,ink)
 oval(208,148,7,6,ink);oval(207,147,5,5,0x58444a);oval(207,148,4,4,0x121724);box(204,145,3,2,0x4a6271);p(205,145,0x978a73)
 // 大叶绿植
 for(let [x,y,d] of [[-4,172,1],[248,167,-1]]){
 for(let i=0;i<15;i++){
 let xx=x+ri(1,34)*d,yy=y-ri(2,32);
 let c=pick([0x143443,0x113040,0x101f31,0x132239])
 line(x,y,xx,yy,0x152432)
 poly(c,xx-6*d,yy+10,xx-6*d,yy+5,xx,yy-1,xx+6*d,yy-3,xx+4*d,yy+4,xx,yy+9)
 path(0x245051,xx-5*d,yy+8,xx,yy+2,xx+4*d,yy-1);
 p(xx,yy,0x49755d)
 }}
 // 落在地上的拖鞋
 for(let i=0;i<2;i++){let x=33+i*9;oval(x,142-i,4,2,plum);box(x-3,139-i,7,3,0xbc583e);box(x-2,139-i,4,1,gold);box(x-3,142-i,6,1,0x65323a)}
}
