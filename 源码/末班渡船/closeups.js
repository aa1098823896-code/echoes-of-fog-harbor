// 两套原生场景的道具出现时段共用。剧情选择以行动时间戳生效，禁止倒灌进旧录像。
const setDressing={
 ticket:(d,m)=>d===1&&m>=1055&&m<1160,
 parcel:(d,m)=>d===2&&m>=670&&m<800,
 photos:(d,m)=>d===2&&m>=790&&m<916,
 clothes:(d,m)=>d===2&&m>=1028&&m<1175,
 paper:(d,m)=>d===4&&m>=432&&m<570,
 tape:(d,m)=>d===3&&m>=1020&&m<1110,
 cooler:(d,m)=>d===2&&anytime(m,clues.seal),
 switch:(d,m)=>(d>2||d===2&&m>=810)&&!visited('repair',d,m),
 aboard:(d,m,t)=>camera.state(t,d).echo||(!setDressing.switch(d,m)&&((visited('cupStory',d,m)||visited('cupQuiet',d,m))&&!(m>1360&&m<1395)||mod(t,4.1)<.38&&d!==1)),
 press:(d,m,t)=>visited('sold',d,m)||m>1330?0:t,
}
function cooler(x,y){
 box(x-12,y,25,16,ink);box(x-11,y+2,23,13,0xaed2bf);box(x-9,y+2,19,10,0xfff0ce)
 box(x-11,y+1,23,3,0x2d8490);box(x-5,y-4,10,5,ink);box(x-3,y-3,6,3,0x83655d)
 box(x-10,y,21,1,0xfff4c2);box(x-2,y+1,4,3,0x634648)
 oval(x+1,y+8,4,2,0x286e8b);p(x+3,y+8,cream)
 poly(0x285d76,x-2,y+8,x-6,y+6,x-6,y+10)
 box(x+9,y+5,2,9,0x77a19a)
}
function paperPlane(x,y,c){
 poly(ink,x,y+3,x+17,y,x+18,y+10,x+2,y+13)
 poly(c,x+1,y+3,x+16,y+1,x+17,y+9,x+2,y+12)
 path(0x865344,x+1,y+3,x+9,y+7,x+16,y+2)
 box(x+8,y+6,3,3,0xc53b34)
}
function homeObjects(d,m,t,s){
 if(setDressing.ticket(d,m)){
  const x=87,y=101
  box(x,y-2,18,6,0x222746);box(x+1,y-2,16,5,0x5ecfe4)
  box(x+1,y-2,15,1,0xadfff0);box(x+12,y-2,1,5,0x173663)
  for(let j of [1,3,4,7])box(x+j*2,y+2,1,1,ink)
  box(x+3,y,5,1,0x1d6993)
 }
 if(d>1||m>1370){
  if(visited('warn',d,m)||visited('post',d,m)){
   box(151,64,2,18,0xb9432d);path(0xfd6a33,152,67,157,65,161,69)
   poly(0xcd3a25,153,67,163,71,158,72,152,70)
  }
  if(visited('name',d,m)){
   for(let i=0;i<16;i++){
    let h=R(54+4*sin(i*.7))
    box(63+i*3,11,3,h,[0x592439,0x8b4541,0x6f2d3b][i%3]);box(63+i*3,10+h,3,2,0xedaf64)
   }
  }
 }
 if(setDressing.parcel(d,m))cooler(93,116)
 if(setDressing.photos(d,m)){box(41,54,11,8,0xf6c184);box(43,55,7,1,0xa55742);box(45,56,3,2,0xe87557)}
 if(visited('post',d,m))paperPlane(17,97,0xf4b976)
 if(d===3&&m>420&&m<1184){
  box(210,63,10,3,0xd66231);box(213,66,5,5,0xcb4f26)
  box(215,65,1,5,0xf8cf82)
 }
 if(d===4&&m>580){box(4,117,21,18,0x24192e);box(6,117,17,16,0xa1482d);box(12,114,6,3,ink);box(9,118,3,15,0xf4a24a)}
}
function extraObjects(cam,d,m,t){
 if(cam===1&&visited('badge',d,m))enamel(127,41,5,0xe89c46)
 if(cam===3&&visited('carbon',d,m)){
  poly(ink,113,117,135,119,132,136,111,134)
  poly(0x639bc2,114,118,134,120,131,135,112,133)
  for(let i=0;i<4;i++)line(116,121+i*3,i===3?123:130,122+i*3,0x23384a)
  box(127,130,3,3,0xb73628)
 }
 if(cam===3&&visited('sold',d,m)){
  for(let x of [17,24,31,38])line(x,48,x+23,94,0xd6af7f)
  box(35,69,11,6,0xb9342e)
 }
 if(cam===2&&visited('cold',d,m)){cooler(36,128);box(32,122,9,3,0xaafafa)}
}
function taskObject(o){
 const [x,y]=o.r
 switch(o.sprite){
 case 'mail':panel(x+1,y+4,23,17,ink,0xff9b58,0xcf3726,0x691e32);path(putty,x+2,y+7,x+12,y+14,x+22,y+7);box(x+10,y+12,4,4,amber);break
 case 'aid':panel(x+2,y+3,22,17,ink,0x8eefa5,0x228564,0x144941);box(x+11,y+6,4,11,0xfff6cb);box(x+7,y+10,12,4,0xfff6cb);break
 case 'lens':panel(x,y+6,26,15,ink,0x72bbdd,0x467ece,0x2c3669);box(x+4,y+4,7,3,ink);enamel(x+15,y+13,7,0x1a2442);break
 case 'brolly':line(x+13,y+6,x+13,y+21,ink);poly(0xffbb36,x+1,y+11,x+5,y+4,x+13,y+2,x+21,y+4,x+25,y+11)
  for(let j of [-1,1])line(x+13,y+2,x+13+j*6,y+11,0x763b31);break
 case 'box':panel(x+2,y+2,22,20,ink,putty,0xbb6d34,plum);line(x+5,y+5,x+19,y+18,ink);line(x+5,y+18,x+19,y+5,ink);break
 case 'bag':border(x+8,y+2,10,9,0xffce55);border(x+9,y+3,8,8,0xffde72);panel(x+3,y+8,20,13,ink,0xfca9df,0x8f437d,plum);break
 }
}
