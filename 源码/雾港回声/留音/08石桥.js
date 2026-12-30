// 七年前的家书。把退件铺在收音机旁，纸上还留着针眼。
function yarn(x,y,w,h,t){
 box(x,y,w,h,0x82213c)
 for(let u=0;u<w;u+=6){
  let k=u%18===0
  for(let v=0;v<h;v+=5){
   const l=(v>27&&v<35||v>39&&v<46)?0xffcb80:k?0xf0603e:0xeb4337
   const c=mix(l,0x52203a,.45)
   line(x+u,y+v,x+u+2,y+v+4,l);line(x+u+1,y+v,x+u+3,y+v+4,c);line(x+u+3,y+v+4,x+u+5,y+v,l)
  }
  dowel(x+u+2,y+h,x+u+R(3*cos(u+t*.95)),y+h+ri(10,18),1,k?0xc5332b:0xff7846)
 }
}
function radioGlass(x,y,t){
 const q=t>19.7?sin(t*57):sin(t*6)*.12
 line(x+15,y+1,x+80,y-54,B);line(x+15,y-1,x+80,y-56,ice);oval(x+79,y-55,3,3,dusk)
 chamfer(x-2,y+2,161,99,9,K);chamfer(x,y,157,95,8,0x8c4546)
 chamfer(x+3,y+2,151,89,7,0xd48862);chamfer(x+6,y+5,146,85,6,S)
 chamfer(x+8,y+6,141,81,5,0xb75f44)
 chamfer(x+9,y+7,79,78,6,D)
 for(let j=0;j<18;j++)for(let k=0;k<18;k++){
  let u=x+14+j*4,v=y+10+k*4
  box(u,v,2,3,hypot(j-9,k-9)<7?0x5e3949:0x8c5150)
  box(u-1,v,1,3,0xb4614e)
 }
 for(let j=0;j<15;j++)box(x+20+4*j,y+14,1,66,0x2e2538)
 box(x+92,y+9,54,33,B);stripe(x+94,y+10,50,29,0xd9763d,sand,0xb45b3a)
 micro(x+103,y+15,'90',0x573344);box(x+115,y+19,2,2,0x573344);micro(x+119,y+15,'2',0x573344)
 for(let j=0;j<15;j++)box(x+97+3*j,y+33,1,j%3?4:6,bark)
 box(x+128+R(5*q),y+11,1,27,0xffefe2)
 halo(x+121,y+26,38,30,0xffbd30,.29+q*.18)
 for(let d of [0,1]){
  let a=x+106+25*d,b=y+64
  oval(a,b,12,13,D);oval(a,b-1,11,11,B);oval(a-1,b-2,10,10,0xeb9763)
  oval(a,b-2,8,8,bark);path(sun,a,b-2,a+(d?4:-6),b-9)
 }
 dotLight(x+135,y+15,.68+q*.16)
}
paintings[7]=t=>{
 skyfade(t,103,294,0,3)
 for(let k=0;k<12;k++){
  let x=43*k,y=21+R(32*(1+sin(k*2)))
  box(x,y,45,102,V);box(x-2,y-3,49,6,0x2b2444)
  box(x+9,y-16,5,14,V);box(x+8,y-15,7,2,D)
  for(let j=0;j<3;j++)for(let v=0;v<3;v++){
   let a=x+5+j*12,b=y+6+v*18
   box(a,b,8,13,(k*17+j*5+v)%3?indigo:sand);box(a,b+4,8,2,V)
   box(a+4,b,1,13,V);box(a-1,b+13,10,2,plum)
  }
 }
 strung(90,0,465,5,42,deep,2);strung(31,22,339,0,33,D)
 for(let j=0;j<73;j++){
  let a=j*7,b=mod(j*59+t*(j%4+3)*11,143)-14
  line(a,b,a-3,b+10,0x897f9a)
 }
 rainPane(t,205,ice,indigo,.9)
 windowBar(197,14);windowBar(317,11);windowBar(23,8)
 for(let j=0;j<3;j++)pine(0,100+j*26,480,26,0x945043,0x633246,0x381d35,81)
 radioGlass(18,42,t)
 // 一道从抽屉上抽下来的挂号条
 airMail(158,92,false)
 box(201,57,122,95,B);box(199,54,121,93,0xffd3a4)
 const v=R(2*sin(t*.55))
 poly(0xffe7bd,202,40+v,309,35+v,315,142,208,150)
 for(let i=0;i<7;i++)line(209,61+i*12,308,57+i*12,0xe6a58a)
 const cards=g?.decisions?.[31]&&t>16
 if(!cards||t<17.72){
  if(langBook){
   type(215,45,'妈',V,0,90)
   text(215,59,'我等了两班车。',92,V,2,12)
   text(215,85,'明天还来接我吗',92,V,3,12)
  }else{
   type(219,46,'妈',V);box(232,53,2,2,V);box(232,57,2,2,V)
   type(221,63,'我等了两班车。',V)
   type(217,79,'明天还来接我吗',V)
  }
 }
 if(!cards||t<19.86){
  if(langBook)right(304,124,'小满',V,72)
  else{type(217,95,'？',V);type(268,124,'小满',V,3);box(281,127,2,2,V)}
 }
 // 只有亲手织好围巾的人，才知道两张卡片上的话。
 if(cards){
  for(let j=0;j<2;j++){
   const y=R(50+j*44+129*(1-ramp(t,16.5+j*2.2,17.86+j*2.2))),x=187+28*j
   box(x+1,y+3,113,43,B);box(x,y,112,42,j?0xffebb3:0xffd9aa)
   line(x+5,y+5,x+106,y+5,air);line(x+5,y+34,x+106,y+34,air)
   if(!j){
    box(x+88,y+8,17,15,rose);fishMark(x+85,y+14,0xc96654);box(x+65,y+8,23,15,0xffd9aa)
    for(let i=0;i<6;i++)line(x+73,y+14+2*i,x+104,y+13+i*2,S)
   }else outline(x+91,y+8,15,18,air)
   if(y+27<170){
    const note=j?'我不恨你了':'我恨你'
    if(langBook)text(x+6,y+9,note,j?84:61,V,2,12)
    else type(x+11,y+15,note,V,2)
   }
  }
 }
 for(let j=0;j<6;j++)p(211,66+11*j,bark)
 // 细毛线穿过纸眼和两根交叉的竹针
 const u=R(2*sin(t*2.85)*(ramp(t,12,12.3)-ramp(t,13.1,13.73))),a=335+u
 strung(211,99,a+60,111,53,0xb52e44,2);strung(211,99,a+60,111,52,0xef6145)
 oval(436,79,43,40,0x822040);oval(434,72,39,36,0xb02a3e)
 for(let i=0;i<16;i++){
  let x=410+i*3,h=R(sqrt(1-((x-433)/39)**2)*33)
  path(i%3?0xe6493e:0x941d36,x,72-h,x-10,69,x-1,72+h)
 }
 for(let i=0;i<8;i++)strung(400,64+i*4,462,50+i*3,2+i*.41,i%2?0xff6f45:0x812442,2)
 let hi=R(sin(t*26)*3*ramp(t,6.4,6.51)*(1-ramp(t,7.41,7.8)))
 dowel(a-11,19+hi,a+79,136,2,B);dowel(a-10,18+hi,a+79,136,1,sand)
 dowel(a+82,28,a-11,114+hi,2,B);dowel(a+82,27,a-10,114+hi,1,air)
 oval(a-10,18+hi,5,5,hot);oval(a+83,28,4,4,L)
 yarn(a,84,78,72,t)
 halo(269,107,213,112,0xffb34c,.21)
 breeze(t,31,98,0,339,125)
}
