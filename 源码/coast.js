// 窗内的海岸，太阳落到灯塔右侧。
function daylight(h){
 const day=ramp(h,4.8,7.6)*ramp(h,20.2,17.85),sunset=ramp(h,15,17.5)*ramp(h,19.8,18),dawn=ramp(h,4.6,5.9)*ramp(h,8.4,6.3);
 const rain=ramp(h,11.4,12.1)*ramp(h,15.2,14)+ramp(h,20.9,21.6)*ramp(h,26,23.6)+ramp(h,2,0);
 return {day,dawn,sunset,warm:sunset+.72*dawn,rain,h,sx:R(83+5.2*(h-6)),sy:R(58-52*sin((h-5.6)/13.3*PI)),moon:mod(h-19,24)}
}
function sky(L,t){
 windowTo(57,9,121,85);seed=89;
 let {day,dawn,sunset,warm,rain,sx,sy,moon,h}=L;
 let night=(1-day)*(1-.65*warm);
 const lit=(a,b,c,d)=>mix(mix(mix(c,a,day),b,warm),d,rain*.88*(.19+.81*day));
 let top=lit(0x4187ad,0x825383,0x0c1433,0x465074),middle=lit(0x8ed1da,0xff8670,0x253061,0x86949e),end=lit(0xfff8c9,0xffdf74,0x864e76,0xe1cbc0);
 for(let y=6;y<=69;y++){
  let a=gradient([[4,top],[34,middle],[61,end],[70,end]],y);
  box(57,y,123,1,a);
  for(let x=57;x<179;x++){let f=max(0,1-hypot(x-sx,(y-sy)*1.35)/52);if(f>0)p(x,y,mix(a,0xfff5a4,f*f*(.38+warm*.86)*(1-rain)*day))}
 }
 if(night>.03){
  for(let i=0;i<73;i++){let x=ri(59,175),y=ri(10,54);p(x,y,mix(board[y*W+x],0xffe7cb,night*(1-rain)*(.56+.37*sin(t*2+i*2))))}
  let x=R(74+moon*8),y=R(55-28*sin(moon/11*PI));oval(x,y,6,6,mix(board[y*W+x],0xfff2bd,night*(1-.84*rain)))
 }
 if(day>.1&&sy<65)oval(sx,sy,8,8,mix(0xfffec2,0xbcbeb5,rain));
 seed=42
 // 云边保留独立的一格高光
 for(let i=0;i<26;i++){
  let x=R(mod(ri(0,193)+t*(.3+i%4*.27),194))+18,y=ri(13,55),w=ri(5,34),ht=ri(1,8);
  let base=gradient([[7,top],[37,middle],[63,end]],y),edge=lit(0xffffdf,0xffba73,0x584574,0xb0a8b0),dark=lit(0xafd7df,0xc9626b,0x24264d,0x626c88);
  let c=mix(base,dark,.67);
  box(x,y,w,1,edge);box(x-3,y+2,w/3+1,1,mix(edge,base,.6));
  for(let k=0;k<6;k++){let a=ri(2,w-1),b=min(w-a,ri(3,14)),d=max(1,R((1-abs(a-w*.5)/w*2)*ht*rng()));if(w<11)d=1;
   box(x+a,y-d,b,d,c);box(x+a,y-d,b,1,mix(c,edge,.5));if(d>3)box(x+a-2,y-2,b,1,mix(base,edge,.5))}
 }
 seed=278
 // 远岬
 for(let i=0;i<2;i++)for(let x=57;x<180;x++){
  let d=abs(x-136),y=R(66-i*5+sin(x*.23+i)*1.9+sin(x*.59)*.6-d*(.13+.10*i)+ri(-1,0));
  if(i===0) y-=7;
  box(x,y,1,68-y,lit(i?0x557c94:0x8ca6b2,i?0xa75361:0xea8c6b,i?0x222646:0x4a3a66,0x5c7082))
 }
 let far=lit(0x467187,0x8f4754,0x171c36,0x425466);
 for(let j=0;j<25;j++){let x=ri(60,110),y=ri(52,63);box(x,y,ri(3,8),67-y,far);if(j%3===0)box(x+2,y-4,1,5,far);if(j%5===0)box(x,y,4,1,lit(0xd4eaca,0xffbd70,0xf68854,0x8593a0))}
 let sea0=lit(0x62b4bd,0xec8254,0x363565,0x708895),sea1=lit(0x1f6482,0x995262,0x1c2444,0x384767);
 for(let y=65;y<=95;y++)box(57,y,123,1,mix(sea0,sea1,(y-65)/23))
 for(let i=0;i<234;i++){let y=ri(65,94),x=ri(50,179),f=.5+.45*sin(i+t*1.55);box(x+R(2*cos(i+t)),y,ri(1,9),1,mix(mix(sea0,sea1,(y-65)/23),i%2?sea1:middle,f))}
 for(let i=0;i<58;i++){let y=ri(65,89),x=(night>.6?74+moon*8:sx)+ri(-8,8)*(y-58)/16,br=.6+.4*sin(i+t*3);box(x+R(2*cos(t+i)),y,ri(1,8),1,mix(sea0,lit(0xfffbc8,0xffffa9,0x91b0d0,0x95a0ac),br))}
 let land=lit(0x1a3e55,0x552d4a,0x101833,0x344054)
 poly(land,58,59,81,59,85,61,97,62,105,65,112,66,116,69,57,69)
 // 红白灯塔
 let white=lit(0xfcf0ce,0xffc279,0x64749a,0xa3b6c0),red=lit(0xa84038,0xaa4040,0x563043,0x823a43);
 poly(land,93,42,98,42,100,63,90,64)
 poly(white,96,42,98,42,99,62,95,62);box(94,49,5,4,red);box(93,57,6,3,red);box(91,43,9,2,land)
 box(93,38,5,5,land);box(94,39,3,3,cream);box(95,35,1,4,land);path(land,92,38,95,36,98,38);p(97,47,ink)
 box(85,57,9,6,land);box(89,58,4,4,white);poly(red,84,57,87,54,92,54,94,57);box(90,60,2,3,land)
 if(day<.91||rain>.35){
 let a=cos(t*1.18),len=R(abs(a)*50)
 for(let i=1;i<len;i++)for(let j=-floor(i*.12);j<=floor(i*.12);j++){let x=95+(a<0?-i:i),y=40+j;p(x,y,mix(board[x+W*y],0xffeba2,(1-i/len)*.46))}
 if(sin(t*1.18)>.9)oval(95,40,2,2,0xfff4a3)
 }
 // 渡轮与尾浪
 let bx=R(mod(t*1.68+94,154))+39,by=74+R(.6*sin(t*2));
 box(bx-10,by+2,25,1,mix(white,sea0,.6));poly(land,bx,by-1,bx+16,by-1,bx+14,by+1,bx+2,by+1);
 box(bx+4,by-4,9,3,white);box(bx+6,by-6,2,2,land);box(bx+7,by-3,5,1,land);p(bx+13,by-3,cream)
 for(let i=0;i<5;i++){
 let x=R(194-mod(t*4+i*9,164)),y=R(39+sin(t*.6+i*.7)*4+i*2),d=R(1+1.5*sin(t*5+i))
 if(rain<.4&&day>.3)path(far,x-2,y-d,x,y,x+2,y-d)}
 // 坡屋顶、天线、电线
 for(let i=0;i<13;i++){
  let x=ri(52,176),w=ri(5,13),y=R(91-abs(115-x)*.23+ri(-3,3));
  box(x,y,w,22,land);box(x,y,w-3,20,mix(land,far,.46));poly(land,x-1,y,x+2,y-3,x+w-1,y-3,x+w+1,y);
  box(x+1,y-3,w-3,1,far)
  if(i%3===1){box(x+3,y-11,1,9,land);box(x,y-9,7,1,land)}
  for(let a=x+1;a<x+w-2;a+=4)box(a,y+2,2,3,rng()<.42?mix(land,gold,max(night,.26)):land)
 }
 for(let x=55;x<179;x++){let y=R(45+21*sin((x-42)*.024));if(x>152||x<80)p(x,y,land)}
 if(rain>0){for(let i=0;i<95*rain;i++){let x=ri(55,180),y=R(mod(ri(0,94)+t*(52+i%4*11),95));line(x,y,x-1,y+4,mix(sea0,0xc8eff7,.24))}}
 windowTo()
}
