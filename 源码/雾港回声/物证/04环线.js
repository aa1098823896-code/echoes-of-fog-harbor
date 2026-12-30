// 13—16。环线上同一条路分别留在图、漆和票上。四联顺序不能凭房间顺序猜出。
function mapSlip(d,start,steps,tags=0){
 const p=caseOf(d).puzzle
 blank(36,10,105,96,0xe6c994,9)
 for(let col=0;col<5;col++)for(let row=0;row<5;row++){
  const x=56+16*col,y=24+16*row
  if(col<4)line(x,y,x+16,y,0xa97453)
  if(row<4)line(x,y,x,y+16,0xa97453)
  if(p[3].includes(col+row*5)){box(x-5,y-5,11,11,V);for(let j=0;j<4;j++)box(x-3+4*(j%2),y-3+4*floor(j/2),2,2,J)}
  else circle(x,y,3,BLUE,L)
 }
 let i=start
 let x=56+16*(i%5),y=24+16*floor(i/5)
 ringMark(x,y,6,RD,2)
 for(let a of steps){
  let u=x+({'左':-16,'右':16}[a]||0),v=y+({'上':-16,'下':16}[a]||0)
  for(let n=0;n<2;n++)line(x+n,y-n,u+n,v-n,RD)
  if(a==='左'||a==='右'){const f=a==='左'?1:-1;path(RD,u+8*f,y-3,u+5*f,y,u+8*f,y+3)}
  else{const f=a==='上'?1:-1;path(RD,x-3,v+8*f,x,v+5*f,x+3,v+8*f)}
  x=u;y=v
 }
 if(tags)micro(126,15,'N',RD)
}
function scissors(x,y,c=G){
 circle(x,y,10,I,c);circle(x,y,7,V,Z)
 circle(x+23,y,10,I,c);circle(x+23,y,7,V,Z)
 for(let j of [1,-1]){
  const u=x+11
  poly(c,u+8*j,y+5,u,y+27,u-3*j,y+25,u+3*j,y+5)
  poly(SIL,u,y+17,u-20*j,y+63,u-3*j,y+20);line(u,y+22,u-19*j,y+60,L)
 }
 screwAt(x+10,y+26)
}
piece(48,[43,70,62,32],'车库出发向右两格',()=>{mapSlip(13,20,'右右');clipper(31,8)})
piece(49,[40,23,88,64],'擦过三条街，朝上',()=>{
 stripe(83,43,15,66,chrome,false)
 panel(21,17,134,66,I,L,0x3d5786,0x172137)
 outline(26,22,124,56,PALE);markText(100,40,'北行',L)
 for(let i=0;i<3;i++){
  const y=69-i*16
  poly(0xffb656,52,y,65,y-12,78,y,71,y,65,y-5,59,y)
 }
 for(let i=0;i<37;i++){let x=ri(34,76),y=ri(34,72);line(x,y,x+3,y-ri(1,13),mix(SIL,0x9b4935,rng()))}
 for(let i=0;i<34;i++)box(ri(30,145),ri(73,87),ri(1,4),ri(1,3),L)
})
piece(50,[101,26,53,67],'红戳旁有并排两孔',()=>{
 blank(18,22,141,73,0xf2a86e)
 outline(22,26,133,65,V);dotted(101,26,63,V,true)
 markText(32,36,'环线站票',K);markText(31,65,'码头托儿所',BR)
 official(128,50,'终点','86');circle(119,79,5,BR,I);circle(138,79,5,BR,I)
 micro(35,51,'#261 / 4',V)
})
piece(51,[47,10,76,78],'大堂钟，夜里十一点四十五',()=>{
 cardPhoto(26,9,124,97,'23:45 / 09 16');dial(87,50,34,23,45,BLUE);clipper(127,7)
})
piece(52,[35,42,108,45],'再过三十五分钟才封车',()=>{
 stationery('扣车罚单',4,0xd6bda0,1)
 ct(89,44,'拍照后',BLUE);ct(89,61,'三十五分钟',RD,1)
 badge(104,79,'封车');micro(45,85,'B-042',BLUE)
})
piece(53,[63,33,75,50],'取车日比照片晚一天',()=>{
 for(let i=0;i<4;i++)for(let j=0;j<2;j++){
  let u=49+24*i,v=28+j
  line(u,v+21,u+14,v,i%2?BR:G);line(u+14,v,u+25,v+21,i%2?BR:G)
 }
 blank(24,46,131,38,0xeab883)
 for(let y of [49,79])box(26,y,128,2,RD)
 markText(35,58,'取车　9月17日',K)
 wax(137,61,15)
})
piece(54,[42,44,91,48],'黄棠的章避开了末班',()=>{
 stationery('调车章',0,0xd6ccbc,2)
 dotGrid(39,46,3,1,32)
 for(let j=0;j<3;j++)ct(55+32*j,80,['早班','午班','末班'][j],K)
 for(let a of [56,87,119]){ringMark(a,62,12,RD);if(a!==119)scrawl(a-7,58,12,2,RD);else ct(a,56,'黄',RD)}
 line(108,50,131,74,BLUE);line(108,75,131,51,BLUE)
})
piece(55,[44,38,85,51],'先修钟，才出车',()=>{
 stationery('维修时条',4,0xe3c19a,1)
 ct(91,43,'严石　修钟',BLUE)
 path(RD,91,57,91,71,85,65);line(91,71,97,65,RD)
 ct(91,76,'司机　出库',BLUE)
})
piece(56,[58,52,61,52],'铃响过才轮到阿右',()=>{
 for(let i=0;i<3;i++)box(18,20+i*7,108,5,0x6e3a30)
 stripe(126,17,13,80,chrome,false)
 ringMark(85,35,12,G,2);circle(85,79,10,I,G)
 poly(I,52,81,63,60,67,45,85,35,103,45,107,60,118,81)
 for(let i=0;i<36;i++){
  let w=16+R(14*pow(i/35,2.4))
  stripe(85-w,44+i,w*2,1,brass,false)
 }
 stripe(50,77,70,7,brass);line(85,82,86,109,BR);slipN(122,29,'阿右','末',0xdebf86)
})
piece(57,[32,27,110,68],'左下进，绕上排，再往右',()=>{
 panel(24,18,127,81,V,RUST,0x302039,CH)
 for(let [u,v,i] of [[26,77,1],[136,77,-1]]){stripe(u,71,13,10,chrome);lampEye(u+6,76,true,i>0?0xf34525:0xfcc143)}
 for(let k of [0,1,2,3,4,5,6])path([BR,0xa66d3d,J,L,G,0x8d5335,BR][k],36,75+k,54+k,75+k,54+k,33+k,111+k,33+k,111+k,76+k,139,76+k)
 for(let x of [52,110])for(let y of [45,68]){box(x-5,y-5,18,9,I);box(x-3,y-4,14,7,SIL)}
})
piece(58,[37,23,100,71],'四只弯头的黄铜触点',()=>{
 blank(20,12,136,92,0x404b69);dotGrid(29,20,14,8,8,0x626481)
 for(let j=0;j<4;j++){
  let x=88+(j%2?27:-27),y=54+(j>1?19:-19),a=j%2?-1:1,b=j>1?-1:1
  for(let i=0;i<3;i++)path(i===1?BLUE:L,x+i*a,y+b*13,x+i*a,y+i*b,x+a*19,y+i*b)
  circle(x+18*a,y,5,K,G);circle(x,y+b*11,4,K,G)
 }
 micro(114,92,'4 X 90',L)
})
piece(59,[39,28,106,62],'七枚旧表发条',()=>{
 capBox(29,33,110,61,0x83362d)
 for(let i=0;i<7;i++){
  let x=46+(i%4)*25+(i>=4?12:0),y=49+floor(i/4)*24
  circle(x,y,11,CH,Z)
  for(let j=0;j<73;j++){let a=j*.25,r=j*.125;p(x+r*sin(a),y+r*cos(a),j%6<4?G:J)}
 }
 blank(63,14,52,19);ct(88,17,'给右手',BR)
})
piece(60,[88,38,61,55],'月票章右下角空了',()=>{
 blank(23,23,126,68,0x96bad2)
 outline(29,29,114,56,BLUE);ct(61,36,'月票',BLUE,2)
 for(let j=0;j<5;j++)oval(36+j*10,73,3,3,I)
 official(113,59,'西口','09')
 poly(0x352739,114,92,150,47,156,101)
 line(115,91,149,48,L)
})
piece(61,[62,43,76,46],'还差五分钟',()=>{
 stationery('到站记录',3);dial(71,69,29,8,55);markText(105,63,'五分',RD)
})
piece(62,[37,40,108,46],'写给父亲的便条',()=>{
 stationery('工匠便条',3,0xf3ce8d,6)
 ct(90,46,'今晚不开工',BLUE);ct(90,65,'别等我',BLUE,1)
 scrawl(106,89,32)
})
piece(63,[44,14,92,55],'圆钳口刻着右',()=>{
 for(let j of [-1,1]){
  for(let k=-3;k<=3;k++){
   path(k===2?L:SIL,88+j*7+k,19,88+j*12+k,28,88+j*12+k,39,88-j*22+k,88,88-j*28+k,96)
   line(88-j*5+k,65,88-j*28+k,96,k===-2?RUST:BR)
  }
 }
 circle(88,51,9,CH,G);ct(88,45,'右',CH)
})
