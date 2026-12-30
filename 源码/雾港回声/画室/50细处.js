// 远景、钟面、台案和地板的生活物件。物证和人物按各自的遮挡顺序画在它们前面。
function boatsOnHorizon(m,t,L,water,dark,lit,red,light){
 if(airRoom===1){
  const q=mod(m,15),shift=R(4*sin(m*.27))
  for(let i=0;i<2;i++){
   let x=i?217-shift:190+shift,y=water+3+i*4+R(.55*cos(m*2+i))
   const blink=i?q>3&&q<3.38||q>3.6&&q<4:q>2.25&&q<2.59||q>2.97&&q<3.18
   box(x-6,y,13,1,dark);box(x-4,y+1,9,1,dark)
   box(x-3,y-3,6,3,i?red:lit);box(x-2,y-2,4,1,dark)
   box(x,y-5,1,2,dark)
   if(blink){box(x-1,y-5,3,1,0xfff9ac);box(x,y-6,1,3,0xffdc80);box(x,y+3,3,1,light);p(x-1,y+5,light)}
  }
 }else{
  let x=87+R(4*cos(.17*m)),y=water+8+R(.75*sin(2*m))
  box(x-10,y-1,20,2,dark);box(x-8,y-1,16,1,red);box(x-8,y+1,16,1,dark)
  box(x-6,y-5,11,4,lit);box(x-7,y-6,13,1,red)
  for(let i=0;i<4;i++)box(x-5+3*i,y-4,2,2,dark)
  box(x-2,y-8,2,2,dark)
  for(let j=0;j<3;j++)box(x-5+R(2*sin(m+j)),y+3+j*2,11-j*4,1,light)
  box(108,y-2,15,2,dark);box(109,y-6,2,13,dark);box(116,y-3,2,10,dark)
  box(108,y-3,13,1,red);box(109,y-6,2,1,light);line(x+8,y-2,109,y-5,dark)
  oval(115,y-10,1,2,dark);box(115,y-8,2,6,dark);box(113,y-10,4,1,lit);line(116,y-7,110,y-5,dark)
 }
}
function dailyObjects(s,front=false){
 const old=seed,id=floor(s.c/4),f=livedIn[id]
 if(f){seed=4423+177*s.c;f(s,front);seed=old}
}
const livedIn=[]
livedIn[0]=({c,d,m,t},front)=>{
 const brown=0x502637,navy=0x202038,red=0xaa3333,orange=0xe16936,chalk=0xffdfa1
 if(c===1&&!front){
  // 钟与右下方的刻度窗同在第三班停住。
  for(let i=0;i<116;i++){
   let a=i*TAU/116
   p(46+19*cos(a),58+19*sin(a),i<70?orange:0xe79650)
  }
  for(let i=0;i<4;i++)p(45+R(19*cos(i*.22+4)),58+R(19*sin(i*.22+4)),chalk)
  for(let j=0;j<3;j++)line(37+14*j,108,35+j*14,111,chalk)
  box(57,91,1,10,0xf8ad5b)
  if(sin(m*1.7)>.65)p(63,100,0xffbe53)
 }else if(c===2&&!front){
  path(0x192337,221,88,221,82,231,82,231,88,221,88,226,85,231,88)
  path(0xf2b967,221,82,226,85,231,82);box(221,87,9,1,0x93bed0)
 }else if(c===2&&front){
  box(19,102,5,8,brown);box(19,102,5,5,orange)
  path(navy,23,104,18,102,18,91,22,87,42,87)
  line(22,88,41,88,chalk);box(36,89,3,2,orange)
  path(chalk,18,98,23,96,26,97)
 }else if(c===3&&!front){
  for(let j=0;j<4;j++)for(let n=0;n<7;n++){
   let x=12+n*10,y=18+j*8
   if((n+j)%3===1){box(x,y,6,4,brown);box(x,y,4,1,0xf0bd78)}
   if(j===3&&n===2){box(x-1,y-1,8,6,0xffda96);path(navy,x,y,x+2,y+3,x+4,y)}
  }
  const b=R(3*sin(m*.31))
  box(227,20,3,2,navy);p(228+b%2,19,chalk);p(226,21,navy);p(230,22,navy)
  for(let [j,color] of [navy,0x405886,red].entries()){
   let x=138+j*9,y=73-j%2*3
   panel(x,y,9,10,navy,0xf3a055,color,0x471d27)
   box(x+2,y-2,5,3,brown);box(x+2,y-2,5,1,orange);box(x+2,y+3,5,4,chalk);box(x+2,y+4,3,2,color)
   if(j===2)box(x+6,y,1,3+floor(mod(m,7)),red)
  }
 }
}

