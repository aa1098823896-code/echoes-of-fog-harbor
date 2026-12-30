// 港口的另一面。玩家住在高架铁路旁。
function street(t,L){
 const {day,warm,rain,sunset,h}=L,n=1-day
 windowTo(0,0,65,162);seed=787
 const sky=(noon,gold,night)=>mix(mix(mix(noon,night,n),gold,warm),0x627790,rain*.54)
 const top=sky(0x255881,0x53396c,0x101934),mid=sky(0x67aabe,0xc36480,0x323961),low=sky(0xf8e2bc,0xffbf7c,0x864f69)
 for(let y=0;y<139;y++)box(0,y,66,1,gradient([[0,top],[46,mid],[84,low],[119,mid],[139,top]],y))
 for(let j=0;j<34;j++){
  let y=ri(3,71),w=ri(3,34),x=R(mod(t*(.34+j%4*.19)+ri(0,155),125))-43
  let c=mix(read(14,y),j%2?0xffbb86:0xffe0b0,day*.33+.06)
  box(x,y,w,1,c);box(x+3,y-1,w/2,1,c)
  if(w>18)box(x+8,y-3,w/3,2,mix(c,mid,.42))
 }
 for(let j=0;j<24;j++){
  let x=ri(0,52),y=ri(1,61)
  glaze(x,y,0xfff2cf,n*(.47+.26*sin(j+t*1.5))*(1-rain))
 }
 // 日落与月升
 if(warm>.36||n>.5){
  let xx=R(n>.5?25+7*sin(h/4):21+5*cos(h)),yy=R(n>.5?39+cos(h*.73)*10:57+9*sin((h-16)*.5))
  for(let i=-18;i<=18;i++)for(let j=-18;j<=18;j++)if(hypot(i,j)<18)
    glaze(xx+i,yy+j,n>.5?0xc2d2ff:0xff9740,(1-hypot(i,j)/18)**2*(n>.5?.26:.52)*(1-.5*rain))
  oval(xx,yy,n>.5?5:7,n>.5?5:7,mix(read(xx,yy),n>.5?0xfff3cb:0xffdf9e,1-.78*rain))
  if(n<.5)for(let j=1;j<7;j+=2)box(xx-8,yy+j,18,1,mix(mid,low,.62))
 }
 for(let k=0;k<2;k++){
  let c=sky(k?0x3b7185:0x6590a0,k?0x815176:0xa9677e,k?0x243052:0x353a5b)
  for(let x=0;x<66;x++){let yy=R(76+9*k+4*sin(x*.16+k)+2*sin(x*.64))+ri(-1,0);box(x,yy,1,122-yy,c)}
 }
 for(let j=0;j<23;j++){
  let x=ri(-6,55),y=ri(63,94),w=ri(4,13),shade=sky(0x32546b,0x633b59,0x192940)
  box(x,y,w,53,shade);box(x,y,w,1,mix(low,shade,.56))
  if(j%5===0){box(x+2,y-3,w-4,3,shade);box(x+3,y-9,1,8,shade)}
  for(let a=y+3;a<106;a+=4)for(let i=1;i<w-1;i+=3)if(rng()<.28)box(x+i,a,1,2,mix(0x7ca8a6,0xffbf74,warm+n))
 }
 // 红白无线电塔与航空障碍灯
 const iron=sky(0x26354a,0x4d2e4b,0x142037)
 line(40,73,44,41,iron);line(49,73,44,41,iron)
 for(let j=0;j<5;j++){let y=46+j*5
  line(44-R(j*.85),y,45+R(j*.85),y+5,iron)
  box(42-R(j*.65),y,5+R(j*1.3),2,j%2===0?iron:0xb04b54)
 }
 box(44,30,1,20,iron);box(42,38,5,2,iron);box(43,35,3,2,0xf39676)
 if(mod(t,3.48)<.68){oval(44,30,1,1,0xf44843);p(44,30,0xffdda7)}
 // 前景公寓、支架、晾在风里的床单
 for(let [x,y,w] of [[-7,51,18],[0,84,24],[37,87,15],[24,102,26]]){
  box(x,y,w,76,0x182039);box(x+2,y,w-3,69,0x33344d);box(x+1,y,w-3,2,0x61405c)
  box(x-1,y-1,w+1,1,iron)
  for(let k=0;k<8;k++)for(let i=0;i<w-6;i+=6){
   const m=x+3+i,r=y+4+7*k
   box(m-1,r,5,5,0x151e34)
   const lit=rng()<.45
   box(m,r,3,4,lit?mix(0x526278,pick([0xff9769,0xe5ce94,0x94c2ac]),.25+.68*max(n,warm)):0x273149)
   p(m+1,r+2,iron);box(m-1,r+4,5,1,0x594358)
  }
 }
 box(0,111,65,5,iron);box(0,108,65,1,0x5b4d6a)
 // 郊线末班车
 let loc=R(mod(t*21,391))-199
 for(let j=0;j<5;j++){
  let a=loc+j*29
  box(a,99,28,11,0x122035);box(a,100,27,8,0x718195);box(a,106,27,2,0xc55139)
  for(let i=a+2;i<a+25;i+=5)box(i,101,4,4,0xf7b76c)
  box(a+10,100,4,8,0x455067);box(a+11,101,2,5,0x19354a)
 }
 for(let x=0;x<63;x++){
  let y=R(15+12*sin(x*.037+.13))
  p(x,y,iron);p(x,y+4,iron)
  p(x,R(41-x*.35),0x211e38)
  if(x===31)box(31,y-2,2,5,iron)
 }
 if(rain>.01){
  seed=622
  for(let j=0;j<rain*83;j++){
   let x=ri(1,54),y=R(mod(ri(0,135)+t*(37+ri(1,64)),138))
   for(let k=0;k<4;k++)glaze(x-(k>2?1:0),y+k,0xacc7d1,.27)
  }
  for(let j=0;j<24*rain;j++){
   let y=R(mod(t*(.9+j%3)+j*11,129)),x=ri(1,51)
   glaze(x,y,0xc7eff2,.56);glaze(x,y+1,0x1c3448,.68)
  }
 }
 // 窗框、百叶、映着楼灯的玻璃
 for(let y=0;y<147;y++)for(let x=0;x<=54;x++){
   if([5,6,7,18,19,21].includes(x-R(y*.35)))glaze(x,y,0xf6e2ca,.10)
 }
 for(let y=0;y<28;y+=7){
  poly(0x231c34,0,y,55,y-7,56,y-4,0,y+3)
  line(0,y+4,53,y-3,0x805060)
 }
 box(8,0,1,43,0x211d33);box(7,42,3,5,0x3b2942);p(8,45,0xe4ad6e)
 for(let x of [0,51]){
  box(x,0,5,149,0x151b2c);box(x+1,0,1,148,0x503045);box(x+4,0,1,138,0x976050)
 }
 box(0,116,56,8,0x211e33);box(0,116,56,1,0xb27257)
 box(0,122,57,53,0x2e2639);box(0,125,58,4,0x72413f)
 windowTo()
}
// 墙纸与木桌在固定机位上不会移动。街景只覆盖窗洞，时钟、天气与灯光继续实时画。
let apartmentBase=null
function apartment(L,t){
 if(!apartmentBase){
  apartmentWood()
  apartmentBase={pixels:board.slice(),seed}
 }else board.set(apartmentBase.pixels)
 street(t,L)
 seed=apartmentBase.seed
}
function apartmentWood(){
 seed=274
 box(0,0,W,H,0x192331)
 // 窗与木墙之间一线余晖
 for(let i=0;i<W;i+=9){box(i,0,8,179,pick([0x383442,0x303647,0x313344,0x292e40]));box(i,0,1,179,0x434052)}
 for(let i=0;i<180;i++)box(ri(55,479),ri(0,172),ri(1,4),ri(1,5),0x303242)
 // 胡桃木桌面，向前逐渐增宽的木板
 seed=116
 box(0,170,480,100,0x261a2b)
 for(let j=0,y=174;y<270;j++){
  let h=9+j*3,c=pick([0x804335,0x743a34,0x683433,0x814237])
  box(0,y,W,h-1,c);box(0,y,W,1,mix(c,0xffb066,.35))
  for(let i=0;i<160;i++){
   let x=ri(-5,479),r=ri(y+1,y+h-2),w=ri(2,35)
   box(x,r,w,1,mix(c,pick([0x251b32,0xfbb867]),rng()*.22))
  }
  if(j>1)for(let i=0;i<3;i++){
    let x=ri(0,478)
    line(x,y,x+R((x-240)*.025),y+h-1,0x442337);p(x-2,y+2,0x361e31);p(x+2,y+3,0x2b1f31)
  }
  y+=h
 }
 oval(240,222,217,17,0x482533)
 oval(240,221,202,14,0x301b2c)
}
