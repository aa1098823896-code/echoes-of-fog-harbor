// 中台。老派的讲台、窗前的打字机和电车门卫。
function tinyMic(q,x,y,c=0x412032){
 const {ivory,plank,L}=q
 box(x-3,y-1,7,2,ink)
 line(x,y,x-L(5,3),y-L(11,6),plank)
 oval(x-L(6,3),y-L(12,6),L(3,2),L(2,1),c)
 p(x-L(6,3),y-L(13,6),ivory)
}
insetPlaces[40]=q=>{
 const {L,w,h,X,Y,t,big,plank,light,shine,red,frame,dial,desk,strip,ivory,pile,puff,suns}=q
 let a=X(53),y=Y(19),u=X(124),n=Y(54)
 for(let i=0;i<4;i++)box(a-i,y+i*4,u+i*2,1,0xa65442)
 frame(a,y,u,n,0xbb733d)
 frame(a+2,y+2,u-4,n-4,0xb62f2c,0x993438)
 if(big)shopSign(X(78),Y(39),'港务听证厅',light,2)
 else for(let i=0;i<5;i++){let x=a+5+8*i;box(x,y+5,5,2,light);box(x+2,y+4,1,5,light)}
 box(a+8,y-2,u-16,1,ivory)
 suns.push([floor(w/2),Y(43),L(31,19),.22,0xff4f18])
 frame(X(185),Y(12),X(58),Y(96),0x733644)
 box(X(185),Y(18),X(56),Y(16),0xe4a668)
 box(X(230),Y(62),3,3,shine)
 dial(X(27),Y(34),L(7,4),ivory)
 littleVelvet(q,0,0,L(17,12),L(52,30))
 desk(0,Y(105),w,L(19,10),0x8c3f3f,1)
 for(let i of [X(40),X(181)]){
  box(i,Y(95),L(5,3),L(6,3),ivory);box(i,Y(96),L(5,3),1,red);puff(i+1,Y(93))
 }
 return ()=>{
  let y=h-L(25,12)
  for(let i=0;i<3;i++){
   const k=L(17,12)+L(30,23)*i,u=L(27,20),r=i===1
   desk(k,y,u,L(19,10),0x8c3834,2)
   frame(k+4,y+L(5,3),u-8,L(11,6),0xe9b973)
   if(big)shopSign(k+R(u*.5)-4,y+7,'记录证'[i],0x662035)
   if(r)pile(k+9,y,L(10,7),L(2,1))
   else tinyMic(q,k+L(12,8),y)
  }
 }
}
insetPlaces[41]=q=>{
 const {L,w,h,t,s,big,X,Y,red,light,plank,shine,ivory,frame,pane,desk,strip,canvas,shelf,crate,pile,suns}=q
 pane(X(68),Y(8),X(86),Y(53),2,1)
 shelf(2,1,L(30,22),L(46,23),L(4,3))
 shelf(w-L(34,26),3,L(34,26),L(53,26),L(5,3),'抽')
 for(let i=0;i<2;i++){
  let x=X(i?181:149)
  canvas(x,4,X(31),Y(42),i?0xeebb89:light,2)
  box(x+L(4,3),3,L(7,5),2,plank)
 }
 let y=Y(126),u=X(115)
 desk(0,Y(100),X(75));pile(X(26),Y(100),L(15,11),L(8,4));tinyLetter(q,8,Y(88))
 desk(w-L(36,26),Y(104),L(36,26),L(18,9),plank,1)
 desk(X(51),y,X(142),L(17,10),0xa65a38)
 for(let i of [X(52),X(154),X(176)])pile(i,y,X(18),ri(L(4,2),L(10,5)),0xd4966c)
 return ()=>{
  // 窄机纸随打字动作横移。
  let d=s.cast[0]?.post==='type'?L(3,2):0,b=u-L(12,9),j=b+3+R(sin(t*1.4)*d)
  frame(b,y-L(12,6),L(28,21),L(12,6),0x453248)
  frame(j,y-L(22,12),L(18,13),L(13,7),ivory)
  box(j+2,y-L(19,10),L(10,7),1,plank)
  if(big)box(j+2,y-17,7,1,red)
  for(let k=2;k<L(25,19);k+=3){box(b+k,y-L(7,4),2,2,ivory);p(b+k+1,y-2,shine)}
  tinyLetter(q,w-25,h-L(11,6));tinyLetter(q,w-14,h-L(12,6))
  for(let i=0;i<L(14,8);i++)oval(ri(3,L(24,17)),h-ri(0,L(11,6)),2,2,pick([0xab7b72,0x7c6056,0xdfb59c]))
 }
}
insetPlaces[42]=q=>{
 const {L,w,h,big,t,X,Y,m,ivory,plank,light,red,shine,pane,desk,strip,frame,dial,pile,coast,suns}=q
 let n=X(145),v=Y(106),u=X(mod(t*15,415)-150)
 coast(2,1,n,v,0)
 windowTo(2,2,n,v-1);railUnit(q,u,Y(17));windowTo(0,0,w,h)
 for(let j=0;j<10;j++){
  let a=X(j*16),y=Y(50)
  box(a,y,2,v-y,ink);poly(ink,a-1,y,a+1,y-L(4,2),a+3,y)
 }
 box(0,Y(57),n,2,ink);box(0,Y(88),n,2,ink);strip(0,1,n)
 for(let j of [X(3),X(59),X(136),X(240)])steel(q,j,1,Y(135))
 let x=X(174),y=Y(33),r=L(10,6)
 oval(x,y,r+2,r+2,ink);oval(x,y,r+1,r+1,shine);oval(x,y,r,r,0x665470)
 box(x-r+1,y,r*2-1,L(3,2),0x9c3530)
 line(x-r+3,y-2,x+2,y-r+2,ivory)
 littleKeys(q,X(198),Y(10),X(40),Y(77),3,5)
 frame(X(151),Y(66),X(45),Y(31),plank)
 if(big)shopSign(X(159),Y(75),'门卫',light)
 let j=X(22),f=mod(floor(m/35),2)
 box(j-3,Y(89),L(7,5),Y(33),ink)
 oval(j,Y(97+15*f),L(2,1),L(2,1),f?0xf9b644:red);suns.push([j,Y(97+15*f),7,.39])
 return ()=>{
  let a=mod(m,70),k=.9*min(ramp(a,0,6),1-ramp(a,17,25)),x=X(13),y=Y(115)
  for(let i=0;i<X(92);i++){
   let b=x+R(i*cos(k)),c=y-R(i*sin(k))
   box(b,c-2,2,L(5,3),i%L(10,8)<L(5,4)?red:ivory);p(b,c+L(2,1),ink)
  }
  frame(x-4,y-4,L(9,7),h-y,plank);oval(x,y,L(3,2),L(3,2),ink);p(x,y,shine)
  desk(X(154),Y(111),X(106),Y(60),0x803942,2)
  pile(X(167),Y(111),X(26),L(3,2))
  frame(X(165),Y(125),X(68),Y(24),0xe69858)
  if(big)shopSign(X(168),Y(130),'访客登记',0x82313a)
  box(0,h-L(5,3),w,L(5,3),ink)
  for(let j=0;j<12;j++)box(j*L(11,8),h-3,L(6,4),2,plank)
 }
}
insetPlaces[43]=q=>{
 const {L,w,h,t,X,Y,big,plank,light,shine,red,ivory,shelf,pile,pane,strip,frame,desk,lamp,plant,suns}=q
 pane(X(9),Y(3),X(224),Y(91),3,1)
 for(let j=0;j<5;j++)strip(1,1+j*L(4,2),w,plank)
 littleVelvet(q,0,0,L(17,13),L(55,29))
 littleVelvet(q,w-1,0,L(24,16),L(49,25),-1)
 lamp(X(129),Y(32));shelf(2,Y(95),X(79),Y(22),1)
 plant(X(216),Y(87),true);pile(X(200),Y(95),L(18,13),L(4,2))
 oval(X(138),Y(143),X(89),Y(28),0xb46c38);oval(X(138),Y(143),X(85),Y(24),0x6e3035)
 let v=Y(113),a=X(183),y=Y(70)
 frame(X(91),Y(81),L(19,14),L(25,13),red)
 box(X(93),Y(85),L(16,11),L(16,8),ink)
 path(ink,a,v,a+X(15),y,a-X(9),y-Y(17))
 path(shine,a-1,v,a+X(13),y,a-X(9),y-Y(16))
 poly(red,a-7,y-L(12,6),a+2,y-L(7,4),a+1,y-1,a-9,y-6)
 box(a-9,y-L(7,4),L(10,7),1,light)
 suns.push([a-6,y,L(19,12),.37])
 return ()=>{
  desk(X(74),v,X(159),Y(47),0x9d3430,1)
  pile(X(141),v,X(25),L(3,2),ivory)
  path(ink,X(102),v,X(84),v+Y(18),X(66),v+Y(35))
 }
}

