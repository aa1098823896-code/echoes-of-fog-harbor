register(160,68,101,'台','照',IV,()=>{
 photoCard(V)
 for(let j of [1,5]){b(j,-12,4,7,D);b(j+1,-11,2,3,U);b(j,-6,1,2,D);b(j+3,-6,1,2,D)}
 e(-5,-10,5,5,K);e(-5,-10,4,4,WN);ribbon(K,-8,-8,-5,-10,-2,-12)
 b(-6,-2,5,1,RD)
})
register(161,178,106,'台','稿',WN,()=>{
 page(21,17,WN);number(-8,-13,'0806',K);b(-9,-7,18,1,BL)
 shortLines(-7,-5,16,2,U,2)
 for(let i=0;i<6;i++)b(-9+i*3,-18,1,4,K)
})
register(162,99,125,'台','带',G,()=>{
 reels(G,WN,-2);page(8,7,Y,3,-6,false);b(5,-5,4,3,RD);dot(6,-4,Y)
 for(let j=-7;j<6;j+=5)ribbon(J,j,-17,j+1,-19,j+2,-17)
})
register(163,172,116,'台','机',SN,()=>{
 rim(-12,-14,25,15,TA,U,K)
 for(let i=0;i<5;i++)for(let j=0;j<3;j++){let x=-10+i*4,y=-12+j*4;b(x,y,4,4,D);b(x,y,3,3,i===0&&j===1||i===3&&j===1?J:SN)}
 l(6,-8,9,-6,RD);l(6,-6,9,-8,RD)
})
register(164,127,112,'台','条',U,()=>{
 for(let i=0;i<3;i++){
  let x=-12+i*8,y=-17+i*4
  rim(x,y,9,10,TA,U,D);b(x+1,y+1,6,7,WN)
  if(i===0){for(let a of [2,5]){b(x+a,y+2,1,6,K);b(x+1,y+a+1,6,1,K)}}
  else if(i===1){for(let a of [1,3,5])b(x+1,y+a+1,6,1,V);b(x+3,y+1,1,7,K)}
  else{b(x+1,y+2,6,1,K);b(x+2,y+2,1,5,K);b(x+5,y+2,1,6,K);b(x+1,y+6,6,1,K)}
 }
})
register(165,136,111,'台','稿',LE,()=>{
 page(21,16,LE);b(-8,-14,17,1,RD);b(-7,-11,8,1,U);b(-9,-8,17,6,RD)
 for(let i=0;i<4;i++)b(-8+4*i,-7,3,4,WN)
 clipOn(-7,-19)
})
register(166,206,64,'挂','牌',LE,()=>{
 b(-2,-19,3,8,K);page(22,13,LE)
 for(let i=0;i<5;i++){
  let x=-9+i*4
  b(x,-11,3,1,U);b(x,-8,1,6,TA)
  if(i%2)ribbon(DB,x,-6,x+1,-4,x+3,-7)
  else{l(x,-7,x+2,-4,RD);l(x,-4,x+2,-7,RD)}
 }
 b(-3,-18,7,6,DB);b(-2,-16,5,1,IV)
})
register(167,144,110,'台','稿',LE,()=>{
 page(22,15,WN)
 for(let i=0;i<5;i++){
  let x=-10+4*i
  if(i%2)b(x,-13,4,12,DB)
  else{b(x,-11,3,1,K);ribbon(BL,x,-6,x+1,-4,x+3,-8)}
 }
})
register(168,75,116,'台','稿',WN,()=>{
 page(22,12,WN)
 for(let i=0;i<5;i++){
  let x=-10+i*4;if(i%2)e(x+1,-6,1,2,RD);else b(x,-9,4,7,K)
 }
 l(-5,-6,4,-6,RD);b(-4,-13,8,2,RD)
})
register(169,169,111,'台','稿',LE,()=>{
 page(20,17,LE);shortLines(-7,-12,16,3,K);b(-8,-15,10,1,RD)
 number(-7,-11,'1',RD);number(0,-11,'2',RD);clipOn(-7,-20)
})
register(170,73,116,'台','稿',WN,()=>{
 receipt(WN,22,17,V);clipOn(-8,-20);b(0,-7,8,5,RD);b(1,-6,6,3,Y);b(2,-5,5,1,RD)
})
register(171,165,106,'台','稿',IV,()=>{
 page(20,16,IV);b(-8,-12,15,1,RD);b(0,-14,1,13,U);number(-8,-10,'17',DB);shortLines(-8,-4,7,2,DB,2)
 b(3,-10,4,1,TA)
})
register(172,85,147,'地','钥',J,()=>{
 slimKey(-1,-6,J,0);shape(J,6,-12,7,-8,12,-8,8,-5,10,-2,6,-4,2,-2,4,-6,2,-8,5,-8);dot(6,-7,D);shineAt(5,-8)
})
register(173,150,110,'台','稿',SL,()=>{
 page(21,12,SL);b(-3,-10,6,1,V);for(let i=0;i<3;i++)shortLines(-9+6*i,-7,7,2,K,2);b(-2,-3,5,1,RD)
})
register(174,67,104,'台','瓶',U,()=>{
 bottle(-3,0,RD,6,16);b(-7,-11,8,6,IV);l(-6,-6,-1,-11,RD);l(-6,-11,-1,-6,RD)
 b(3,-16,8,16,LE);b(5,-13,4,1,DB);shortLines(4,-10,7,3,U);pin(5,-17)
})
register(175,81,121,'台','稿',PB,()=>{
 page(21,17,PB);shortLines(-8,-13,17,3,DB)
 for(let i=0;i<5;i++)b(-9+i*4,-18,1,4,K)
 b(-4,-7,10,5,RD);b(-3,-6,8,3,SL);b(-1,-5,4,1,RD)
})
