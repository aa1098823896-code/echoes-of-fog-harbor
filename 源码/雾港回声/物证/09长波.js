// 33—36。声音一律保留可读的刻线、短长与时刻。
function lineWave(x,y,w,h,t,col,sign=1){
 let a=y
 for(let i=0;i<w;i++){
  const b=y-R(sign*phaseBand((i+t)*TAU/60)*h)
  line(x+i,a,x+i,b,col);a=b
 }
}
function beaconPlate(i,n,m){
 const [base,c,bg]=[[0x70413e,BR,0xf6d2a4],[0xb05b3e,BLUE,0xced1c4],[0x98572e,0x733534,0xd29f5e]][i]
 if(i===2){
  panel(21,13,134,90,Z,J,bg,base);tacks(29,21,119,74)
 }else blank(21,13,134,90,bg,9)
 dotGrid(31,24,6,6,11,mix(c,bg,.69))
 for(let j=0;j<6;j++)for(let k=0;k<6;k++)if(k>j)box(32+k*11,25+j*11,10,10,mix(SKY,bg,.29))
 let x=i===1?91:36,y=i===2?84:29
 circle(x,y,5,I,c);ringMark(x,y,7,RD)
 ct(125,29,n+'台',c);ct(125,55,m+' 段',K)
 for(let u=0;u<m;u++)box(106+6*u,77,4,5,c)
 if(i===1)clipper(135,8)
}
function longShort(x,y,s,d,color=J){
 for(let i=0;i<s.length;i++){
  let x1=x+i*d
  if(s[i]==='.')oval(x1,y,3,3,color)
  else if(s[i]==='-')chamfer(x1-8,y-3,17,6,2,color)
  else{box(x1-6,y-3,13,6,0x716172);box(x1-4,y-1,9,2,K)}
 }
}
function bulb(x,y,c=J){
 for(let i=0;i<5;i++)oval(x,y,21-i,23-i,[I,c,G,L,c][i])
 chamfer(x-11,y+10,22,22,4,c)
 path(BR,x-3,y+19,x-6,y-4,x-1,y+1,x+3,y-4,x+7,y-1,x+4,y+18)
 for(let i=0;i<3;i++)stripe(x-12,y+20+5*i,24,6,chrome)
 oval(x-9,y-9,3,5,L)
}
piece(128,[29,54,116,43],'两条轨错开三格',()=>{
 capBox(19,25,134,68,0x754232)
 panel(25,31,121,55,CH,G,I,BR)
 dotGrid(29,36,11,5,10,0x4b3847)
 lineWave(29,50,111,9,0,J);lineWave(29,69,111,9,15,0xec6b52)
 for(let i=0;i<3;i++)box(36+i*5,79,3,4,L)
 micro(95,77,'3 / 12',0xf0b478)
})
piece(129,[35,33,108,58],'红线上升，金线下降',()=>{
 blank(22,15,132,86,BLUE)
 dotGrid(30,25,14,8,8,0x53607a)
 lineWave(36,49,104,15,0,0xfc6244);lineWave(36,49,104,15,0,J,-1)
 box(37,80,103,1,L);box(37,79,103,1,L)
 micro(96,69,'A + B',PALE)
})
piece(130,[44,38,93,49],'两秒以后是碗声',()=>{
 stationery('鼓点',4,0xd6c8ae,6)
 longShort(50,51,'-  ..',20,K);ct(89,72,'停两秒',RD)
})
piece(131,[26,16,122,73],'甲台左上，五段',()=>beaconPlate(0,'甲',5))
piece(132,[74,18,71,69],'乙台右上，四段',()=>beaconPlate(1,'乙',4))
piece(133,[25,47,118,47],'丙台左下，六段',()=>beaconPlate(2,'丙',6))
piece(134,[22,38,80,45],'两点是两声短哨',()=>{
 for(let x of [31,95])stripe(x,39,51,34,brass)
 stripe(27,38,7,36,chrome)
 for(let u of [46,66])circle(u,57,5,J,I)
 path(K,78,39,73,49,83,51,79,57,81,63,77,73)
 path(K,97,39,92,49,102,51,98,57,100,63,96,73)
 for(let j=0;j<4;j++)box(112+j*9,50,4,18,I)
 micro(47,81,'01 + 02',J)
})
piece(135,[51,27,95,59],'中间两次是长哨',()=>{
 stripe(41,13,7,91,brass,false)
 poly(0xb33831,47,17,88,25,142,17,142,78,91,85,47,78)
 poly(0xd9533a,54,26,83,31,79,80,54,76);poly(0x94282e,91,28,110,26,107,79,89,83)
 longShort(77,50,'--',37,L);micro(81,68,'03 / 04',J)
})
piece(136,[72,49,82,47],'最后是短哨接长哨',()=>{
 tapeBody(28,19,1,BLUE)
 blank(37,60,118,37,0xe2ab6a)
 longShort(48,76,'    .-',19,K);micro(119,89,'05 06',BR)
})
piece(137,[28,17,121,88],'五点整，拨快八十分',()=>{
 dial(66,57,41,5,0,BLUE)
 slipN(109,24,'快','八十',0xf2c788)
 line(126,15,130,43,V)
})
piece(138,[54,39,88,57],'家里接的是三点班',()=>{
 metalWire()
 porcelain(72,61,39)
 path(K,19,42,33,51,92,38,118,47,153,42)
 box(113,79,42,23,BLUE);badge(116,79,'三点',L)
})
function metalWire(){
 for(let v=1;v<=5;v++){
  const co=v>3?BR:SIL
  path(co,10,31+v,57,22+v,109,44+v,157,35+v)
  path(co,17,81+v,68,94+v,142,68+v,161,79+v)
 }
}
piece(139,[34,22,110,64],'凌晨，通话十八',()=>{
 capBox(23,31,118,59,0x794030)
 tapeBody(35,35,.36,BR)
 blank(37,23,97,21,L);ct(86,27,'凌晨　十八',BLUE)
 ct(111,70,'满',L);ringMark(114,73,9,SKY)
})
piece(140,[49,32,82,36],'冰糖梨和给夜班的红纸条',()=>{
 porcelain(86,57,55,L)
 for(let i=0;i<5;i++)oval(ri(55,115),ri(43,57),11,9,0xe6b757)
 box(46,59,86,23,RD);ct(89,64,'夜班的姑娘',L,1)
})
piece(141,[46,48,85,49],'把卖米挪到午后',()=>{
 stationery('节目表',4,0xcac4ac,4)
 ct(85,43,'卖米　清晨',BLUE);line(84,49,125,49,RD)
 path(BR,110,55,110,68,115,63);line(110,68,105,63,BR);ct(110,71,'午后',RD)
})
piece(142,[98,37,61,55],'直接换插头',()=>{
 bulb(59,48,0xfcd577)
 path(I,57,84,83,91,102,66)
 chamfer(96,42,30,31,6,I);stripe(125,48,16,5,brass);stripe(125,63,5,5,brass);stripe(139,71,16,5,brass)
})
piece(143,[34,31,111,28],'细柄瓷勺上有字',()=>{
 for(let i of [0,1]){
  const y=i?77:39
  stripe(48,y-4,95,i?15:8,[0xc6c0b4,L,SIL])
  oval(43,y,23,13,0xc6b6a6);oval(42,y-2,20,11,L)
  if(!i){box(81,y-6,45,14,L);ct(103,y-6,'丁家',BLUE)}
 }
})
