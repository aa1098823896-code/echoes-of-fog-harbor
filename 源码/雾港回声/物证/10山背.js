// 37—40。泵房的管、谷仓的斗和学校的格子纸。
function pipeLine(coords,gold=false){
 for(let i=-4;i<=4;i++)path((gold?brass:chrome)[Math.min(6,i+4)],...coords.map(t=>t+i))
}
function lantern(x,y,on=true){
 ringMark(x,y-21,22,V,3);stripe(x-8,y-24,16,24,[K,SIL,V],false)
 oval(x,y,31,6,K);poly(V,x-31,y,x-12,y-12,x+12,y-12,x+31,y)
 oval(x,y,31,4,on?J:SIL)
 if(on)oval(x,y+10,9,12,L)
 for(let d of [-1,1])stripe(x+d*20-3,y+2,6,38,brass,false)
 stripe(x-24,y+35,49,10,brass)
}
piece(144,[31,29,108,65],'左上来水，先向下走',()=>{
 capBox(25,29,115,67,0x53647e)
 pipeLine([21,58,84,58,84,101])
 box(72,49,25,19,I);circle(84,58,19,CH,RUST);ct(84,51,'二',L)
 path(J,55,67,60,62,55,57)
 path(J,98,79,98,91,93,85);line(98,91,104,85,J)
})
piece(145,[37,38,99,51],'两道下弯，走底下',()=>{
 blank(23,13,130,92,0xd8be90);dotGrid(33,19,14,9,8,0xb2916b)
 for(let i of [-1,1]){
  const x=88+i*37
  ringMark(x,42,12,BLUE,2);path(BLUE,x+5,38,x-1,35,x-5,42,x+1,43,x+1,49)
 }
 for(let i=0;i<2;i++)path(BR,51+i,56,51+i,78,125+i,78,125+i,62)
 path(BR,104,72,110,78,104,84)
})
piece(146,[42,24,100,69],'湿线从右上出去',()=>{
 line(27,40,152,26,SIL);path(G,119,23,126,29,120,35)
 stripe(45,56,52,45,[V,PALE,BLUE,0x5985a8,BLUE],false)
 oval(71,56,26,6,SIL);oval(71,56,22,4,I);ct(71,72,'茶',L)
 oval(71,40,2,3,PALE);p(71,39,L);oval(73,49,2,3,SKY)
})
piece(147,[24,44,122,42],'三只斗，九升、五升、四升',()=>{
 stationery('分粮票',3,0xf5c98d,1)
 for(let i=0;i<3;i++){
  const x=55+34*i
  ct(x,43,'大中小'[i],K);ct(x,62,['九升','五升','四升'][i],BR)
 }
 scrawl(40,87,74,1)
})
piece(148,[37,39,100,54],'两个人一共留两升',()=>{
 stationery('借宿单',3,0xe5c7a9,2)
 for(let j=0;j<2;j++){
  smallName(45,46+j*22,'旅客'+(j+1));markText(101,46+j*22,'壹升',BR)
 }
})
function smallName(x,y,str){
 markText(x,y,str,BLUE);box(x,y+13,tw(str),1,BLUE)
}
piece(149,[27,36,120,59],'三个小碗，每人一升',()=>{
 for(let i=0;i<3;i++){
  const x=[54,117,84][i],y=i<2?41:74
  porcelain(x,y,30,L)
  oval(x,y,23,9,L)
  for(let k=0;k<14;k++)box(x+ri(-16,16),y+ri(-6,1),3,1,0xcaa476)
  micro(x-3,y+7,'01',K)
 }
})
piece(150,[52,33,80,68],'最末一行五格全涂',()=>{
 blank(37,12,103,94,0xdcb490);dotGrid(60,28,5,5,13,0x8d5544)
 for(let j=0;j<5;j++){
  box(61+j*13,81,12,12,BLUE)
  micro(39,31+j*13,['1','3','1 1','1 1 1','5'][j],BR)
 }
 clipper(115,10)
})
piece(151,[35,23,101,73],'两边三格，中间两段',()=>{
 blank(36,13,105,92,BLUE)
 dotGrid(55,23,5,5,14,0x727495)
 for(let i of [0,2,4])for(let j=0;j<5;j++){
  const u=62+i*14,v=30+j*14
  const on=i===2?j!==2:j>1
  circle(u,v,5,I,on?J:V)
 }
})
piece(152,[60,13,54,42],'房顶只亮一格',()=>{
 cardPhoto(15,12,144,89,'1985')
 box(46,47,80,31,0x7a4342);poly(CH,38,49,83,24,130,49)
 box(80,32,8,7,J);box(84,16,1,9,K);box(76,18,17,1,K)
 smallBust(110,58,SIL,BLUE);smallBust(55,62,K,BR,0xf6b077,2)
})
piece(153,[37,35,106,58],'大川比安诚晚来',()=>{
 stationery('借宿簿',4,0xe6c194,4)
 for(let i=0;i<3;i++){
  const y=42+i*16
  tickMark(40,y+4,RD);markText(57,y,caseOf(40).puzzle[1][i],BLUE)
  if(i===0||i===2)markText(112,y,i?'早':'晚',BR)
 }
})
piece(154,[39,25,112,67],'保管员只来午后这次',()=>{
 for(let i of [0,1])oval(48+48*i,28,19,13,0xad5533)
 dial(72,61,37,14,0)
 slipN(111,28,'午后','秋娘',L)
})
piece(155,[47,33,85,69],'晚上接进了水泵房',()=>{
 lantern(75,50)
 blank(93,63,57,25,0xe9c997);ct(121,69,'泵房',BR)
})
piece(156,[57,30,59,55],'碎冰上漂着红果',()=>{
 porcelain(91,55,57,PALE)
 for(let i=0;i<8;i++)box(ri(57,108),ri(43,54),9,7,L)
 for(let i=0;i<5;i++)circle(ri(68,112),ri(44,53),4,BR,RD)
 box(70,65,42,16,L);ct(91,67,'凉饮',BLUE)
})
piece(157,[54,39,73,50],'借字下的谷印',()=>{
 blank(27,20,120,76);markText(44,35,'借三斗',K,2)
 handprint(107,69,RD)
 for(let j=0;j<13;j++)box(ri(84,118),ri(54,79),3,1,G)
})
piece(158,[42,46,89,43],'晒场的印',()=>{
 blank(39,24,96,66,0xf6cf99);scrawl(69,38,56,1);official(106,63,'晒场','39',0xb64a38)
 slipN(39,22,'借','粮',0xd6b379)
})
piece(159,[94,38,57,50],'椅子缺了半截扶手',()=>{
 cardPhoto(15,9,145,99,'1986 / 9')
 for(let j=0;j<2;j++)smallBust(44+32*j,65,K,j?RUST:BLUE,0xf2b371,j+1)
 panel(103,37,37,42,CH,G,BR,V);smallBust(121,58,SIL,K)
 box(99,66,15,4,BR);box(134,70,7,4,BR)
 for(let u of [102,137])box(u,70,3,14,BR)
})
