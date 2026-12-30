register(176,230,120,'夹','图',LE,()=>{
 stepsOn(LE,[8,-14,0,-14,0,-11],[8,-14]);clipOn(-6,-20)
 ribbon(BL,-10,-7,-12,-6,-10,-5)
})
register(177,94,115,'台','图',WN,()=>{
 stepsOn(WN,[0,-11,-8,-11,-8,-5],[0,-11])
 for(let i=0;i<4;i++)e(-10,-11+i*2,1,1,IV)
})
register(178,226,66,'贴','图',LE,()=>{
 stepsOn(LE,[-8,-5,-4,-5,-4,-2],[-8,-5]);shape(U,-7,-2,-4,-5,-2,-2);b(-6,-2,4,3,U);dot(-5,-2,Y);taped(3,-18)
})
register(179,94,116,'台','灯',J,()=>{
 rim(-12,-15,25,16,LE,G,BZ);b(-11,-13,22,12,D)
 mirrorHoles(-10,-11,2,'0101000000010010',V);mirrorHoles(2,-11,2,'1100010000010111',V)
 b(-12,-15,25,1,Y);b(-11,-1,22,1,WN)
 spotlight(X,Y0-6,15,17,J,.11+.07*sin(T*3))
})
register(180,150,104,'台','历',LE,()=>{
 page(18,15,LE);b(-8,-14,2,13,RD);number(-5,-12,'1018',K,0)
 e(1,-5,3,3,RD);e(1,-5,2,2,LE);dot(2,-6,RD)
})
register(181,47,107,'夹','照',LE,()=>{
 photoCard(DB)
 for(let x of [-8,-6,-4]){b(x,-8,1,5,RO);dot(x,-9,Y)}
 for(let y=0;y<4;y++)for(let j=0;j<4;j++)if('0111000101011110'[y*4+j]==='1')b(j*2,-13+y*2,1,1,Y)
 clipOn(0,-20);b(2,-2,6,1,U)
})
function bowls2(a,b1,tintA,tintB){
 for(let i=0;i<2;i++){
  let x=i?6:-6,c=i?b1:a
  e(x,-5,6,5,D);e(x,-6,5,4,c);e(x,-8,5,2,LE);e(x,-8,4,1,i?tintB:tintA);b(x-3,-4,6,1,i?IV:TA)
  e(x,-16,3,3,D);e(x,-16,2,2,c);dot(x,-16,J)
 }
}
register(182,60,128,'台','碗',IV,()=>bowls2(IV,RD,LE,U))
register(183,135,156,'地','瓶',DB,()=>{
 bottle(-3,0,DB,6,13);b(-7,-11,9,9,IV);shortLines(-6,-9,7,3,DB)
 b(4,-17,8,17,PB);number(6,-13,'2',DB);b(5,-7,6,1,RD);b(6,-5,4,1,BL);pin(7,-17)
})
register(184,121,120,'台','碗',J,()=>{bowls2(J,IV,J,LE);for(let j=0;j<4;j++)e(-9+2*j,-9-j%2,1,1,G)})
function patchBoard(hot){
 rim(-11,-19,23,20,U,K,D)
 for(let y=0;y<5;y++)for(let x=0;x<5;x++){e(-8+x*4,-17+4*y,1,1,G);dot(-8+x*4,-17+4*y,D)}
 if(hot){ribbon(A,-8,-13,-8,-17,0,-17,0,-13);chip(-8,-13);chip(8,-13,RO)}
 else{ribbon(IC,-8,-5,-8,-1,4,-1,4,-5,8,-5);chip(-8,-5,IC);chip(8,-5,PB)}
}
register(185,146,104,'台','电',RD,()=>patchBoard(true))
register(186,94,116,'台','光',IC,()=>{
 patchBoard(false)
 e(4,-5,1,1,IC);if(ui.dim||sin(T*3)>-.2){spotlight(X+4,Y0-5,10,10,IC,.26);dot(4,-5,IV)}
})
register(187,45,155,'前贴','图',LE,()=>{
 stepsOn(LE,[-8,-11,4,-11],[8,-11])
 ribbon(BL,-8,-5,-8,-2,4,-2,4,-5,8,-5);dot(5,-6,BL)
 for(let i of [-4,0,4])l(i,-10,i+2,-8,U);pin(-5,-16)
})
register(188,87,104,'架','告',WN,()=>{
 receipt(WN,21,18,U);clipOn(-9,-20);b(-4,-7,10,6,RD);b(-3,-6,8,4,LE);b(-2,-4,6,1,RD)
})
register(189,155,104,'台','稿',WN,()=>{
 page(20,17,WN);for(let i=0;i<4;i++)b(-7,-15+i*4,14,2,DB)
 medallion(7,-7,G,4);b(6,-9,3,4,V)
})
register(190,132,154,'地','钳',WN,()=>{
 for(let i of [-6,-2]){b(i,-19,2,19,K);b(i,-18,1,17,J)}
 rim(-11,-12,14,5,SL,SH,K);dot(-5,-10,Y)
 e(7,-13,4,6,BZ);e(6,-14,3,5,G);b(6,-11,2,10,WN);b(-7,-6,17,5,Y);b(-6,-4,14,1,RD)
})
register(191,198,61,'夹','稿',IV,()=>{
 page(20,18,LE);shortLines(-8,-15,16,4,U)
 b(-3,-5,9,1,DB);b(-3,-3,11,1,RD)
 for(let i=0;i<6;i++)b(-9+i*3,-19,1,4,K)
})
