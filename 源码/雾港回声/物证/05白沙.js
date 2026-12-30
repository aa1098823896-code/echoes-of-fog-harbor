// 17—20。水位、补布与鸽子的去路，最后一件有小满十二岁时的印记。
function pail(x,b,w,h,v,fill=0,c=0xb9a6a0){
 const y=b-h
 ringMark(x,y+3,w-2,V,2)
 for(let j=0;j<h;j++){
  const u=w-R(j/h*w*.2)
  stripe(x-u,y+j,2*u+1,1,[K,V,c,L,c,0x776170,0xb89886,I],false)
 }
 oval(x,b,w*.8,w*.15,V)
 oval(x,y,w+1,w*.24,K);oval(x,y,w,w*.21,L);oval(x,y,w-2,w*.18,fill||V)
 for(let j of [9,h-7])if(y+j<b-2)box(x-w+3,y+j,2*w-6,2,V)
 if(v!==null){blank(x-12,y+floor(h*.32),25,18,L);ct(x,y+floor(h*.32)+3,v,BLUE)}
}
function handprint(x,y,col=RD,d=1){
 oval(x,y,9,11,col)
 for(let j=0;j<4;j++){
  oval(x+d*(j*5-7),y-13,2,[5,11,9,8][j],col)
  p(x+d*(j*5-7),y-14,mix(col,L,.5))
 }
 for(let t=0;t<8;t++)oval(x+d*(5+t),y+1-t,2,3,col)
 path(mix(col,0xf29564,.66),x-4,y-6,x,y-4,x+4,y-7)
}
function cordKnots(x,y,n,c=RD){
 path(G,x-13,y-4,x-7,y+3,x,y)
 for(let j=0;j<n;j++){
  const a=x+j*31
  path(c,a,y,a+4,y+3,a+13,y-3,a+18,y,a+31,y)
  ringMark(a+9,y,6,c,2);box(a+5,y-3,8,6,c);box(a+6,y-2,3,2,mix(c,L,.29))
 }
 path(c,x+n*31,y,x+n*31+7,y-3,x+n*31+8,y+2)
}
piece(64,[53,31,68,50],'桶上的满水线标了八格',()=>{
 pail(85,93,37,51,'八',0x95d1e1,PALE)
 for(let i=0;i<3;i++)box(67+i*7,39+i%2*3,ri(5,11),1,L)
 box(50,49,71,1,BLUE);box(50,50,71,1,L)
})
piece(65,[26,32,125,62],'两只量杯一只五一只三',()=>{
 pail(56,92,31,58,'五',0,PALE);pail(120,94,26,41,'三')
})
piece(66,[35,41,103,50],'一号与二号各收一份',()=>{
 stationery('探视券',4,0xccd3c4,0)
 for(let j=0;j<2;j++){ct(72,43+j*14,(j+1)+'　'+['病区','家属'][j],BLUE);box(106,46+j*14,22,4,G)}
 badge(71,74,'还小壶',RD);clipper(29,8)
})
piece(67,[27,33,124,61],'五块拼布里三块透光',()=>{
 blank(20,24,135,67,0xcdc7a6)
 for(let j=0;j<5;j++){
  let a=25+j*25
  cloth(a,30,23,55,j%2===0)
  shadeBox(a,30,23,55,j%2?BLUE:0xffed9a,.78)
  for(let k=0;k<5;k++)box(a+2+k*4,35,2,1,BR)
 }
 path(L,21,68,48,55,57,60,88,41,98,43,109,37)
})
piece(68,[32,44,108,40],'三个线结牵住左右两邻',()=>{
 oval(82,56,51,35,Z);oval(83,53,44,32,L)
 for(let j=0;j<14;j++)line(57+j*3,29+abs(j-7),74+j*3,79-abs(j-7),SIL)
 cordKnots(33,56,3)
 ringMark(141,60,13,G,3);ringMark(141,59,11,J);box(128,57,5,6,BR)
})
piece(69,[35,46,106,40],'灯下想要一三五亮',()=>{
 stationery('强光记录',0,0xe6c5a2,4)
 for(let i=0;i<5;i++){
  let x=47+20*i
  circle(x,50,5,K,I)
  circle(x,79,7,BLUE,i%2?I:0xffb13a)
  if(!(i%2))circle(x-1,78,4,J,L)
  micro(x-1,62,String(i+1),V)
 }
})
piece(70,[94,17,44,49],'右上角向下两格再向左',()=>{mapSlip(19,4,'下下左');ringMark(44,69,11,G,3);ringMark(44,64,9,J)})
piece(71,[39,47,84,49],'第四步到屋檐，再向西',()=>{mapSlip(19,13,'下左左左');poly(BR,98,68,104,62,111,68);box(101,68,7,5,BR)})
piece(72,[29,37,80,50],'最西边倒数第二排',()=>{
 mapSlip(19,15,'',1)
 micro(108,96,'15',V)
 path(BLUE,45,16,42,12,39,16);box(42,13,1,16,BLUE)
})
piece(73,[24,33,128,56],'证人留下的左手印',()=>{
 torn(19,22,139,75,0xe7b884)
 for(let j=0;j<4;j++){
  const x=28+30*j
  ct(x+14,28,['母','女','证','址'][j],BR);outline(x,44,31,40,BR)
  if(j===2)handprint(x+14,70,RD,-1)
  else if(j)scrawl(x+5,54,20,4)
  else ct(x+14,59,'林鹭',BLUE)
 }
})
piece(74,[86,48,52,48],'第二枚牌上的谷穗',()=>{
 for(let j=0;j<2;j++){
  const x=66+43*j
  ringMark(x,54,29,j?G:SIL,3)
  for(let q=0;q<4;q++)ringMark(x+q*3-6,25,3,K)
  circle(x,73,21,V,j?G:PALE);ringMark(x,73,18,L)
  if(!j)ct(x,67,'01',V)
  else{
   path(BR,x-6,85,x,73,x,61)
   for(let k=0;k<6;k++)oval(x+(k%2?4:-4),63+3*k,3,2,CH)
  }
 }
})
piece(75,[84,31,46,57],'十二岁时举起的那只手',()=>{
 cardPhoto(28,10,118,95,'1979  /  12');smallBust(78,65,K,BR,0xe39968,3)
 poly(BR,86,71,105,63,116,65,108,84,88,86)
 handprint(108,54,0xb13629,-1)
 path(L,112,28,118,23,126,27,128,26,123,26)
})
piece(76,[49,36,73,40],'碗底写着不放葱',()=>{
 porcelain(86,57,55,0xfff4cf,0x7893ba);oval(86,56,46,11,0xfbe2b5)
 ct(88,49,'不放葱',V);box(58,58,4,2,0xe1bc84)
})
piece(77,[43,31,95,59],'三角头留下三道边',()=>{
 chamfer(29,35,116,54,9,K);chamfer(28,27,115,56,8,0xe99b6d)
 chamfer(31,29,108,47,7,0xffd093)
 for(let i=0;i<2;i++)path(i?L:BR,61,69-i,83,35-i,108,69-i,61,69-i)
 for(let i=0;i<11;i++)ringMark(ri(116,148),ri(22,61),ri(2,6),L)
})
piece(78,[25,67,121,36],'冰罐底下的旧报纸',()=>{
 blank(27,32,121,67,0xd9c5a7)
 for(let x of [36,91])scrawl(x,43,49,9)
 pail(89,79,33,48,null,0xb6d1dd)
 oval(87,36,24,6,PALE);box(74,23,13,12,L);box(91,27,13,10,L)
})
piece(79,[97,57,51,43],'羽毛压着右边的落款',()=>{
 stationery('来信',4,0xffdbb3,0);scrawl(39,44,80,5)
 markText(105,81,'林雀',BLUE)
 poly(0x87727a,146,28,149,52,132,73,140,42)
 poly(0xffefcb,146,27,138,55,121,83,129,52)
 line(146,33,122,92,V);for(let i=0;i<6;i++)line(134+2*i,63-6*i,131+2*i,57-6*i,0xa68970)
})
