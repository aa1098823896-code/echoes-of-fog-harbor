function mirrorHoles(x,y,step,lit,c){
 for(let j=0;j<4;j++)for(let i=0;i<4;i++){
  b(x+i*step,y+j*step,step-1,step-1,lit[j*4+i]==='1'?Y:c)
 }
}
register(80,75,102,'台','镜',SL,()=>{
 shape(D,-10,-20,9,-20,9,-5,3,1,-10,1)
 shape(PB,-9,-19,8,-19,8,-6,2,0,-9,0);mirrorHoles(-8,-18,4,'0110000100000101',DB)
 l(-8,-12,-3,-18,IV);l(3,-1,8,-6,J);dot(7,-2,SL)
})
register(81,151,106,'台','片',PK,()=>{
 b(-12,-15,24,15,D);sprocket(-11,-14);sprocket(-11,-2)
 mirrorHoles(-10,-11,2,'1000011000100001',U);mirrorHoles(2,-11,2,'0110000100010101',U)
})
register(82,152,50,'夹','照',IV,()=>{
 photoCard(K);portrait(-6,-11,RO);portrait(-1,-11,BL);b(-4,-13,6,1,J)
 for(let x of [3,7])for(let y of [-12,-9])b(x,y,2,2,Y)
 b(2,-5,7,1,D);clipOn(5,-20)
})
register(83,56,139,'地','稿',LE,()=>{
 page(22,15,LE)
 for(let j=0;j<3;j++){
  e(-7+j*7,-7,3,3,j===1?RD:BL);dot(-7+j*7,-7,IV)
  b(-7+j*7,-3,3,1,U)
 }
 for(let j=0;j<7;j++)b(-9+j*3,-16,1,4,K)
 b(-8,-12,14,1,U)
})
register(84,141,24,'吊','光',J,()=>{
 b(-12,-19,25,2,BZ)
 for(let i=0;i<4;i++){
  let x=-9+i*6
  b(x,-17,1,9,SN);b(x-1,-10,3,2,RD);e(x,-6,3,3,D)
  let on=i===1&&(T<1.6||ui.dim)||i===2&&(T<2.8||ui.dim)
  e(x,-6,2,2,on?(i===1?IV:J):i===0?V:DB)
  if(on)dot(x,-7,Y)
 }
 b(-4,-1,2,1,WN);b(2,-1,2,1,WN)
})
register(85,79,104,'台','稿',LE,()=>{
 page(20,16,LE);shortLines(-7,-13,14,2,DB);b(-5,-10,6,1,RO)
 b(-7,-7,2,1,BL);b(-4,-7,2,1,RD);b(-1,-7,2,1,BL);b(3,-7,2,1,IV);b(6,-7,2,1,J)
 shape(DB,-1,-4,7,-4,5,-2,1,-2);b(2,-6,2,3,DB)
})
function puppetThread(n,cut=false){
 b(-12,-19,25,2,K);b(-12,-19,24,1,J)
 for(let i=0;i<6;i++){
  let x=i*4-10,taut=n.includes(i),c=taut?LE:SN,f=taut?0:R(1.5*sin(T*2+i))
  if(cut&&i===5){ribbon(SL,x,-17,x,-13,x-1,-12,x+1,-11);l(x-1,-7,x,-4,SN)}
  else ribbon(c,x,-17,x+f,-9,x,-3)
  e(x,-3,2,2,K);e(x,-3,1,1,taut?J:SN)
 }
}
register(86,60,84,'吊','丝',WN,()=>{puppetThread([0,1,3]);shape(RD,-10,-17,-5,-16,-8,-10,-12,-7)})
register(87,78,36,'吊','丝',SL,()=>{tagCord(-4,-20,0,-19);puppetThread([0,1,2,3],true)})
register(88,216,58,'挂','衣',RO,()=>{
 pin(0,-20);ribbon(J,-6,-14,0,-19,7,-14)
 shape(K,-12,-10,-6,-17,5,-17,12,-10,9,-6,6,-7,6,0,-6,0,-6,-7,-9,-6)
 b(-6,-15,12,14,RO);shape(RO,-11,-10,-6,-15,-5,-10,-9,-7);shape(RO,5,-15,11,-10,9,-7,5,-11)
 e(0,-16,4,2,K);ribbon(J,-5,-15,0,-10,4,-15);e(0,-9,2,2,J)
 b(-6,-5,12,3,Y);for(let i=0;i<6;i++)dot(-5+i*2,-4,RD)
})
register(89,58,101,'台','钥',J,()=>{
 slimKey(0,-11,J,3)
 for(let i=0;i<3;i++){let x=-1+i*4;b(x,-8,4,6,K);b(x,-7,3,4,G)}
 b(0,-5,2,1,DB);dot(1,-6,DB);dot(4,-6,A);ribbon(IV,7,-6,8,-5,9,-6)
})
register(90,75,104,'台','稿',PB,()=>{
 page(20,15,PB);e(-5,-10,3,3,A);ribbon(IV,1,-12,4,-10,7,-12)
 number(-6,-6,'7',K);number(4,-6,'9',K);dot(-8,-14,IV)
})
register(91,76,106,'台','片',U,()=>{
 b(-12,-14,25,15,D);sprocket(-11,-13);sprocket(-11,-1)
 for(let i=0;i<3;i++)b(-11+i*8,-11,6,9,U)
 ribbon(LE,-11,-8,-9,-10,-7,-8,-6,-9);number(-10,-6,'3',Y)
 e(0,-7,2,2,A);ribbon(Y,5,-6,7,-8,10,-6);b(7,-7,1,3,IV)
})
register(92,140,147,'地','花',PK,()=>{
 l(-7,-1,7,-13,J);l(-7,0,8,-13,WN)
 petals(-2,-10,PK,5);e(-2,-10,3,3,RD);dot(-3,-11,Y);dot(1,-8,A);shineAt(-3,-11)
})
register(93,70,106,'台','电',G,()=>{
 ribbon(K,-12,-3,-10,-9,-7,-9);rim(-8,-13,13,14,V,D,K)
 b(5,-11,7,3,G);b(5,-11,7,1,Y);b(5,-4,2,3,G);b(9,-3,3,2,J)
 for(let x of [-6,-3])b(x,-11,1,9,SN);dot(1,-7,J)
})
register(94,64,101,'台','书',LE,()=>{
 page(19,17,LE);b(-7,-14,13,1,U)
 ribbon(K,-5,-3,-6,-6,-1,-10,1,-7);e(-1,-11,1,1,D);l(-6,-6,-4,-2,K)
 b(3,-9,4,1,BL);b(4,-10,1,5,BL);b(3,-6,3,1,BL);b(-9,-15,2,14,RD)
})
register(95,71,104,'台','稿',WN,()=>{
 page(22,15,WN);shortLines(-9,-13,18,6,U,2)
 e(1,-7,7,6,BZ);e(1,-7,6,5,WN);shortLines(-3,-10,11,4,TA,2)
 dot(8,-3,BZ)
})