// 市口的账本都带着用过的痕迹。鱼秤下面垫着两只袜子，面摊的矮凳用拆下的门槛补齐。
livedIn[2]=({c,d,m,t},front)=>{
 const chalk=0xffe4b8,fire=0xf06d39,sauce=0x762735,red=0xb1262c,ebony=0x21192e,rose=0xe27875
 if(c===8&&!front){
  path(chalk,38,61,38,70,35,72,35,75,38,76,40,74)
  for(let j=0;j<2;j++){
   let x=28+j*10,y=76+j,a=j?rose:0x7094b6
   box(x,y,7,6,a);box(x+2,y+3,8,4,a);box(x,y,7,1,chalk);box(x+6,y+5,4,1,chalk)
  }
  oval(39,46,2,2,red)
  box(219,18,4,4,sauce);p(220,20,fire)
  let l=R(2*sin(m*.84))
  path(red,141,91,147+l,87,150+l,90,144,97,138,101)
  box(135,101,7,2,red);p(142,90,chalk)
 }else if(c===9&&!front){
  for(let i=0;i<3;i++){
   let x=45+i*6,y=40+i*5
   box(x,y,4,6,0xfab55f);box(x,y,4,1,0xb94424);box(x,y+2,3,1,0xe47630)
  }
 }else if(c===9&&front){
  for(let j=0;j<2;j++){
   box(165+j*5,115,2,3,0x371928)
   line(165+5*j,116,171+6*j,102,j?chalk:fire)
  }
  // 移门拆下来的一片实木托住脚尖
  box(27,166,33,7,0x321827)
  for(let x of [29,54]){box(x,164,4,7,0x92532e);box(x,164,1,7,0xe99148)}
  box(26,169,38,3,0xae7240);box(26,169,38,1,0xf8b977)
  box(29,171,6,1,sauce)
 }else if(c===10&&!front){
  const a=R(5*ramp(sin(m*.42),.1,.91))
  box(73,27,6,12,0x352031);box(74,37,7,1,0xd1934d)
  for(let j=0;j<2;j++)line(73+4*j,26,73+4*j+a,38,0xb47732)
  line(73+a,38,79+a,38,0xe3b469);box(79,30,6,10,chalk);p(81,31,ebony)
  oval(189,123,12,3,ebony);oval(189,121,12,3,0xf1cf99);oval(189,121,10,2,0x926358)
  box(185,120,7,2,0x7a9fb4);p(191,121,ebony);p(192,121,chalk)
  for(let i=0;i<5;i++)line(196+i,123,194+i,126,0xa1948f)
 }else if(c===10&&front){
  for(let [x,y] of [[28,122],[34,127],[24,128]]){
   oval(x,y,3,4,0xffb33d);oval(x,y,5,2,0xffcd5a);oval(x,y,2,2,0xac471f);p(x-2,y-1,chalk)
   line(x,y+4,29,141,0x567452)
  }
  poly(0xe5b690,17,134,29,138,39,135,36,146,19,145)
  for(let i=0;i<4;i++)line(21,137+i*2,30,139+i*2,0x7c4c4b)
  box(31,138,4,5,0x96634f);p(32,139,chalk);p(33,141,chalk)
 }else if(c===11&&front){
  for(let i=0;i<3;i++){
   let x=12+21*i,y=140+3*i
   for(let j=0;j<=i;j++)path(sauce,x,y,x-3+j*2,y-3,x-6+j,y-1,x,y)
   box(x,y,2,2,red)
   if(i>0)line(x+1,y+1,x+3+i,y+5,0xd84a32)
   if(i===2)line(x-1,y,x-4,y+3,red)
  }
 }
}