function saltTiny(q,x,y,r){
 const {L,shine,ivory}=q
 poly(0xb88476,x-r,y,x-2,y-r,x+2,y-r,x+r,y)
 poly(0xffdcc0,x-r,y,x-2,y-r,x+3,y)
 for(let i=0;i<12;i++)p(x+ri(0,r-2),y-ri(1,3),0xdbaa92)
}
insetPlaces[44]=q=>{
 const {L,w,h,t,s,big,X,Y,m,sky,ivory,red,plank,shine,light,coast,suns}=q
 let b=Y(78),u=Y(148)
 coast(0,0,w,Y(103),0)
 for(let j=b;j<u;j++){
  box(0,j,w,1,mix(0xbb837d,0xc39986,(j-b)/(u-b)))
  box(ri(0,w-7),j,ri(2,7),1,0xffd59e)
 }
 for(let j=-3;j<=3;j++){
  let a=R(w/2+j*L(9,6)),x=R(w/2+j*L(23,16))
  line(a,b,x,u,0x925655);line(a+1,b,x+1,u,0xf6ba88)
 }
 for(let j=0;j<5;j++){
  let a=b+floor((u-b)*j*j/25)
  box(0,a,w,1,0xffcb8d)
 }
 for(let i=0;i<4;i++){
  let x=X(54+mod(i*43+t*7,211)),y=Y(37+R(5*cos(i+t)+i*2))
  doveMini(q,x,y,true,i%2?0x978594:ivory)
 }
 let last=[0,Y(50)]
 for(let j=0;j<11;j++){
  let x=X(j*19),y=Y(50)+R(sin(j*PI/10)*L(7,4))
  line(last[0],last[1],x,y,ink);last=[x,y]
  poly(j%2?red:ivory,x,y,x+L(5,3),y,x+2,y+L(7,4))
 }
 for(let j of [0,X(190)])box(j,Y(46),1,Y(63),ink)
 for(let [a,n,r]of [[20,114,29],[68,109,13],[183,119,25],[231,111,35]])saltTiny(q,X(a),Y(n),X(r))
 line(X(37),Y(120),X(51),Y(74),ink)
 for(let i=0;i<5;i++)box(X(29+4*i),Y(116+i),1,L(4,2),ink)
 if(s.cast[0]?.post==='shovel')for(let j=0;j<12;j++){
  let a=mod(t*.9+j*.03,1)
  p(X(117-R(a*38)),Y(132-R(a*(75-83*a))),ivory)
 }
 return ()=>{
  box(0,u,w,h-u,0x734039)
  for(let j=0;j<4;j++)box(0,u+j*3,w,1,0x96624f)
  for(let n of [X(14),X(54)]){
   riceMini(q,n,Y(151),X(16))
   oval(n,Y(133),X(19),Y(4),0xb56831);oval(n,Y(129),X(11),Y(7),0xe9ac52);box(n-X(11),Y(130),X(22),2,plank)
  }
  saltTiny(q,X(215),Y(152),X(39));saltTiny(q,X(175),Y(156),X(21))
 }
}
function waxMini(q,x,y,u,burning,col){
 let {L,big,t,red,ivory,shine,plank,suns}=q
 box(x-1,y-u,L(3,2),u,col);box(x-1,y-u,1,u-1,plank);p(x,y-u,ivory)
 if(burning){
  box(x,y-u-3,1,3,0xffac39);p(x,y-u-2,ivory);p(x+R(sin(t*4+x*.2)),y-u-4,0xff592a)
  suns.push([x,y-u-2,L(5,3),.58])
 }
}
insetPlaces[45]=q=>{
 const {L,w,h,t,s,big,X,Y,red,plank,shine,light,ivory,desk,strip,frame,suns}=q
 let a=X(64),b=X(173),k=Y(22)
 frame(a,k,b-a,Y(64),0xc45831)
 box(a+3,k+3,b-a-6,Y(64)-6,0xf68b3e)
 let n=X(3*sin(t))
 for(let i=0;i<(s.response===0?1:2);i++){
  let x=X(102+i*23)+n*(i?1:-1)
  oval(x,Y(49),X(7),Y(8),0x923335);oval(x+(i?2:-2),Y(43),X(4),Y(4),0x8b2630)
  poly(0x923236,x-2,Y(55),x+2,Y(55),x+X(11),Y(78),x-X(12),Y(78))
 }
 suns.push([X(111),Y(48),L(25,16),.24])
 for(let j of [0,b]){
  let u=j?w-b:a
  frame(j,1,u,Y(99),0x4d1e34)
  for(let k=0;k<L(3,2);k++){
   let v=R((k+1)*Y(99)/L(3,2))
   strip(j,v,u);for(let z=3;z<u-2;z+=L(5,4))waxMini(q,z+j,v,ri(L(4,2),L(11,5)),(k+z)%3===1,k%2?red:0xe38341)
  }
 }
 paperLantern(q,X(70),Y(43),L(5,3));paperLantern(q,X(159),Y(26),L(4,2))
 desk(0,Y(106),a);desk(b,Y(101),w-b)
 return ()=>{
  let v=Y(155)
  desk(X(42),v,X(154),h-v,red,2)
  for(let j=0;j<14;j++)waxMini(q,X(45+j*11),v,ri(L(6,3),L(12,6)),j%4===1,j%3?0xf59749:0xc12b30)
  for(let x of [X(12),X(25),X(212),X(225),X(237)])waxMini(q,x,Y(147),ri(L(10,5),L(19,10)),true,red)
 }
}
insetPlaces[46]=q=>{
 const {L,w,h,big,t,X,Y,ivory,red,light,shine,plank,desk,pile,frame,strip,sky}=q
 for(let i=0;i<3;i++){
  let r=X(11)+L(6,3),x=X(31+54*i),y=Y(39)
  oval(x,y,r+2,r+2,ink);oval(x,y,r+1,r+1,0xbd7962);oval(x,y,r,r,ink)
  for(let j=-r+1;j<r;j++){
   let k=floor(Math.sqrt(max(0,(r-1)**2-j*j))),d=j/r
   let c=smallSky(0xf9d8ad,0x4f3960,0xf5846b,sky)
   box(x-k,y+j,2*k+1,1,d>.35?smallSky(0x4a536d,0x27223e,0x6c3f62,sky):c)
   if(d>.35&&k>2)p(x+R((k-2)*sin(j+t+i)),y+j,0xfaad74)
  }
  line(x-r+2,y-3,x-2,y-r+2,light)
 }
 pocketBoard(q,X(172),Y(10),X(77),Y(59),'要加葱吗')
 desk(1,Y(110),X(114));desk(X(164),Y(95),X(88))
 pile(X(27),Y(110),L(11,8),L(5,3));pile(X(48),Y(110),L(10,7),L(4,2))
 soupMini(q,X(77),Y(105),L(6,4),true)
 soupMini(q,X(222),Y(87),L(9,5),true)
 return ()=>{
  let a=X(65),y=Y(136)
  desk(a,y,w-a,Y(42),plank,2)
  soupMini(q,X(216),y-L(11,6),L(9,6),true,true)
  for(let j=0;j<4;j++){
   let x=X(84+j*27)
   oval(x,y-3,L(7,5),L(4,2),ink)
   oval(x,y-4,L(5,4),L(5,3),[red,ivory,shine,0x69789d][j])
   p(x,y-L(10,7),ivory)
   if(big){frame(x-6,y+3,13,12,0x5b2831);shopSign(x-3,y+5,'肉饭糕汤'[j],ivory)}
  }
 }
}
insetPlaces[47]=q=>{
 const {L,w,h,t,m,big,X,Y,ivory,light,red,plank,shine,pane,frame,lamp,pile,shelf,desk,cabinet,strip,suns}=q
 pane(X(82),Y(9),X(89),Y(67),2,1)
 for(let j of [X(2),X(174)]){
  let u=X(75),v=Y(81)
  box(j+5,Y(7),u-9,1,light)
  frame(j,Y(13),u,v,0x4e2742)
  for(let a=3;a<u-1;a+=L(4,3))for(let b=Y(18);b<=Y(86);b+=L(5,3)){
   let k=mod(a*9+13*b+floor(t*2),43)
   box(j+a-1,b-1,3,3,ink)
   box(j+a-1,b,2,2,k<2?0xf89c41:0x823e48)
   p(j+a,b,k<2?ivory:ink)
  }
  for(let i=0;i<4;i++){
   let x1=j+X(8+i*8),x2=j+X(64-8*i),v1=Y(33+i*10),v2=Y(73-i*10)
   let col=[0x5268cb,0xfb432f,0xf49627,0xc3464b][i]
   let old=[x1,v1]
   for(let k=0;k<11;k++){
    let a=k/10,x=R(x1+(x2-x1)*a),y=R(v1+(v2-v1)*a+Y(17+2*i)*sin(PI*a))
    line(old[0],old[1],x,y,col);old=[x,y]
   }
   p(x1,v1,light);p(x2,v2,light)
  }
  cabinet(j,Y(92),u,Y(45),2)
 }
 frame(X(140),Y(39),X(24),Y(37),red)
 box(X(146),Y(51),X(11),Y(15),m>1020?0xf7a055:0x4a3249);box(X(146),Y(45),X(11),1,ivory)
 if(m>1020)suns.push([X(151),Y(50),L(13,8),.41])
 lamp(X(127),Y(21))
 frame(X(81),Y(80),X(91),Y(30),0x402337)
 for(let j=0;j<9;j++){
  let a=X(89+j*9)
  box(a,Y(86),2,Y(14),ink);box(a,Y(92+(j%2?0:-4)),2,2,shine)
 }
 return ()=>{
  let y=Y(114)
  desk(X(63),y,X(113),Y(44));pile(X(146),y,X(22),L(3,2))
  shelf(X(73),Y(96),X(25),Y(18),1)
  strip(X(66),Y(126),X(107))
  for(let j=0;j<12;j++)box(X(70+j*8),Y(129),2,Y(9),ink)
  for(let j of [X(181),X(218)]){
   frame(j,Y(110),X(23),Y(34),plank)
   box(j,Y(134),X(24),2,light);box(j,Y(143),2,Y(22),ink);box(j+X(22),Y(143),2,Y(22),ink)
  }
 }
}
