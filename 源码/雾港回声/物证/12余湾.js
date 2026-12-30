// 45—48。堤外的盐、十二岁那支蜡烛和厨房里一直没收走的碗。
function routePanel(x,y,slots=5){
 panel(x-10,y-11,122,100,K,V,0x352838,Z)
 for(let j=0;j<25;j++){
  const u=x+(j%5)*25,v=y+floor(j/5)*20
  circle(u,v,6,I,0xb77449);circle(u,v,4,G,K)
  if(caseOf(48).puzzle[1].includes(j)){
   line(u-4,v-4,u+4,v+4,SIL);line(u-4,v+4,u+4,v-4,SIL)
  }
 }
}
function routePole(x,y,i,j,c){
 circle(x+i%5*25,y+floor(i/5)*20,7,c,K)
 circle(x+j%5*25,y+floor(j/5)*20,7,c,K)
}
function tableOrder(a,b,ss,bb){
 for(let j=0;j<2;j++){
  const u=55+66*j,co=j?b:a
  porcelain(u,56,34,co,0x563337)
  oval(u,55,25,7,j?bb:ss)
  for(let i=0;i<9;i++)box(u+ri(-18,18),ri(49,57),3,1,mix(co,J,.64))
  circle(u,31,12,CH,co);circle(u,31,5,V,J)
  micro(u-2,85,j+1,L)
 }
}
piece(176,[69,12,69,44],'西行两格，沿堤南下',()=>{mapSlip(45,4,'左左下',1);waves(31,75,PALE)})
piece(177,[39,29,68,66],'走到最西边下两格',()=>{
 mapSlip(45,7,'左左下下')
 sole(44,53,L);sole(46,82,L)
})
piece(178,[44,51,92,52],'右一步，再下一步',()=>{
 mapSlip(45,15,'右下')
 box(67,84,11,9,BR);poly(CH,64,85,72,78,80,85);box(70,86,3,4,L)
})
piece(179,[36,32,108,58],'内外两层孔板',()=>{
 for(let j=0;j<2;j++){
  const x=35+59*j
  stripe(x-7,19,62,9,brass)
  pinGlass(x,32,caseOf(46).puzzle[j+1],12,J,I,true)
  stripe(x-6,83,59,9,brass)
 }
})
piece(180,[36,32,110,64],'日期卡上下颠倒了',()=>{
 blank(23,13,127,89,0xd7bb92)
 markText(40,24,'十月十八日',CH)
 ringMark(83,66,23,BR,2)
 path(BR,65,42,83,43,76,56);path(BR,101,88,84,89,88,77)
 micro(76,63,'180',BLUE);box(29,19,6,78,RD)
})
piece(181,[62,20,77,56],'蜡烛后墙上的亮点',()=>{
 cardPhoto(21,11,134,93,'12   10 / 18')
 box(28,18,120,63,BLUE);pinGlass(70,22,shadowGoal(caseOf(46).puzzle),12,J,0x434466)
 for(let i=0;i<3;i++){
  const x=38+12*i
  box(x,68,6,16,0xf08044);oval(x+3,61,3,5,J);box(x+2,65,2,4,I)
 }
 markText(107,71,'离家前',L)
})
piece(182,[22,31,131,53],'白碗盛饭，红碗盛肉',()=>{
 tableOrder(sigColors[1],sigColors[0],L,BR)
})
piece(183,[34,26,117,63],'蓝碗两次，只放一次盐',()=>{
 flask(69,98,30,69,BLUE,L,'盐')
 slipN(104,24,'蓝','两次',PALE)
})
piece(184,[38,29,109,57],'黄碗的糕和白碗的饭',()=>{
 tableOrder(sigColors[2],sigColors[1],G,L)
 for(let i=0;i<3;i++)blossom(45+i*11,47,J,4)
})
piece(185,[24,12,128,46],'救护车走最上面一排',()=>{
 routePanel(38,17);routePole(38,17,5,9,RUST)
 path(0xff552c,38,37,38,17,88,17,88,37)
 box(31,30,14,14,BR);box(131,30,14,14,BR);ct(38,31,'救',L);ct(138,31,'医',L)
})
piece(186,[22,59,131,47],'家里往下，第四孔上转',()=>{
 routePanel(38,17);routePole(38,17,15,19,SKY)
 for(let j=0;j<2;j++)path(0x68beff,38+j,77,38+j,97,113+j,97,113+j,77,138+j,77)
 box(31,70,14,14,BLUE);box(131,70,14,14,BLUE);ct(38,71,'家',L);ct(138,71,'亭',L)
})
piece(187,[35,18,101,80],'两路不共用一个孔',()=>{
 blank(29,10,119,96,0xe9c9a4)
 dotGrid(46,19,5,5,16,0xb7845d)
 let q=caseOf(48).puzzle
 for(let j of q[1]){let u=54+(j%5)*16,v=27+floor(j/5)*16;line(u-4,v-4,u+4,v+4,K);line(u+4,v-4,u-4,v+4,K)}
 for(let [j,col] of [[5,RD],[9,RD],[15,BLUE],[19,BLUE]])ringMark(54+(j%5)*16,27+floor(j/5)*16,5,col,2)
 path(BLUE,54,75,54,91,102,91,102,75,118,75)
 path(RD,80,59,114,59,109,54);line(115,59,108,64,RD)
})
piece(188,[40,53,102,36],'两顶帽子换排骨',()=>{
 stationery('厨房留言',3,0xeaad7a,1)
 ct(91,43,'咸鱼　油饭',BLUE);ct(91,64,'两顶帽子',BLUE);badge(77,79,'排骨',RD)
})
piece(189,[32,26,111,58],'整句话都不许看',()=>{
 blank(32,22,110,74,0xeabe96)
 for(let j=0;j<4;j++){scrawl(44,34+j*14,85);box(40,32+14*j,92,8,BLUE)}
 ringMark(142,65,17,G,2);ringMark(142,65,15,BR);outline(136,59,11,11,G)
})
piece(190,[60,33,55,47],'两根筷子夹在一起',()=>{
 for(let u of [74,87])stripe(u,13,6,90,brass,false)
 stripe(56,44,56,18,chrome);circle(81,52,5,I,K)
 oval(126,39,15,24,G);stripe(121,55,10,44,brass,false)
 blank(62,70,72,20,L);ct(98,73,'勺子不要',BR)
})
piece(191,[30,63,115,36],'请易姨带上自己的椅子',()=>{
 stationery('新菜单',4,0xe6cd9e,4)
 scrawl(44,46,79,3);ct(88,69,'易姨，带上',BLUE);ct(96,84,'你的椅子',BLUE)
})
