// 21—24。四行孔板用的正是复原台上能旋转的两片，合影里的光也按原位置留下来。
function pinGlass(x,y,a,n=10,on=J,off=I,r=false){
 if(r)panel(x-6,y-6,n*4+11,n*4+11,I,L,SIL,V)
 for(let i=0;i<16;i++){
  const u=x+i%4*n,v=y+floor(i/4)*n
  box(u,v,n-1,n-1,off)
  if(+a[i]){box(u+1,v+1,n-3,n-3,on);box(u+1,v+1,n-3,1,L)}
 }
}
function littleSun(x,y,r=8){
 circle(x,y,r,CH,0xef6736)
 for(let i=0;i<9;i++)line(x+cos(TAU*i/9)*(r+2),y+sin(TAU*i/9)*(r+2),x+cos(TAU*i/9)*(r+5),y+sin(TAU*i/9)*(r+5),BR)
}
function ivoryGull(x,y,d=1){
 poly(L,x-17,y+4*d,x-6,y+2*d,x,y-4*d,x+7,y-4*d,x+12,y+1*d,x+4,y,x,y+4*d)
 poly(L,x-3,y,x-13,y-12*d,x+2,y-2*d,x+8,y-8*d,x+4,y-1*d)
 line(x+9,y,x+15,y+d,0xdf813f);p(x+6,y-2*d,I)
}
function waves(x,y,c){
 for(let i=0;i<3;i++)for(let j=-12;j<13;j++)p(x+j,y+i*5+2*sin(j*.5),c)
}
piece(80,[47,18,90,84],'缺角向下的镜片',()=>{
 panel(44,20,74,76,I,SIL,BLUE,I)
 pinGlass(60,24,caseOf(21).puzzle[2],16,0xffdc8e,0x59647e,true)
 poly(0x342c40,111,94,131,94,131,75)
 path(J,109,93,128,74);line(53,39,69,23,PALE);line(56,42,72,26,PALE)
 for(let j=0;j<31;j++)box(ri(119,147),ri(83,100),2,1,j%2?SIL:BLUE)
})
piece(81,[27,22,119,72],'两层透光的孔',()=>{
 let q=caseOf(21).puzzle
 negative(17,20,139,77,2)
 pinGlass(31,36,q[1],11);pinGlass(99,36,q[2],11)
})
piece(82,[85,23,56,52],'合照右侧的光点',()=>{
 cardPhoto(17,10,142,95,'20:35  SHOW')
 box(26,19,123,56,0x523249)
 pinGlass(96,25,shadowGoal(caseOf(21).puzzle),10,L,0x643649)
 smallBust(52,64,K,BR,0xe59771,2);smallBust(77,66,K,BLUE,0xf1b980,1)
 for(let j=0;j<5;j++)circle(96+10*j,83-j%2*3,5,I,K)
})
piece(83,[32,40,115,52],'开场三声蓝红蓝',()=>{
 stationery('开场锣经',4,0xe5b584,4)
 for(let i=0;i<3;i++){
  let u=56+34*i
  circle(u,58,12,I,sigColors[[3,0,3][i]]);circle(u,58,4,BR,J)
  ct(u,77,i===1?'红':'蓝',K)
 }
})
piece(84,[46,22,96,70],'最后熄灭的白灯和黄灯',()=>{
 for(let i=0;i<4;i++){
  let u=35+i*35
  const col=[0x62414a,L,0xffbb32,0x3a425c][i]
  box(u,12,2,26,G);box(u-5,31,11,9,BR)
  circle(u,58,17,K,mix(col,Z,.66))
  circle(u,58,14,G,col)
  if(i===1||i===2){circle(u-3,54,5,mix(col,L,.56),L);ct(u,83,i,L)}
 }
 box(17,14,141,6,0x9b4e35)
})
piece(85,[33,40,104,38],'三声后补上两声',()=>{
 stationery('幕间',2,0xeecea0,0)
 ct(84,47,'三声　再两声',BLUE,1);ship(96,79,BLUE)
})
piece(86,[23,23,91,67],'先紧两根，再松一根',()=>{
 stripe(19,21,136,10,brass)
 for(let i=0;i<6;i++){
  let x=31+i*23
  const s=i===2||i>3
  if(s)path(SIL,x,30,x+8,68,x,88)
  else line(x,30,x,88,J)
  circle(x,87,5,CH,s?V:G)
  if(i<4)micro(x-2,96,i+1,J)
 }
 poly(0x8d4841,11,68,21,48,21,31,27,21,46,28,43,40,31,41,28,58)
})
piece(87,[89,24,63,72],'最外两根都没绷紧',()=>{
 stripe(22,24,130,12,brass)
 for(let i=0;i<6;i++){
  const x=32+i*22
  if(i<4)line(x,34,x,91,SIL)
  else if(i===4)path(J,x,34,x-11,75,x,92)
  else{path(J,x,34,x+2,49,x+6,49,x+3,53);path(J,x,65,x+3,70,x-1,90)}
  circle(x,92,5,I,i>=4?V:G)
 }
 for(let x of [136,148])line(x-3,55,x+3,58,0xfa6033)
})
piece(88,[51,22,74,42],'里子里多缝的那道线',()=>{
 poly(0x7a3a36,55,26,121,26,158,65,132,78,119,63,117,99,55,99,55,63,38,79,14,66)
 poly(0xc65832,59,30,117,30,151,64,131,72,116,55,115,89,60,89,60,55,37,74,19,63)
 oval(87,30,19,10,I)
 path(G,64,28,88,59,109,28);path(G,61,28,88,63,116,28)
 for(let i=0;i<18;i++)box(67+i*2,49+floor(cos((i-8)*.18)*11),1,1,K)
 cloth(60,81,55,12,true);blossom(88,70,J,5)
})
piece(89,[54,42,98,49],'三齿依次是浪、日、鸟',()=>{
 circle(37,45,22,CH,G);circle(36,43,12,BR,I)
 stripe(49,36,101,20,brass)
 for(let i=0;i<3;i++){
  const u=57+33*i
  panel(u,51,30,34,CH,J,0xde944a,BR)
 }
 waves(72,61,BLUE);littleSun(105,68,7);ivoryGull(139,70)
})
piece(90,[47,29,89,58],'红日下是七，鸟下倒着六',()=>{
 blank(26,21,124,78,0xa1b2b7)
 littleSun(60,48,15);ivoryGull(116,50,-1);ct(60,73,'7',RD);ct(116,73,'9',K)
 for(let i=0;i<6;i++)oval(44+i*18,30,ri(1,3),ri(1,2),i%2?L:RD)
})
piece(91,[17,29,140,63],'波浪在三，白鸟倒挂',()=>{
 negative(12,22,152,72,3)
 waves(40,48,PALE);littleSun(86,53,10);ivoryGull(138,52,-1)
 ct(40,66,3,L);micro(99,86,'#03',J)
})
piece(92,[54,21,71,65],'绢花的红珠',()=>{
 stripe(84,51,7,57,brass,false)
 blossom(86,47,0xf2b698,20);blossom(86,47,RD,8);circle(86,47,6,K,0xea331a);oval(84,45,2,2,J)
})
piece(93,[81,28,72,60],'插头折了一脚',()=>{
 for(let i=0;i<6;i++)path(i<2?I:V,7,64+i,32,48+i,58,55+i)
 chamfer(42,33,66,54,8,I)
 for(let j=0;j<4;j++)box(47+j*5,44,3,33,0x453748)
 panel(68,39,38,42,V,SIL,K,Z);screwAt(85,58)
 stripe(107,43,31,8,brass);stripe(107,70,5,8,brass)
 stripe(129,76,22,8,brass);line(129,78,125,81,J)
})
piece(94,[43,48,91,47],'鞠躬的人写在青字左边',()=>{
 stationery('最后一幕',4)
 ct(107,58,'青',BLUE,2);oval(80,55,6,6,I)
 path(I,57,88,57,69,72,57,80,75);line(57,69,63,88,I)
})
piece(95,[49,36,83,57],'糕饼留的油圈',()=>{
 blank(18,22,138,76,0xe0b588);micro(31,30,'FOG   23',CH)
 box(31,37,113,1,K)
 for(let i=0;i<3;i++)scrawl(32+i*39,43,31,8)
 for(let j=0;j<5;j++)ringMark(92,60,25+j,mix(0x975221,G,j*.1))
})
