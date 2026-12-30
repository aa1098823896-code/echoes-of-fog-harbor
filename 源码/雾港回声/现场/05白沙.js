function dipper(x,y,w,h,n,wet=false){
 let a=x-w,b0=y-h
 e(x,b0-1,w-2,5,D);e(x,b0-1,w-3,4,SN)
 shape(K,a,b0,x+w,b0,x+w-1,y,a+1,y)
 shape(SN,a+1,b0,x+w-1,b0,x+w-2,y-1,a+2,y-1)
 b(a+2,b0+1,2,h-3,SL);e(x,b0,w,2,PB);e(x,b0,w-1,1,wet?IC:V)
 b(x-2,y-7,5,6,Y);number(x-1,y-7,n,DB)
}
register(64,141,151,'地','桶',PB,()=>{
 e(0,-15,10,8,D);e(0,-15,9,7,SL);e(0,-15,8,6,V)
 b(-12,-15,24,15,D);b(-11,-14,22,13,SN);b(-9,-12,4,10,SL);b(7,-10,3,9,DB)
 b(-6,-11,12,9,IV);number(-2,-9,'8',DB)
 e(0,-15,12,3,IV);e(0,-15,11,2,BL);e(-1,-15,9,1,IC)
 b(-6+R(2*sin(T*2)),-15,6,1,IV);b(6,-16,3,1,Y)
},[128,126,27,28])
register(65,149,111,'台','桶',SL,()=>{dipper(-6,0,6,13,5);dipper(6,0,5,10,3)})
register(66,110,98,'台','票',IV,()=>{
 page(20,18,IV);b(-8,-15,16,1,RD);number(-6,-12,'1 2',DB)
 b(-6,-6,12,1,BL);b(-5,-4,11,2,RD);clipOn(-9,-20)
})
register(67,118,34,'夹','衣',Y,()=>{
 b(-12,-18,25,19,K);b(-11,-17,23,16,LE)
 for(let j=0;j<5;j++){
  let x=-10+j*4,c=j%2===0?IV:DB
  b(x,-16,4,15,c)
  for(let a=0;a<5;a++)b(x+1,-16+a*3,2,1,j%2===0?J:SH)
 }
 clipOn(-9,-20);clipOn(8,-20);l(-7,-7,7,-12,SL)
})
register(68,157,106,'台','丝',IV,()=>{
 e(-3,-6,9,7,K);e(-3,-6,8,6,IV)
 for(let j=0;j<4;j++)l(-10+j*2,-10,-5+j*2,-1,WN)
 e(8,-6,4,4,U);e(8,-6,3,3,J);e(8,-6,2,2,V)
 b(-12,-7,18,1,RD)
 for(let a of [-9,-4,1]){e(a,-7,1,1,RD);dot(a,-7,PK)}
})
register(69,233,56,'夹','稿',WN,()=>{
 page(20,18,LE);b(-8,-14,16,1,DB)
 for(let j=0;j<5;j++){
  let x=-7+j*3;e(x,-10,1,1,D);e(x,-5,1,1,D);if(!(j%2))dot(x,-5,J)
  b(x-1,-19,1,4,K)
 }
})
function stepsOn(c,pts,place,tag=false){
 page(20,18,c)
 for(let i=0;i<5;i++)for(let j=0;j<5;j++){let x=-8+i*4,y=-14+j*3
  if(i<4)b(x,y,4,1,TA);if(j<4)b(x,y,1,3,TA);dot(x,y,K)}
 ribbon(RD,...pts);e(...place,1,1,RD);dot(...place,IV)
 if(tag){e(-8,-5,4,4,G);e(-8,-5,3,3,WN)}
}
register(70,152,104,'台','图',LE,()=>{stepsOn(LE,[8,-14,8,-8,4,-8],[8,-14],true);clipOn(-5,-20)})
register(71,140,96,'台','图',WN,()=>{stepsOn(WN,[-8,-5,4,-5,4,-8],[4,-8]);b(4,-4,3,1,DB)})
register(72,132,111,'台','书',LE,()=>{stepsOn(LE,[-8,-8,-8,-5,-4,-5],[-8,-5]);b(-11,-18,2,18,U);clipOn(-8,-20)})
register(73,87,97,'台','告',WN,()=>{
 page(22,15,WN)
 for(let x=-10;x<10;x+=5)b(x,-12,1,10,BZ)
 b(-9,-13,18,1,RD);shortLines(-8,-10,8,3,K);b(0,-9,4,5,RD)
 for(let j=0;j<3;j++)b(j*2,-10-j%2,1,3,RO);b(-1,-6,2,1,RO)
 b(5,-9,4,1,V);b(5,-7,3,1,V);b(-8,0,10,1,K)
})
register(74,56,108,'台','牌',J,()=>{
 for(let j of [-5,5]){
  e(j,-12,5,6,D);e(j,-12,4,5,j<0?SL:J);e(j,-12,3,4,j<0?SN:BZ)
  e(j,-6,5,5,K);e(j,-6,4,4,IV);e(j,-6,3,3,j<0?SH:J)
 }
 b(-6,-8,1,4,IV);b(-4,-8,1,4,IV)
 for(let j=-8;j<-3;j+=2)b(4,j,3,1,U);b(5,-9,1,6,BZ)
})
register(75,209,67,'夹','照',LE,()=>{
 photoCard(SN);portrait(-4,-10,RD);l(-1,-5,3,-11,RD);b(2,-12,4,4,RD)
 for(let i=1;i<5;i++)dot(1+i,-13+i%2,RO)
 b(-8,-2,7,1,RD);clipOn(-7,-20)
})
register(76,140,111,'碟','碗',IV,()=>{
 bowl(IV,LE,SH);dot(-4,-8,BZ);b(1,-8,4,1,IV);b(4,-7,2,1,TA);b(-3,-5,6,1,SL)
})
register(77,158,95,'台','钥',WN,()=>{
 rim(-10,-12,21,13,IV,WN,BZ);ribbon(BZ,-5,-3,0,-10,5,-3,-5,-3);l(-4,-4,4,-4,IV)
 for(let i=0;i<4;i++){let x=7+i%2*3,y=-11-i*2;e(x,y,2,2,IV);e(x,y,1,1,PB)}
})
register(78,54,108,'台','罐',PB,()=>{
 page(22,10,SL);shortLines(-9,-8,17,3,DB)
 dipper(0,-1,7,11,'',true);b(-4,-7,8,4,SH)
 b(-5,-15,5,4,IV);b(1,-14,4,4,Y);dot(4,-11,PB);b(-7,-2,16,1,BL)
})
register(79,148,106,'台','稿',WN,()=>{
 page(21,16,WN);b(-8,-13,6,1,RD);shortLines(-8,-10,14,3,U);b(1,-3,6,1,DB)
 shape(PB,3,-4,7,-14,12,-18,11,-11);l(11,-17,3,-3,IV)
})
