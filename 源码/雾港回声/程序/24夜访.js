// 交班后的房间不加显像管。窗外、门缝、船舱，近景仍然只画原格。
function shoeAt(x,y,c,k=0){
 oval(x+15,y+1,41,7,0x170e21)
 let sh=mix(c,0x29122a,.64),hi=mix(c,0xffb46b,.54)
 poly(0x180f22,x-17,y-52,x+15,y-52,x+14,y-25,x+21,y-17,x+44,y-15,x+51,y-9,x+49,y-1,x+31,y+3,x-15,y+2,x-14,y-13)
 poly(c,x-15,y-52,x+13,y-51,x+12,y-22,x+21,y-15,x+44,y-14,x+49,y-9,x+48,y-6,x+34,y-2,x-13,y-4,x-11,y-19)
 poly(sh,x-15,y-50,x-5,y-49,x-7,y-18,x+1,y-9,x+38,y-4,x-12,y-5,x-11,y-16)
 oval(x-1,y-51,17,4,hi);oval(x-1,y-52,15,3,0x2e1a30)
 box(x-13,y-47,27,2,0xfbd27c);box(x+7,y-44,2,17,hi)
 box(x-10,y-4,56,2,0x522130);box(x+28,y-13,14,2,hi)
 for(let j=0;j<7;j++)box(x-10+j*8,y,5,2,0x44213b)
 for(let j=0;j<3;j++){let a=x+9+j*4,b=y-23+j*4;line(a-4,b+3,a+5,b,0xfadd92);box(a-4,b+3,3,2,0xb6755a)}
 path(0xfde19b,x+9,y-22,x-1,y-27,x+1,y-20,x+19,y-26,x+20,y-23,x+8,y-22,x+14,y-13)
 if(k)for(let j=0;j<6;j++)box(x+ri(-8,10),y-ri(6,38),1,2,0xf5a956)
}
function doorScene(t,b){
 seed=164
 for(let i=0;i<26;i++){
  let x=i*20
  box(x,0,20,150,pick([0x4c3140,0x3e293c,0x331f36,0x442c43]))
  for(let j=0;j<9;j++)box(x+ri(0,17),ri(-4,92),1,ri(21,51),0x322035)
 }
 box(82,0,318,94,0x160f1e);box(92,0,299,90,0xf6aa62)
 for(let j=0;j<4;j++)box(87,5+j*20,304,6,0x8f5b54)
 let k=b?23:0
 box(93,0,294-k,87,0x281932)
 for(let x=0;x<6;x++){
  let a=97+x*44
  panel(a,0,43,70,0x251023,0x5f3440,0x402135,0x422038)
 }
 box(86,76,301-k,10,0x623341);box(89,85,296-k,3,0x281733)
 for(let y=94;y<171;y++){
  box(0,y,480,1,mix(0x8e504e,0x26172b,(y-94)/77))
  let v=y-94
  box(98-v,y,285+v*2,1,mix(0xf89950,0x342034,v/70))
  for(let j=0;j<5;j++){let a=ri(67,415);box(a,y,ri(2,24),1,mix(read(a,y),0x4a253b,.48))}
 }
 for(let j=0;j<22;j++){
  let a=ri(141,367),x=ri(122,145)
  oval(a,x,ri(2,23),ri(1,3),0x823c43);box(a,x-1,ri(2,10),1,0xee7e50)
 }
 lampBloom(376,69,80,90,0xff8a3e,b?.45:.12)
 for(let j=0;j<4;j++)box(125+j*13,88,8,3,0x8b4840)
 if(b){
  poly(0x2f1930,364,6,383,1,387,59,375,87,362,88,370,55,365,40)
  box(366,40,21,5,0x723544)
 }
 shoeAt(181,123,0xab302d);shoeAt(239,134,0xc83928,true)
 if(b>=2){
  sheetOf(309,99,53,35,0xf2c890);box(315,103,29,2,P.mark)
  for(let j=0;j<6;j++)box(316,108+j*4,j===4?23:37,1,0x974f47)
  box(344,122,8,7,P.mark)
 }
 for(let j=0;j<4;j++){let a=165+j*53,h=mod(t*23+7*j,38);if(h<20){box(a,123+R(h),1,3,0xffb063);box(a,126+R(h),1,1,0xffe287)}}
 catAt(75,151,t,0x191324,0xb14d33)
}
function lateBoat(t,b=0,final=false){
 seed=461
 let day=final?1:0
 for(let y=0;y<=172;y++)box(0,y,480,1,gradient([[0,day?0x514561:0x19142f],[86,day?0xf8a667:0x9f5162],[98,day?0xffd892:0xa35958],[99,0x4c3a54],[155,0x1d1428]],y))
 let x=day?344:110,col=day?0xffe9af:0xffb896
 oval(x,54,day?32:18,day?32:18,col);lampBloom(x,54,95,72,0xff9145,.39)
 for(let i=0;i<68;i++){
  let a=mod(ri(-120,495)+t*1.8,640)-80,b=ri(16,90)
  box(a,b,ri(12,115),ri(1,3),mix(read(x,b),0xc2887a,.52))
 }
 for(let j=0;j<56;j++){
  let a=j*9-9,k=ri(53,91),cc=pick([0x583352,0x482d4c,0x50314a,0x6b3948])
  box(a,k,ri(8,23),98-k,cc)
  if(j%5===0)box(a+4,k-15,3,19,cc)
  for(let z=k+4;z<94;z+=5)if(rng()<.7)box(a+3,z,3,1,0xd8794d)
 }
 for(let j=0;j<1200;j++){
  let a=ri(-23,479),k=ri(99,160),color=abs(x-a)<ri(22,66)?0xf5a75c:0xa75a56
  box(a+R(sin(j+t)),k,ri(1,17),1,mix(0x26182f,color,rng()*.63))
 }
 gantry(39,42,48,96);gantry(421,49,-56,96)
 let u=(day?152:229)+R(2*sin(t*.74)),y=117+R(2*cos(t))
 oval(u,y+3,104,3,0x281832)
 poly(0x19142a,u-112,y-23,u+123,y-24,u+100,y-1,u-92,y)
 box(u-95,y-4,193,4,0xb13a36);box(u-109,y-25,226,2,0xf4773c)
 box(u-86,y-47,169,22,0x4c2940);box(u-91,y-49,177,3,0x261c32)
 box(u-48,y-66,65,19,0x502739);box(u-51,y-68,74,3,0x22152a)
 box(u-67,y-82,7,33,0x2d1830);box(u-68,y-81,9,7,0xd34a33)
 box(u+3,y-92,3,25,0x231a2c);box(u-8,y-83,26,2,0x29152c);wire(u+6,y-85,u+82,y-49,8,ink)
 for(let j=0;j<11;j++){
  let a=u-80+j*15
  box(a,y-43,11,12,0x211932);box(a+1,y-42,9,9,j%5?0xffaa56:0xc2604a);box(a+1,y-40,8,2,j%5?0xffd879:0xda784f)
  if(j===4&&b===0){oval(a+5,y-37,3,3,0x30192d);box(a+2,y-35,6,4,0x30192d)}
 }
 for(let j=0;j<5;j++)box(u-44+12*j,y-63,9,8,0xffd673)
 for(let j of [-85,-67,-22,18,63,91]){oval(u+j,y-16,3,3,0xce8655);oval(u+j,y-16,2,2,plum)}
 micro(u-52,y-18,'F O G     1 8',0xf8c18e)
 lampBloom(u+65,y-38,39,30,0xfe782f,.18)
 for(let i=0;i<16;i++){
  let a=u-73+i*11,k=y+ri(4,31)
  box(a+R(4*sin(t+i)),k,ri(4,14),1,0xe28448)
 }
 wire(5,104,u-79,y-19,b?8:22,0x161024,2)
 box(0,145,480,31,0x1b1224)
 for(let a of [21,387,451]){box(a,123,18,38,0x140f20);oval(a+9,124,9,4,0x412738);box(a-3,129,23,2,0x49283c)}
 if(!final&&b>=2){tapeBody(71,86,0,0xce4a33);wire(72,127,38,140,12,0xe7838b)}
}
function oldSpeaker(t,b,bowl=true){
 seed=476
 for(let j=0;j<9;j++){
  let y=j*20
  box(0,y,480,21,0x281933);box(0,y,480,19,pick([0x573046,0x432639,0x623440]))
  for(let k=0;k<48;k++)box(ri(0,480),y+ri(0,16),ri(3,47),1,pick([0x482538,0x49263c]))
 }
 for(let j=-1;j<=1;j++)poly(0x854447,216+j*112,0,260+j*112,0,162+j*112,159,91+j*112,159)
 lampBloom(239,88,194,112,0xf78349,.44)
 oval(168,135,108,14,0x341b30);coil(24,97,178,131,32)
 chamfer(92,28,174,104,16,ink);chamfer(94,28,170,95,14,0x4a3448)
 chamfer(98,26,161,90,12,0x574054);chamfer(100,26,156,83,10,0x342538)
 for(let i=0;i<3;i++)box(112,93+i*4,29,2,0x704657)
 let x=178,y=82
 oval(x,y,40,34,0x130f20);oval(x,y,38,32,0xba7043);oval(x,y,34,28,0x35213a)
 for(let j=0;j<10;j++){let p=.43+j*TAU/11;oval(x+R(cos(p)*28),y+R(sin(p)*23),5,5,0xe4bb8a)}
 oval(x,y,18,15,0xd7a070);center(x-20,y-6,40,'十八',P.ink)
 let u=b?118:24
 chamfer(98,u,171,22,9,0x130f20);chamfer(97,u-2,173,15,6,0x523442);box(109,u-1,131,2,0xe18750)
 for(let j of [112,252]){
  oval(j,u+16,24,18,0x1f1227);oval(j,u+14,22,17,0x563543);oval(j,u+9,19,11,0x382637);box(j-9,u,21,3,0x92554d)
 }
 if(!bowl)return
 oval(360,93,62,19,0x492437);oval(354,78,57,36,0xb75a48);oval(354,67,58,27,0xffd39a);oval(354,67,54,24,0x7a3835);oval(354,74,45,17,0xbb684a)
 for(let j=0;j<4;j++){line(327,75+j,433,36+j,j===0?0xffc36e:0x502937);line(334,78+j,450,52+j,j===0?0xffc56a:0x46243a)}
 if(b>1)tapeBody(353,89,1,0x7d5763)
}
function nightCaption(t,x=24,y=152,width=0){
 for(let j=-21;j<0;j++)shadeBox(0,y+j,480,1,0x120f20,(21+j)/21)
 box(0,y,480,270-y,0x120f20)
 if(t){type(x,y+2,t,C.gold,1,width);dotted(x,y+20,480-2*x,0x774354)}
}
panels.interlude=s=>{
 let e=thresholds[g.day],k=s.stage,t=ui.dim?4:ui.t
 ;({12:doorScene,24:lateBoat,36:oldSpeaker})[g.day](t,k)
 nightCaption(e.title)
 right(454,154,e.time,C.light)
 key('vault',402,7,63,20,'存档',()=>go('vault'),'charcoal')
 if(k<3){
  text(25,181,[e.lead,e.speak,e.truth][k],429,C.text,3,15)
  key('go',328,234,128,25,[e.action,e.inspect,'你怎么回答'][k],()=>{s.stage++;fx('press')},'lit')
  if(k)key('rewind',20,235,85,23,'往前一句',()=>s.stage--,'flat')
 }else if(k===3){
  for(let i=0;i<3;i++){
   let a=e.answers[i],y=177+28*i
   key('way'+i,23,y,158,25,a[0],()=>nightReply(i),'charcoal')
   type(194,y+6,cut(a[2],260),C.light)
  }
  key('rewind',18,7,87,20,'再听一次',()=>s.stage=0,'charcoal')
 }else{
  let a=e.answers[s.pick]
  text(25,182,a[1]+'\n'+a[3],425,C.text,3)
  key('go',328,234,128,25,'天亮了',nextShift,'lit')
 }
}

