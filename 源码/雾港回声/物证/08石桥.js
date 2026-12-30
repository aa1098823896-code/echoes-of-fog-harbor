// 29—32。邮戳不能重列，窗口的空洞不透出中间的字。
function flask(x,b,w,h,c,content,tagName){
 let y=b-h
 oval(x,b,w+4,6,Z)
 stripe(x-w/2,y-7,w,22,[BLUE,PALE,L,c,BLUE],false)
 stripe(x-w/2-2,y-12,w+4,10,[BR,G,RUST,CH],false)
 for(let j=0;j<h;j++){
  const u=R(w*(.46+.54*ramp(j,0,12)))
  stripe(x-u,y+j,u*2,1,[K,PALE,L,c,c,BLUE,K],false)
  if(j>=21&&j<h-6)box(x-u+6,y+j,2*u-12,1,content)
 }
 oval(x,b-4,w,5,BLUE);oval(x,b-5,w-3,4,c)
 if(tagName){box(x-w+4,y+33,w*2-8,19,L);ct(x,y+37,tagName,CH)}
 box(x-w+4,y+14,2,h-20,0xffedc9)
}
function loomMark(x,y,a,s=16,c=RD){
 panel(x-6,y-6,a.length*s+11,45,K,J,0xb8754a,BR)
 for(let j=0;j<6;j++)box(x,y+j*6,a.length*s,3,0xe9b57a)
 for(let j=0;j<a.length;j++){
  const u=x+s*j+2
  box(u,y-3,s-4,38,c)
  if(a[j]==='0'){
   for(let i=0;i<6;i++)box(u,y+6*i,s-4,3,L)
  }else{box(u+1,y-2,2,34,mix(c,J,.42));box(u+s-6,y-2,2,34,CH)}
 }
}
function slotFrame(x,y,a){
 panel(x,y,99,31,CH,J,0x975036,BR)
 for(let j=0;j<4;j++){
  const u=x+5+23*j
  panel(u,y+4,20,23,I,CH,0x512a2d,G)
  if(a[j]!==' '){box(u+2,y+6,16,18,L);ct(u+10,y+9,a[j],RD)}
 }
}
piece(112,[37,16,96,83],'初收落在第三列',()=>{
 blank(28,9,120,97,0xeed0a8)
 dotGrid(67,26,4,4,17,BR)
 for(let i=0;i<4;i++){
  ct(50,29+17*i,caseOf(29).puzzle[2][i],BLUE);micro(74+17*i,17,i+1,V)
 }
 ringMark(109,34,7,RD,2);box(106,32,7,4,RD)
})
piece(113,[31,29,121,69],'上车最左，过桥最右',()=>{
 capBox(26,33,113,56,0x723329);blank(31,32,110,52,0xebb374)
 dotGrid(70,43,4,2,15,V)
 ct(51,45,'上车');ct(51,60,'过桥')
 ringMark(78,50,6,RD,2);ringMark(122,66,6,RD,2)
})
piece(114,[37,48,102,48],'投递在初收左边一列',()=>{
 stationery('挂号单',3,0xd8c5ae,6)
 box(45,42,84,12,I);dotted(45,42,81,0xd5ab7a)
 ct(61,66,'投递',BR);ct(120,66,'初收',BR)
 path(RD,102,72,80,72,86,77);line(80,72,86,67,RD)
 line(88,58,88,90,V)
})
piece(115,[46,41,83,51],'空瓶三两，海水十六两',()=>{
 flask(78,96,28,72,0x91c1d2,0x6d95c4,'三两')
 slipN(100,30,'海水','十六',L)
})
piece(116,[44,41,92,54],'按原来毛重计价',()=>{
 stationery('退费单',4,0xc9d2d1,3);ct(84,42,'漏四两',BLUE)
 line(55,49,106,45,RD);badge(49,59,'按原毛重')
})
piece(117,[46,32,91,61],'木箱五两不上秤',()=>{
 capBox(23,32,118,65,0xba7442)
 for(let j=0;j<5;j++){box(26,34+j*12,112,2,BR);scrawl(35,40+j*12,93,1,0x845035)}
 for(let x of [32,122]){box(x,29,10,68,0xc18c56);screwAt(x+4,38);screwAt(x+4,89)}
 blank(55,47,54,27);ct(82,54,'五两',BR);line(60,48,101,73,RD)
})
piece(118,[24,37,58,40],'前两针压在横线下',()=>{
 for(let i=0;i<6;i++){
  let x=37+i*20
  box(x,25,2,65,PALE);path(SIL,x,25,x-3,20,x-6,23)
 }
 loomMark(29,39,'000000',20,I)
 blank(69,32,85,46,0xc29773);ct(111,48,'后四针待补',CH)
})
piece(119,[56,32,65,52],'中间两针先挑后压',()=>{
 cloth(31,21,110,70,true)
 stripe(27,23,119,71,[BR,0xcf4533,RD,0x972438])
 for(let j=0;j<28;j++){let x=31+j*4;box(x,20,2,75+j%3*2,j%2?RUST:BR)}
 loomMark(64,40,'10',23)
})
piece(120,[62,26,78,62],'最末两针在横线上面',()=>{
 for(let j=0;j<8;j++)for(let i=22;i<153;i++)p(i,50+j*3+10*sin(i*.09+j/5),j%2?RUST:RD)
 for(let j=25;j<156;j++)p(j,54-18*sin(j*.065),L)
 loomMark(73,28,'11',20)
})
piece(121,[58,45,103,47],'上行开窗是原与回',()=>{
 cutKey(46,36,73,2)
 slotFrame(54,58,'原  回');box(33,23,26,27,BLUE);oval(43,36,6,6,K)
 ringMark(32,42,13,G,2)
})
piece(122,[35,45,103,47],'下行开窗是亲与免',()=>{
 blank(22,19,132,79,0xe9c391);ct(88,28,'第二张窗格',BLUE,2)
 slotFrame(38,52,'亲  免')
})
piece(123,[29,36,118,65],'上面公章，下面指印',()=>{
 stationery('退件通知',4)
 official(65,57,'退','32')
 handprint(121,84,0x9c5e46);scrawl(48,87,45,1)
})
piece(124,[43,42,112,47],'邮票背面的收件名',()=>{
 mailFace('小蜥蜴','','蜥蜴爷爷','88-16')
 line(130,31,152,54,RD);line(130,54,152,31,RD)
})
piece(125,[52,43,86,55],'竹笛盒里装着膜',()=>{
 capBox(13,41,140,42,0x77312c);box(18,44,129,35,I)
 stripe(21,53,116,13,brass)
 for(let x of [28,34,92,99,118])circle(x,59,3,BR,I)
 ct(112,28,'竹笛',J);blank(46,59,54,27,0xdfd2bb);ct(73,65,'先还膜',BR)
})
piece(126,[40,38,103,55],'剪邮票的人',()=>{
 stationery('理发',3)
 scissors(45,46)
 markText(84,52,'他来',BLUE);markText(84,71,'剪邮票',BLUE)
})
piece(127,[41,23,95,48],'红布系着二齿钥匙',()=>{
 cutKey(48,39,72,2);cutKey(60,81,69,-1,SIL)
 poly(RD,50,38,36,18,17,27,44,39,26,59,42,63);box(38,31,11,12,BR);box(40,34,8,2,RUST)
})
