// 25—28。九道铜眼、压住铁屑的油、绞车吊点与饭钳。
function coins(x,y,bits,n=18){
 for(let i=0;i<9;i++){
  const u=x+i%3*n,v=y+floor(i/3)*n,on=+bits[i],r=floor(n*.43)
  circle(u,v,r+1,I,on?G:V)
  circle(u,v,r-2,on?J:K,on?0xc77932:Z)
  if(on){box(u-r+4,v-2,2,4,L);micro(u-1,v-3,'1',J)}
 }
}
function eyelid(x,y,c,r=19){
 const h=floor(r*.6)
 path(c,x-r,y,x-r/2,y-h,x+r/2,y-h,x+r,y,x+r/2,y+h,x-r/2,y+h,x-r,y)
 circle(x,y,h-1,c,I);circle(x,y,4,G,c);p(x-2,y-2,L)
}
function scrap(x,y,w,h,n=30){
 for(let j=0;j<n;j++){
  let u=x+ri(0,w),v=y+ri(0,h)
  line(u,v,u+ri(-3,3),v+ri(-2,2),j%2?BLUE:V)
 }
}
piece(96,[36,23,106,72],'翻一整行或一整列',()=>{
 capBox(37,27,94,70,0x784237);coins(65,41,'010101010',21)
 for(let j=0;j<3;j++){
  box(42,40+j*21,10,2,G);box(64+21*j,20,2,9,L)
 }
})
piece(97,[41,19,89,76],'四角和中心是黑的',()=>{
 cardPhoto(32,9,111,97,'# 01')
 box(42,19,90,64,0x4a313e);coins(66,31,caseOf(25).puzzle[1],20)
 micro(88,94,'09 . 27',K)
})
piece(98,[73,32,67,61],'九片都要亮',()=>{
 capBox(16,32,135,65,0x793532)
 eyelid(52,63,J,17);coins(89,45,caseOf(25).puzzle[2],18)
 for(let i of [20,138])stripe(i,48,9,31,brass,false)
})
piece(99,[51,32,97,61],'缺口先有铁屑，再沾油',()=>{
 stationery('焊接',4,0xe9c285,3)
 badge(96,69,'食堂',BLUE);scrap(66,43,56,39,29)
 poly(0x453143,152,45,124,59,146,67,154,75)
 for(let i=1;i<4;i++)oval(43+i*7,49+9*i,ri(1,4),4,BR)
 line(42,68,46,79,I)
})
piece(100,[42,25,86,71],'瓷底印泥压在油上',()=>{
 oval(91,61,57,43,I);oval(87,57,58,45,0xc8a18b);oval(85,55,51,40,L)
 for(let j=0;j<3;j++)ringMark(86,55,35+j,BLUE)
 scrap(55,31,59,44)
 for(let i=0;i<4;i++)path(0x794026,64+i,34,70+i,44,94+i,51,105+i,65,99+i,74)
 official(97,52,'荣',null,BLUE)
})
piece(101,[59,32,66,56],'割绳和扎进去的瓷片',()=>{
 for(let n=0;n<6;n++)for(let x=10;x<163;x++){
  let y=55+12*sin(x*.14+n*1.1)
  if(x<79+ri(-7,6)||x>96+ri(-5,9)){
   box(x,y,1,4,K);p(x,y+1,SIL)
  }
 }
 poly(L,99,41,132,57,85,65)
 path(BLUE,96,48,113,54,93,59)
})
piece(102,[24,20,128,66],'六格重物在二号吊点',()=>{
 blank(21,15,133,87,0xd0b293);box(30,31,113,4,K)
 for(let i=0;i<4;i++){
  let x=68-11*i
  box(x,32,2,6,V);micro(x-1,23,i+1,BLUE)
  box(105+11*i,32,2,6,V)
 }
 line(57,33,57,53,K);panel(35,53,45,32,K,V,0x7f4b40,CH);ct(57,63,'六格',L)
 outline(97,60,44,23,V);ct(119,66,'四格',BLUE);micro(117,45,'?',BR)
})
piece(103,[30,32,118,56],'左侧二格，两边积相等',()=>{
 blank(17,21,144,73,BLUE);dotGrid(23,27,16,7,8,0x4d5773)
 box(28,52,121,2,L);poly(PALE,88,53,78,68,98,68)
 for(let j=1;j<=4;j++)for(let s of [-1,1])box(88+14*s*j,50,2,6,J)
 for(let i=0;i<6;i++)box(55+i*2,33,1,13,J)
 ct(89,73,'重量 × 格数',L)
})
piece(104,[43,29,89,54],'背面的仓影',()=>{
 fare([1,5],'仓库',0xd1a884,27)
 for(let i of [60,94,126]){box(i,20,1,76,BR);box(i+1,20,1,76,J)}
 poly(BLUE,64,62,64,41,88,28,109,42,109,62);box(82,50,9,12,0xe5b97c)
})
piece(105,[23,26,126,66],'每班二十三人',()=>{
 blank(20,12,137,94,0xc8b0a3)
 for(let j=0;j<23;j++){
  let x=36+21*(j%6),y=29+19*floor(j/6)
  oval(x,y+3,7,6,BLUE);oval(x,y,9,4,L);oval(x,y,7,3,0xd49970);box(x-4,y+5,9,1,J)
 }
 ct(140,81,'另',RD)
})
piece(106,[65,44,47,53],'第四格另打了一次',()=>{
 stripe(29,60,118,16,chrome);box(31,54,115,9,BR)
 for(let i=0;i<7;i++){
  let x=40+16*i
  circle(x,65,7,I,SIL);circle(x,65,4,K,i===3?Z:V);micro(x-1,81,String(i+1),J)
 }
 capBox(67,35,32,18,0xb65c39);stripe(84,43,8,23,brass,false)
 box(58,26,56,12,BR);box(61,26,50,3,J)
})
piece(107,[25,33,129,52],'第二、六格焊死了',()=>{
 capBox(22,33,125,52,0xbb6834)
 for(let i=0;i<7;i++){
  let x=34+i*17,t=i===1||i===5
  circle(x,54,8,BR,t?SIL:G);circle(x,54,6,t?PALE:J,t?V:I)
  if(t){for(let j=0;j<4;j++)box(x-5,49+j*3,11,ri(1,2),j%2?SIL:L)}
  ct(x,67,i+1,CH)
 }
})
piece(108,[31,33,109,47],'盆口正合铝盖',()=>{
 porcelain(75,62,52,SIL,V);oval(113,55,41,23,V);oval(113,51,40,22,PALE)
 oval(113,50,37,19,V);oval(113,48,35,18,SIL);box(98,40,25,7,K);box(98,39,25,3,L)
})
piece(109,[47,29,89,63],'灯亮一下，回家',()=>{
 capBox(37,29,93,61,0x88432c)
 lampEye(84,47,true,0xf87b2e,15);ct(84,69,'回家',J,3);tacks(44,37,79,45)
})
function shoe(x,y,col){
 chamfer(x,y,26,44,8,CH);chamfer(x+2,y-2,22,42,8,col)
 oval(x+13,y+29,7,9,CH)
 for(let i=0;i<3;i++)box(x+5,y+8+i*4,16,2,L)
}
piece(110,[78,22,68,71],'右鞋上的标签',()=>{
 capBox(24,28,119,66,0xbc8356);box(27,32,113,59,CH)
 shoe(48,41,BR);shoe(82,41,BR)
 line(98,60,126,48,L);slipN(112,24,'换','右',0xeecc98)
})
piece(111,[42,39,92,45],'孩子画的一双手',()=>{
 blank(24,13,123,90,L)
 circle(84,38,14,BR,0xe7a16e);path(BR,84,51,84,75,64,90,84,75,103,89)
 box(76,35,3,4,CH);box(90,35,3,4,CH);line(80,43,88,43,K)
 path(BR,54,51,84,60,115,51);handprint(54,57,K);handprint(116,57,0xcab38a,-1)
 ct(119,82,'爸爸',RD)
})
