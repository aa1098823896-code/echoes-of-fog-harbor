function gridCorner(c,x,y,n){
 page(21,17,c)
 for(let k=0;k<5;k++)for(let j=0;j<5;j++){
  b(-9+2*k,-13+j*2,2,2,j<k?BL:WN);dot(-9+2*k,-13+j*2,SN)
 }
 e(-8+2*x,-12+2*y,2,2,RD);dot(-8+2*x,-12+2*y,PB)
 number(4,-11,n,DB)
 for(let k=0;k<n;k++)dot(2+k,-4,U)
}
register(128,162,112,'台','带',RO,()=>{
 rim(-12,-16,25,17,TA,wood,V);b(-10,-14,20,12,D)
 for(let k=0;k<2;k++)for(let i=0;i<17;i++){
  let x=-8+i,y=-11+k*5+R(1.6*sin((i-k*3+T)*1.2))
  dot(x,y,k===0?J:A)
 }
 b(-8,-3,4,1,IV)
})
register(129,128,119,'台','图',BL,()=>{
 page(21,16,DB)
 for(let i=0;i<17;i++){
  let y=R(3*sin(i*.85));dot(-8+i,-10-y,IV);dot(-8+i,-10+y,A)
 }
 b(-7,-4,15,1,PB);dot(7,-4,IV)
})
register(130,139,112,'台','稿',WN,()=>{
 page(20,16,WN);b(-8,-13,16,1,V);b(-7,-9,14,1,U)
 for(let j of [-7,-4,0,5])e(j,-9,1,1,D)
 b(-5,-5,9,1,RD);b(-3,-4,4,1,RD)
 for(let i=0;i<6;i++)b(-9+i*3,-18,1,4,K)
})
register(131,62,98,'台','图',WN,()=>gridCorner(LE,0,0,5))
register(132,151,112,'台','图',SL,()=>{gridCorner(PB,4,0,4);clipOn(8,-20)})
register(133,142,62,'贴','牌',G,()=>{gridCorner(G,0,4,6);for(let u of [-9,8])for(let v of [-15,-2])dot(u,v,D)})
register(134,107,119,'台','簧',J,()=>{
 for(let j of [-1,1]){
  let x=j>0?2:-11
  b(x,-10,10,10,D);b(x,-9,9,7,G);b(x,-8,9,2,LE);b(x,-4,9,2,BZ)
 }
 b(-2,-8,4,1,J);b(1,-7,2,2,D);b(0,-5,2,2,G)
 for(let i of [-9,-5])e(i,-6,1,1,K)
 for(let i of [4,6,8])b(i,-8,1,5,K)
})
register(135,61,62,'背','旗',RD,()=>{
 let f=R(2*sin(T*3))
 b(-9,-19,2,20,J);shape(U,-7,-18,1,-15,11,-16+f,11,-4+f,1,-3,-7,-6)
 shape(A,-7,-17,1,-15,1,-4,-7,-7);shape(RD,1,-15,10,-15+f,10,-5+f,1,-4)
 b(-5,-12,4,1,Y);b(4,-10+f,4,1,Y)
})
register(136,89,112,'台','带',G,()=>{
 reels(BZ,LE,-5);page(20,7,WN,-9,-6,false)
 for(let i=0;i<4;i++)b(-7+i*4,-4,3,1,SN)
 dot(1,-2,K);b(4,-2,4,1,K)
})
register(137,127,112,'台','钟',LE,()=>{
 padClock(5,0,IV,8);b(5,-15,7,15,WN);number(5,-11,'80',K);b(7,-4,3,1,RD);pin(7,-16)
})
register(138,66,98,'台','线',WN,()=>{
 ribbon(K,-11,-15,-3,-18,10,-13,8,-9,-7,-3)
 ribbon(PB,-12,-14,-4,-17,11,-12,8,-8,-7,-2,6,-2)
 bowl(LE,U,BL,-3,-3,8);b(3,-8,9,8,IV);b(4,-7,7,6,DB);number(6,-7,'3',Y)
})
register(139,130,119,'台','带',U,()=>{
 reels(U,WN);b(-9,-16,18,7,Y);number(-2,-15,'18',DB)
 b(-7,-14,3,1,U);b(-7,-12,4,1,U);badge(7,-4,3)
})
register(140,113,112,'碟','碗',LE,()=>{
 bowl(IV,WN,U);e(1,-11,5,4,J);e(-3,-10,4,2,LE);b(-7,-9,15,6,RD)
 shortLines(-6,-8,14,2,Y,2);dot(-1,-14,IV)
})
register(141,141,112,'台','稿',IV,()=>{
 page(19,16,IV);shortLines(-7,-13,14,3,DB)
 ribbon(RD,-3,-11,4,-11,4,-5,2,-7);l(4,-5,6,-7,RD);b(0,-3,6,1,U)
 clipOn(-7,-18)
})
register(142,63,98,'台','灯',J,()=>{
 const on=ui.dim||T<3&&mod(T,.8)<.5
 e(-4,-11,7,8,K);e(-4,-12,6,6,on?Y:TA)
 for(let j=0;j<3;j++)b(-8,-6+2*j,8,1,SL)
 ribbon(BZ,-6,-7,-7,-13,-4,-10,-1,-13,-3,-7);b(-7,-15,2,3,IV)
 b(4,-13,5,10,D);b(9,-11,2,1,J);b(10,-6,3,1,J)
 ribbon(K,-3,-2,-2,0,5,0,6,-3)
})
register(143,144,119,'碟','碗',IV,()=>{
 for(let y of [-12,-4]){b(-5,y-1,16,4,U);b(-5,y-2,16,3,IV);e(-6,y,6,3,SL);e(-6,y-1,5,2,Y)}
 b(2,-15,4,4,PB);b(3,-14,2,1,DB);dot(4,-13,DB)
})