// 第四区的两只钟用班表分钟计时。换乘时刻、灯位和乘客要看同一座钟。
livedIn[3]=({c,m,t},front)=>{
 if(front){
  if(c===12){
   for(let i=0;i<22;i++){
    const a=2.9+i*.069
    p(26+R(17*cos(a)),140+R(17*sin(a)),i%4?0xe0ba92:0xaa614a)
   }
  }
  return
 }
 const chalk=0xfbd8a2,flare=0xe47345,dark=0x291e32,lead=0x773b44
 if(c===12){
  for(let x of [15,22]){
   oval(x,53,1,1,0xcf9e8a)
   path(0xc39f91,x-3,56,x,55,x+3,56)
   path(0xce9d8b,x-2,61,x,57,x+2,60);box(x,54,1,4,chalk)
  }
  for(let i of [3,4,9]){
   let x=179+10*(i%5),y=58+15*floor(i/5)
   box(x+1,y+1,6,7,0x865556);box(x+1,y+1,6,1,0xde945f)
   line(x+1,y+5,x+6,y+2,0x653b41);box(x+2,y+6,3,1,0x663546)
   if(i===3&&mod(m,18)<4){box(x+1,y,6,5,0xc28b69);p(x+4,y+5,chalk)}
  }
 }else if(c===13){
  for(let [x,y] of [[169,34],[200,26]]){
   let a=(m-1)*PI/30,b=(m-1)*PI/360
   dialArt(x,y,13,b-PI/2,0xffdea8)
   line(x,y,x+8*sin(a),y-8*cos(a),lead)
   oval(x,y,1,1,0xa3382e)
   p(x-6,y-6,chalk)
  }
  box(10,96,42,3,dark);box(10,98,41,1,0xc66a46)
  for(let j=0;j<17;j++)p(11+j*2,97,mix(lead,chalk,sin(m*1.69+j*.35)*.4+.45))
  for(let j=0;j<3;j++)line(67+j,105-j,72+j,101-j,j===1?flare:chalk)
 }else if(c===14){
  box(144,90,5,3,0x9b2925);box(144,93,5,1,0xffb78c)
  oval(146,89,3,4,0x492037);p(145,87,flare)
 }else if(c===15){
  for(let i=0;i<2;i++){
   let x=22+3*i,y=103-i*2
   box(x,y,2,3,chalk);box(x,y+4,2,1,chalk)
  }
  path(0xdb7e44,202,20,202,18,207,18)
  box(202,48,13,2,0x562433)
 }
}
livedIn[4]=({c,m,t},front)=>{
 const chalk=0xffe5ae,ivory=0xfff4d6,fabric=0xb85c53,navy=0x354467,ink=0x2d2234
 if(c===16&&!front){
  shortCord(24,13,21,50,3,0xb39075);path(chalk,20,50,21,54,26,54,26,50,20,50)
  line(21,51,27,54,0xc29062)
  signage(113,58,'家',0xffecbb,0,false,.56)
  for(let j=0;j<12;j++)if(j%2)p(114+j,71+R(2*cos(j)),0xdbc4ab)
 }else if(c===17){
  if(front){
   for(let i=0;i<3;i++){let v=137+i*5
    box(197,v,33,2,0x774540)
    for(let j=198;j<229;j+=5)box(j,v,2,1,0xe8a46b)
   }
   return
  }
  for(let j=0;j<2;j++){
   let x=149+16*j
   for(let i=0;i<4;i++)box(x+1+i*3,26+j*4,2,1,j?0x9f3433:ivory)
  }
  const a=TAU*ramp(mod(m,6),.98,6)
  for(let j=0;j<8;j++){
   const b=a+j*TAU/8,x=25+15*sin(b),y=96+15*cos(b)
   p(x,y,j===6?ink:ivory)
  }
 }else if(c===18&&!front){
  path(0xe9bcc2,8,61,8,40,32,40,32,62)
  box(12,58,19,4,0xe0b590);box(13,59,10,1,0x633139);box(26,59,3,2,0xba343a)
  oval(171,22+R(5*sin(t*1.6)),2,2,0xffb555)
  p(170,21+R(5*sin(t*1.6)),ivory)
  box(192,105,15,7,ink);box(193,105,13,4,0xb47135);box(194,106,9,1,chalk);p(206,107,ivory)
 }else if(c===19){
  if(front){
   poly(ivory,23,109,52,106,55,112,24,113)
   line(28,109,47,108,0xe48272);line(30,111,39,110,fabric)
   return
  }
  for(let i=0;i<2;i++){
   let x=192+i*11
   line(x-2,95,x+1,97,navy);line(x+1,97,x+2,94,navy);p(x+1,95,ivory)
  }
 }
}
livedIn[5]=({c,m,t,d,cast},front)=>{
 const verm=0xd73838,bone=0xffe2b5,metal=0xf9b560,shade=0x461934
 if(c===20){
  if(!front){
   for(let i=0;i<3;i++)path(i===0?0xfab583:0xc37c80,78+i,66,79+i,64-i,81+i,64-i,82+i,65)
   poly(verm,205,32,214,29,213,34,210,40,206,40,208,37,205,36)
   line(207,33,212,31,shade);p(212,36,bone)
   for(let [x,y] of [[211,26],[213,27],[215,35],[216,37],[211,40]])box(x,y,2,1,0xe59773)
  }else{
   for(let i=0;i<2;i++){
    let x=46+i*23,y=158+i
    oval(x,y+4,12,2,ink);box(x-8,y-5,6,7,shade);oval(x+1,y,11,4,shade);oval(x+1,y-1,10,3,i?0x97323b:0xd34441)
    box(x-7,y-4,13,2,shade);box(x-6,y-4,5,1,metal)
    if(!i){box(x+6,y-3,4,3,bone);box(68,147,3,2,bone);for(let a=0;a<14;a++)p(53+ri(0,7),154+ri(-6,8),bone)}
   }
  }
 }else if(c===21&&!front){
  line(49,47,60,46,shade);line(49,48,57,48,shade)
  if(mod(t+.7,4.9)>.3){box(51,47,6,1,bone);box(53+R(1.5*sin(t*1.55)),46,2,2,ink)}
  for(let x of [90,158])for(let y of [8,27]){box(x,y,2,1,shade);p(x+1,y-1,bone)}
  for(let i=0;i<5;i++)p(203+3*i,96+R(1.5*sin(i)),0xe0a867)
 }else if(c===22&&!front){
  for(let i=0;i<3;i++)line(57,30+i,62-i,29+i,i%2?0xe98c44:0x8f4734)
  const x=150,y=54
  path(0x281934,x+1,y+2,x+1,72,x+6,72,x+6,55)
  box(x+2,y+3,3,15,0xbc583b)
  for(let j=0;j<4;j++){
   let u=x-6+j*3,v=y-[10,13,12,8][j]
   box(u-1,v-1,4,y-v,shade);box(u,v,2,y-v,0xe5955a);box(u,v,1,3,bone);box(u,v+4,2,1,0x833735)
  }
  line(x-7,y,x-11,y-5,ink);line(x-7,y+1,x-10,y-4,metal)
  oval(x-2,y,6,6,shade);oval(x-2,y,5,5,0xda8245);box(x-6,y-3,2,4,metal);oval(x-1,y+3,2,2,shade);p(x,y+2,metal)
  line(x+4,51,x+11,44,0xffaca2);line(x+7,50,x+11,46,bone)
  for(let j=0;j<2;j++){
   let a=155+9*j,b=105-j
   box(a,b-9,11,9,shade);box(a,b-8,10,7,bone);path(0xb06a54,a,b-8,a+6,b-4,a+9,b-8)
   p(a+5,b-5,verm);p(a+6,b-5,verm)
  }
  path(shade,179,100,180,100,180,98,177,98,177,102,181,102,182,97)
 }else if(c===23){
  if(!front){
   for(let i=0;i<7;i++){let x=179+i*7;box(x,62,2,2,shade);p(x,62,bone)}
   for(let i=0;i<4;i++){let x=133+i*4;box(x,92+i,1,4+i%2*4,0xbe5448);p(x,96+i+i%2*4,0xff9871)}
  }else{
   for(let [x,y] of [[13,128],[34,150]]){
    oval(x,y,4,3,0xeda873)
    for(let i=0;i<4;i++)line(x-3+i*2,y-2,x-4+i*2,y-5-(i&1),0xf6bb80)
    line(x+2,y,x+6,y-3,0xe98a58)
   }
  }
 }
}
livedIn[6]=({c,m,t,d,cast},front)=>{
 const russet=0xa84839,ash=0x776279,ivory=0xffebbd,coal=0x2a1e30
 if(c===24){
  if(front){
   for(let j=0;j<24;j++)box(ri(5,45),ri(138,153),ri(1,3),1,pick([ash,coal,0x54354a]))
   poly(0x1c1424,14,146,25,140,30,142,31,146,21,150)
   path(0xaa795f,15,147,21,150,31,146,30,143)
   for(let i=0;i<3;i++)line(21+i*3,146-i*2,23+i*3,148-i*2,0x553046)
  }else{
   for(let x of [29,66]){
    box(x,97,13,5,0x6d2832);box(x,97,12,1,0xe47038)
    if(m>=985){box(x+2,94,10,7,0x9d7570);box(x+1,94,12,2,ivory);box(x+4,93,5,1,ink);p(x+3,97,ivory)}
   }
   box(180,32,7,3,0xe02833);path(0xf74038,184,33,188,29,189,32,184,33,190,38+R(2*sin(t*2)))
   line(181,33,184,32,0xff9661)
  }
 }else if(c===25&&!front){
  for(let i=0;i<2;i++){
   let x=74+i*77
   box(x,39,23,9,0x7d3441)
   for(let j=0;j<6;j++)box(x+ri(-2,1),39+j,ri(21,24),1,j===1?0xb74337:0xaa3b35)
   box(x+4,45,2,4,0x9a3836)
  }
  for(let j=0;j<76;j++){const a=TAU*j/76;p(31+12*sin(a),54+12*cos(a),j<33?0x372334:0x724048)}
  poly(coal,195,86,211,86,214,91,211,106,207,109,199,107,195,104)
  poly(0x503343,196,87,211,88,211,99,207,106,200,104,196,100)
  panel(197,89,15,9,ink,0xb77258,0x48647e,0x792d2f)
  line(199,95,205,91,0xafaebe);line(203,94,208,91,0xffd786);p(209,94,ivory);box(198,100,2,2,0xab765c)
 }else if(c===26){
  if(front){
   for(let j=0;j<45;j++)p(181+mod(j,15)*3,140+floor(j/15)*4+R(2.5*sin(j*.22)),j%2?0xe59653:0x824533)
   path(0xf2af64,210,140,220,146,216,150,206,150)
  }else{
   panel(15,93,22,16,coal,0xf2955b,0x472839,ink)
   oval(24,100,7,6,ink);oval(24,98,6,5,0xc51e27);box(21,95,6,2,0xff7340)
   p(20,97,ivory);box(28,99,4,2,coal);box(31,100,7,1,0xfeb44d);oval(39,101,3,3,0xd37739);p(39,101,coal)
  }
 }else if(c===27){
  if(front){
   box(220,116,25,20,ink);box(221,117,23,18,0xc6aea4)
   box(223,118,15,17,ivory);box(221,120,23,2,0x3c4f76);box(221,131,23,1,0x3c4f76)
   oval(232,116,13,5,ink);oval(232,115,12,4,0x645477)
   for(let i=0;i<10;i++)line(223+2*i,114,223+2*i,117+(i%2),0xeee0c9)
   box(228,110,9,3,ink);box(229,110,6,1,ivory)
   path(0x624057,221,122,226,128,239,128,244,122)
   box(228,127,9,3,0xa33728)
  }else{
   line(43,73,43,79,coal);box(39,76,2,4,0xf0bc68);p(45,76,ivory)
   let y=32-R(ramp(cos(t*.8),.4,.95)*10)
   box(115,y,73,3,russet)
   for(let x of [118,135,153,171]){box(x,y,4,2,ivory);line(x+2,16,x+2,18,ink)}
  }
 }
}
livedIn[7]=({c,m,t,d,cast},front)=>{
 const leaf=0xf1d595,lit=0xffedc4,blue=0x376090,red=0x983237,shadow=0x432535
 if(c===28&&!front){
  panel(21,22,31,16,ink,lit,leaf,0xc27452);signage(24,24,'海',0x584568)
  box(44,24,6,7,blue);box(45,25,3,4,0x74aece);p(46,26,lit)
  box(37,32,11,1,0xa26e63);box(38,34,7,1,0xa26e63)
  poly(lit,22,32,26,36,22,36)
  for(let j=0;j<4;j++)for(let i=0;i<4;i++)if(i!==2||j!==2){
   let x=190+19*i,y=24+15*j;box(x-1,y-3,2,3,0x472630);p(x,y-3,0xc88049)
  }
  box(214,47,15,11,0xa1543f);box(215,49,13,3,ink);box(214,53,16,1,0xe39553)
 }else if(c===29){
  if(front){
   for(let x of [21,45]){
    let y=x===45?139:134
    poly(0xede2b9,x-4,y-3,x+4,y-3,x+4,y+3,x,y+6,x-4,y+3)
    poly(blue,x-3,y-2,x+3,y-2,x+3,y+2,x,y+4,x-3,y+2)
    box(x-2,y,5,1,lit);p(x,y+1,lit);p(x,y-1,lit)
   }
  }else{
   for(let i=0;i<3;i++){
    let x=11+25*i
    box(x,62,19,6,leaf);for(let j=1;j<17;j++){let b=R(3.1+1.2*sin((j+17*i)*.26)+.7*cos(j*.76));box(x+j,67-b,1,b,0x945049)}
    p(x+13,63,red);box(x+15,64,2,3,red)
   }
   box(109,78,3,1,lit);p(109,79,lit)
   for(let i=0;i<7;i++)p(94+2*i,81+R((94+2*i-111)*sin(t)*.062),0xe07637)
  }
 }else if(c===30){
  if(front){
   panel(178,132,15,11,0x743146,0xe8ae5d,0x99353b,0xcf6349)
   for(let i=0;i<5;i++)line(179+i*3,133,180+i*3,140,i%2?lit:0xfb7d53)
   poly(leaf,41,119,57,115,61,128,45,131);line(45,121,52,119,red);line(46,124,56,121,shadow)
   path(0xc9384a,37,126,51,127,60,123,68,122,71,128)
  }else{
   path(0xfbdab2,19,25,23,31,19,36,26,41,19,46);path(0xffaa57,21,45,27,46,28,52,25,54,23,52,24,48)
  }
 }else if(c===31&&!front){
  poly(lit,18,97,23,91,39,92,43,98,34,100)
  path(blue,23,93,26,96,31,94,33,97,37,95);p(33,95,red)
  line(221,71,227,78,0xf0b567);line(237,71,227,78,0xf0b567)
  oval(228,78,5,5,shadow);oval(228,78,4,4,0x8b8094);box(226,75,4,1,lit);box(227,77,2,2,shadow);p(225,79,0xb8a6a9)
 }
}
livedIn[8]=({c,m,t,d,cast},front)=>{
 if(front)return
 const bone=0xffebc2,red=0xbe3240,lead=0x61294b,wire=0xf5b365
 if(c===32){
  const a=t*1.19
  box(224+R(7*sin(a)),24+R(7*cos(a)),3,3,bone)
  oval(92,27,2,5,0x9b233c);p(91,25,0xd9705c);oval(157,28,2,5,0xf64f48);box(156,25,1,4,0xffb471)
  oval(122,89,3,9,0x190f24);box(120,84,2,10,0x6c475f);p(121,84,bone);p(120,85,wire);p(121,93,wire)
 }else if(c===33){
  if(cos(m*.13)>.42)for(let i of [-1,1]){
   let x=42+3*i,y=i===1?17:14
   oval(x,y,2,1,lead);p(x+i,y-1,ink);p(x+i*2,y-1,ink);box(x,y+1,1,2,lead)
  }
  path(ink,131,69,135,61,147,61,152,69)
  panel(131,67,22,16,0x311c31,0xd08248,0x7c3542,0x4e2737)
  path(0xdc8641,132,70,141,73,151,70);box(139,71,5,4,wire);p(141,73,ink)
  line(153,58,155,79,wire);line(154,65,158,61,wire)
  shortCord(154,66,148,78,7,0x412539)
 }else if(c===34){
  oval(65,81,3,3,0xdc9454);oval(65,81,2,2,lead);p(64,79,bone)
  box(33,87,11,6,0xe6a565)
  for(let i=0;i<5;i++)line(34+2*i,88,34+2*i,91,0x7c4d40)
 }else if(c===35){
  for(let side of [-1,1]){
   let x=141+side*11
   path(lead,x-side*3,41,x+side*4,36,x+side*4,30,x+side,28)
   path(red,x+side*4,33,x+side*7,31,x+side*6,27)
   path(lead,x,39,x+side*6,39,x+side*7,42)
   path(lead,x,43,x+side*5,43,x+side*9,47)
   path(lead,x,45,x+side*5,48,x+side*4,50)
  }
  path(lead,131,40,134,37,147,37,152,40,149,46,134,46,131,40)
  line(136,36,136,33,red);line(145,36,145,33,red);p(136,33,ink);p(145,33,ink)
 }
}
livedIn[9]=({c,m,t,d,cast},front)=>{
 const lit=0xffe2b4,dark=0x482236,red=0xa63226
 if(c===36){
  if(!front){
   poly(dark,25,46,35,46,35,54,41,57,41,61,25,61)
   box(26,47,8,13,0xa65e48);box(32,56,7,4,0xba785a);box(26,48,8,1,lit);line(29,50,29,55,0xda945b)
  }else{
   for(let i=0;i<5;i++)p(196+i,132-R(cos(i)),0xc49677)
   if(mod(m,.92)>.65)path(lit,204,125,208,126,213,125)
  }
 }else if(c===37){
  if(!front){
   for(let i=0;i<3;i++){
    let x=(mod(m,38)<11?80:98)+17*i
    box(x,62+i*3,7,4,red);box(x,62+i*3,7,1,0xff985d);box(x+6,63+i*3,1,3,dark)
   }
   path(red,24,56,39,60,52,58);line(32,57,36,62,lit)
  }else{
   if(mod(m,63)<10){
    oval(171,103,13,6,0xd98237);oval(171,103,12,5,0x713b34);micro(165,101,'071',lit)
    box(160,104,4,1,lit);box(181,103,2,1,lit)
   }
  }
 }else if(c===38){
  if(!front){
   signage(47,60,'回家',lit,3)
   box(61,65,15,8,0x37344b)
   for(let i=0;i<3;i++)box(62+ri(0,6),66+2*i,ri(2,7),1,0x685a63)
  }else{
   panel(125,144,15,9,dark,0xf3b362,0xbd7255,0x7e3e36);micro(129,146,'28',lit)
   p(124,150,0xd09c57);line(140,146,144,146,red)
  }
 }else if(c===39&&!front){
  path(0xf64530,235,58,232,54,233,50,228,49)
  oval(235,60,3,3,0xffc94e);oval(235,60,1,1,dark);box(234,62,2,6,0xffcb78);box(236,65,2,2,lit)
  shortCord(33,94,31,102,4,dark)
  panel(25,102,13,16,dark,0xe19f5b,lit,0xb8633f)
  line(31,107,31,114,0x45512f);line(28,109,33,111,0x861f2f);oval(31,107,2,2,red);p(31,107,0xffbf57)
  box(27,115,3,1,red);box(33,115,3,1,red)
 }
}
livedIn[10]=({c,m,t,d,cast},front)=>{
 const tea=0xce7c55,lit=0xffe1b2,shade=0x332039,red=0xbe3037
 if(c===40){
  if(front){
   oval(186,92,4,2,lit);oval(186,92,3,1,tea);line(187,93,189,93,red);p(189,92,red)
   oval(44,165,4,3,shade);oval(44,164,3,2,0xf5ae42);p(42,163,lit);box(44,164,2,1,0x95383a)
   for(let x of [35,53,89])box(x,169,4,2,tea)
  }else{
   let v=R(2*ramp(sin(t*.36),.4,.94))
   path(0xff974f,241,14,241+v,76,241,104)
   path(0xffd883,242,35,242+v,76,242+v,88)
  }
 }else if(c===41&&!front){
  for(let i=0;i<2;i++){
   let x=157+i*28
   box(x,31,22,1,0x5a6192);box(x,36,22,1,0x555995);box(x,29,22,2,0xf6c794)
   for(let k=0;k<4;k++)p(x+k*2,30,shade)
  }
  for(let x of [20,44]){
   box(x,41,8,8,lit);box(x+1,42,6,1,red);for(let j=0;j<2;j++)box(x+1,44+j*2,5,1,0x8d6164)
  }
 }else if(c===42&&!front){
  for(let i=0;i<3;i++){
   let y=40-i*5,x=167+i%2*2
   box(x,y,12,5,shade);box(x+1,y,11,3,0x7691a9);box(x,y,13,1,lit);p(x+6,y+1,tea)
  }
  line(160,37,172,26,0xd7a69b)
 }else if(c===43){
  if(front){
   panel(91,95,14,15,shade,tea,0x646573,0x422239);box(94,98,8,2,ink)
   for(let i=0;i<2;i++){oval(95+i*5,104,2,2,0xf0c177);p(94+i*5,103,lit);p(95+i*5,104,0xa76435)}
   for(let y of [132,147]){box(158,y,38,1,0x4b2336);box(158,y+1,22,1,0x994539)}
  }else{
   for(let j=0;j<7;j++){
    let x=9+j*9
    box(x+1,106,4,5,0x905143);box(x+2,107,1,3,lit);p(x+4,108,0xf6b362)
   }
  }
 }
}
livedIn[11]=({c,m,t,d,cast},front)=>{
 const shade=0x43243a,bone=0xffeed2,gold=0xffc04f,red=0xab3332
 if(c===44){
  if(front){
   const shine=ramp(m,719,722)*ramp(m,731,725)
   oval(215,147,7,7,0xd59176);oval(216,147,6,6,shade);box(209,148,14,5,shade)
   oval(217,149,3,3,mix(0x804a58,bone,shine))
   if(shine>0)spotlight(218,148,8,8,0xffce75,.56*shine)
   for(let x of [14,54])for(let i=0;i<3;i++)line(x-3+i*2,126,x-5+i*3,129,gold)
  }else{
   for(let i=0;i<8;i++){
    let u=35+i*22,v=R(45-i+18*sin((u-12)/207*PI))
    oval(u,v,2,2,shade);p(u,v,bone)
   }
  }
 }else if(c===45){
  if(!front){
   panel(199,18,26,17,shade,0xe4954c,0x8b323b,ink);box(201,21,22,12,0x361b2d)
   micro(202,23,'19',bone);box(215,28,5,5,0xffad6c);box(217,26,1,2,bone)
   line(110,29,110,35,0x71283a);line(112,29,112,37,red)
  }else{
   for(let i=0;i<20;i++)box(ri(10,46),ri(137,144),ri(1,4),2,pick([bone,0xf59351,0xd86736,0xc74132]))
   oval(35,141,7,3,shade);oval(35,140,7,3,bone);oval(35,139,5,2,0xab7167)
  }
 }else if(c===46){
  if(!front){
   const now=mod(m,60),food=(m>=683&&m<790||m>=1010&&m<1155)
   if(food&&now<25){
    const a=TAU*now/12.5,x=31+R(9*cos(a)),y=47+R(4*sin(a)),k=sin(a)>0?-1:1
    poly(shade,x-k*2,y,x-k*6,y-3,x-k*6,y+3)
    oval(x,y,4,2,shade);box(x,y-1,2,1,0xffa759);p(x+2*k,y,bone)
   }
   path(bone,236,24,237,23,239,23,240,25,238,27,238,29);p(238,31,bone)
  }else{
   let beat=mod(m,26),i=beat<12?0:1,v=R(10*sin(PI*ramp(beat,8,18)))
   if(beat<12||beat>14)for(let x of [15,18]){
    line(x+21*i,107-v,x+21*i,89-v,bone)
    box(x+21*i,95-v,1,3,red)
   }
  }
 }else if(c===47){
  if(front){
   for(let i=0;i<2;i++){
    let x=182+37*i,y=139-4*i
    box(x,y-1,18,4,bone)
    for(let j=0;j<2;j++)for(let u=0;u<2;u++)box(x+1+u*8,y-1+j*2,5+i,1,0x8f604e)
   }
   path(0xf1aa61,220,114,222,111,225,116,229,113)
  }else{
   line(148,53,151,57,bone);line(151,53,154,57,bone)
   poly(0x823037,160,49,166,47,166,75,160,73)
   box(161,50,4,15,0x65354b);p(163,67,gold);line(161,55,164,52,0xf7bd75)
   path(0xfde2c4,30,66,32,69,36,68,33,66,30,70,28,75);p(28,76,shade)
  }
 }
}
