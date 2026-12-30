// 换班簿的三个去向。窗台上的假条，午后的针线，凌晨两点的柜台。
fadeReel.signs=t=>{
 platform(t,true)
 endCurtains(t,true)
 for(let x of [9,460]){
  box(x,-1,12,148,0x1e1728)
  box(x+10,-1,2,148,0xaa5148)
 }
 endWood(105,t)
 const page=0xffdfac,red=0xb53321
 poly(0x3e2334,30,116,165,102,253,147,72,170)
 poly(0xe39265,34,112,171,99,244,136,63,164)
 poly(page,36,110,169,97,241,132,62,157)
 for(let n=0;n<5;n++)line(52+6*n,114+n*8,172+15*n,101+n*8,0xcb875c)
 for(let i=0;i<8;i++){let x=87+i*4;box(x,117-R(i*.34),2,ri(4,9),0x7e5351)}
 oval(165,121,26,12,red);oval(165,121,24,10,page)
 type(153,115,'年假',red)
 // 猫坐在窗下看车，眼里的反光随电车移动。
 const x=393,y=116-R(cos(t*1.6)),coat=0x26162c,lining=0x6c3442
 oval(x,y+14,49,4,0x462030)
 let ax=x+7,ay=y+5
 for(let q=0;q<55;q++){
  let u=q/55,a=R(x+13+q+17*sin(u*4)),b=R(y+8-16*u-8*u*sin(t*2+.15*q))
  oval(a,b,q>50?2:3,3,q%13===3?0x4b2639:coat);p(a,b-3,0xb34d43);ax=a;ay=b
 }
 oval(x,y-12,23,26,coat)
 oval(x-6,y-24,19,16,coat);oval(x-10,y-37,17,14,coat)
 poly(coat,x-26,y-34,x-28,y-57,x-16,y-49,x-5,y-47,x+3,y-58,x+5,y-36)
 poly(lining,x-25,y-54,x-21,y-47,x-25,y-42)
 poly(lining,x-4,y-46,x+2,y-54,x+1,y-42)
 path(0xffc473,x-28,y-37,x-28,y-57,x-19,y-49,x-11,y-51,x-6,y-48,x+3,y-58)
 for(let k=0;k<2;k++){
  let u=x-22+13*k,b=y-37
  if(mod(t,4)>.15){oval(u,b,3,2,0xffb34b);box(u-2+R(sin(t*.98)),b-2,2,4,coat)}
  else line(u-2,b,u+3,b,0xfa7941)
 }
 path(0xf7a973,x-19,y-32,x-17,y-31,x-16,y-32)
 for(let j=0;j<2;j++){
  line(x-22,y-32+j*2,x-35,y-30+j*4,0xfdbc7c)
  line(x-8,y-32+j*2,x+11,y-34+j*5,0xea895c)
 }
 path(0x9a523a,x-23,y-26,x-13,y-18,x+2,y-22)
 oval(x-14,y-17,3,4,0xe48734);box(x-16,y-18,3,1,0xffed83)
 for(let j=0;j<2;j++){let u=x-18+j*11;box(u,y-7,6,23,coat);oval(u,y+14,6,2,0xedc387);line(u-3,y,u-3,y+10,lining)}
 path(0xe26136,x+4,y-33,x+14,y-28,x+22,y-20,x+24,y-9)
 oval(280,132,44,6,0x4f2534)
 oval(301,105,18,20,0xfbca93);oval(302,105,11,13,0x81403e)
 poly(0x311929,243,86,302,86,295,129,286,133,257,133,250,129)
 poly(0xf6c384,245,85,300,86,293,127,286,131,259,131,252,128)
 poly(0x9b5348,246,87,266,90,267,120,274,131,259,131,252,128)
 box(249,99,49,3,0xad4134);box(250,104,46,1,0xb14436)
 oval(272,86,28,6,0xffede1);oval(272,86,25,5,0x964639);oval(272,88,23,3,0x4d2c37)
 line(280,87,291,88,0xffd9b4)
 riseSteam(269,80,t,24);riseSteam(281,78,t+7,16)
 lampBloom(256,88,122,49,0xff8335,.19)
}
fadeReel.pinholes=t=>{
 skyRoad(6,t,228,64,99,35)
 quay(t,6,175,99,167)
 railing(0,111,480,26)
 mechanic(313+R(2*sin(t)),131,t,-1,true)
 endWood(122,t)
 // 一页沿装订孔撕下的薄纸
 for(let j=0;j<146;j++){
  let edge=117+R(j*.3+sin(j*3)*2),u=8+R(j*.29+cos(j)*2)
  box(u,j,edge-u,1,0xd49361)
  if(j>4)box(u,j,edge-u-6,1,0xeeba7a)
  if(j%14===9)box(u+19,j,edge-u-29,1,0xbe8258)
 }
 for(let j=0;j<9;j++){
  let a=109+j*4,b=10+j*14
  oval(a,b,4,3,0x9f5c48);oval(a,b+1,3,2,j<5?0xffad55:ink)
  box(a+1,b,9,1,0xb86842)
 }
 for(let j=0;j<6;j++)box(30+j*4,15+j*14,50-j*3,2,0xba6b4b)
 // 近处被手指捏住的针和红线
 let x=224+R(4*sin(t)),y=43+R(3*cos(t*1.2))
 poly(ink,x-4,y,x,y-6,x+4,y-5,x+7,y,x-5,y+86,x-9,y+92)
 poly(0xe8a773,x-3,y,x,y-5,x+4,y-5,x+6,y,x-4,y+80,x-7,y+81)
 oval(x+2,y+6,4,10,0x543346);oval(x+2,y+6,3,9,0xfff7a0)
 line(x-3,y,x-10,y+79,0xfff0b3);line(x+6,y,x-4,y+87,0xffb15a)
 lampBloom(x,y+5,37,47,0xffe17d,.55)
 let ax=x,ay=y+7
 for(let j=0;j<154;j++){
  let r=j/154,b=R(y+7+sin(r*4.6+t*.5)*r*8-69*r+450*r*r-319*r*r*r),a=x+j
  line(ax,ay+1,a,b+1,0x76152e);line(ax,ay,a,b,0xfe4630);ax=a;ay=b
 }
 {
  let v=R(sin(t*1.7)*2),u=x-6
  poly(0x652337,u+4,144,u+21,96+v,u+43,94+v,u+77,144)
  poly(0xe88751,u+3,130,u+21,97+v,u+41,96+v,u+58,120,u+39,117,u+21,129)
  path(0xffd88a,u+13,114+v,u+21,96+v,u+37,96+v,u+46,104+v)
  poly(0xb4453b,u+13,111+v,u+21,105+v,u+36,102+v,u+29,109+v,u+16,124+v)
  poly(0x64253b,u-48,163,u-26,125+v,u-14,104+v,u-5,100+v,u+13,104+v,u+17,114+v,u+8,139+v,u+6,155)
  poly(0xcf614c,u-45,163,u-22,124+v,u-11,104+v,u-3,102+v,u+10,106+v,u+15,115+v,u+6,138+v,u+4,157)
  poly(0xffac67,u-22,124+v,u-11,104+v,u-3,102+v,u+10,106+v,u+13,110+v,u-3,106+v)
  poly(0xe48568,u-17,125+v,u-10,110+v,u,108+v,u+9,115+v,u+4,131+v,u-5,133+v)
  line(u-11,118+v,u-9,113+v,0xffd484)
 }
 // 线轴
 oval(388,130,29,5,ink)
 box(362,96,52,32,0xc33629)
 for(let j=0;j<26;j++)line(362,96+j,413,102+j,pick([0xff6a3b,0xce2b27,0x8e2833]))
 for(let j of [94,127]){oval(388,j,31,6,0x632034);oval(388,j-2,30,5,0xffbe67);oval(388,j-3,8,2,0x712634)}
}
fadeReel.nightwindow=t=>{
 skyRoad(8,t,341,29,108,14)
 for(let i=0;i<3;i++){
  let x=50+i*166
  serviceLamp(x,22,102,true)
  wire(x,22,x+166,22,18,ink)
 }
 paving(8,103,218)
 endRain(t,410,0xc3c5ff)
 // 橱窗的铁框、号牌、格栅
 for(let x of [0,312,455]){
  box(x,0,26,151,0x1a162c);box(x+2,0,9,151,0x542c42);box(x+3,0,1,146,0xea854e)
 }
 box(0,0,480,18,0x20152a)
 panel(102,4,112,28,ink,0xffb44d,0x812634,wood)
 center(102,11,112,'夜间窗口',0xffe696,5)
 lampBloom(156,14,101,32,0xff8634,.4)
 panel(356,14,70,37,ink,0x673647,0x27182e,0xc86242)
 micro(377,29,'02:00',C.gold);box(369,27,2,8,C.red)
 for(let i=0;i<9;i++){let x=31+34*i,a=x>101&&x<215?32:18;box(x,a,4,101-a,0x211429);box(x+3,a,1,101-a,0xa34d45)}
 for(let y of [54,97])box(23,y,292,3,ink)
 serviceLamp(267,22,97,true)
 // 取下雨帽的来人
 let b=R(2*cos(t*1.75)),hair=0x201935
 poly(hair,122,124,134,89+b,157,79+b,190,79+b,211,90+b,230,129)
 poly(0x674052,126,123,137,90+b,158,81+b,190,81+b,208,91+b,227,126)
 oval(174,64+b,22,26,hair);oval(174,69+b,16,19,0xd07458)
 poly(0xffbe72,174,51+b,188,55+b,190,71+b,183,85+b,173,88+b)
 poly(hair,155,53+b,165,42+b,186,47+b,197,53+b,190,61+b,179,55+b,167,63+b,162,57+b,159,69+b)
 for(let i of [-1,1]){let x=174+7*i;box(x-3,66+b,7,1,hair);box(x-1,68+b,3,mod(t,4.5)<.2?1:3,hair)}
 box(173,79+b,6,1,0x87263a)
 poly(0xa53736,151,83+b,170,87+b,196,81+b,198,90+b,176,98+b,152,90+b)
 lampBloom(197,62,88,83,0xff8d3e,.25)
 endWood(113,t,false)
 for(let i=0;i<3;i++)box(227+i*8,103-i*4,87,11,0x371f33)
 poly(0xb47452,81,117,161,111,285,117,258,154,63,146)
 poly(0xffdca0,89,115,163,108,269,115,245,146,78,142)
 line(173,110,150,146,0x864747)
 for(let j=0;j<6;j++){
  line(104-j,118+j*4,152-j*2,115+j*4,0xa96147)
  line(179-j*2,115+j*4,251-j*3,118+j*4,0x90514a)
 }
 const d=R(12*sin(.62*t))
 line(103,126,132+d,124,0xb22a25);line(103,127,132+d,125,0xb22a25)
 poly(0x240f20,132+d,124,71+d,114,65+d,107,80+d,108)
 poly(0x571b28,0,110,49+d,96,72+d,101,90+d,116,85+d,133,0,153)
 poly(0xdf8057,41+d,114,50+d,99,71+d,102,93+d,120,85+d,132,55+d,136)
 poly(0x9b3e3b,41+d,114,66+d,116,82+d,122,67+d,135,40+d,137)
 poly(0xfda86e,46+d,114,73+d,111,94+d,118,97+d,125,91+d,130,68+d,120)
 poly(0xfeaf7e,53+d,109,60+d,99,78+d,101,95+d,116,86+d,119,72+d,108)
 path(0xffd398,47+d,108,56+d,99,72+d,100,89+d,111)
 line(64+d,110,83+d,115,0x9d443c)
 line(52+d,122,76+d,130,0x753239)
 poly(0x28162d,0,114,43+d,97,56+d,145,0,157)
 line(43+d,98,54+d,139,0xe37948)
 line(89+d,121,93+d,123,0xffdb9e)
 path(0x783234,48+d,95,19+d,105,21+d,122)
 poly(0x803143,186,81+b,176,89+b,195,82+b,209,103+b,183,113+b,164,95+b)
 path(0xe77559,154,83+b,177,91+b,195,82+b,202,95+b)
 line(156,90+b,179,99+b,0x65233b);line(183,91+b,189,106+b,0x482039)
 redThermos(413,114,t)
}

