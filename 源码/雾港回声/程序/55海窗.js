// 小满租的顶楼。桌边的窗望向内港，风把纸片往屋里吹。没有卷动相机或缩放。
// 海窗有自己的地平线。从桌前起身能看见堤上电车的整段路。
function loftHarbor(L,t,open,when=g.day){
 const {day,warm,dawn,rain,h,moon}=L,n=1-day
 const hue=(a,b,c,d=0x7b7586)=>mix(mix(mix(c,a,day),b,warm),d,rain*(.24+.49*day)+.19*(L.clouds||0))
 const top=hue(0x557ab8,0x604475,0x181535,0x43465c),haze=hue(0x9dc6e2,0xf67164,0x30285e,0x7a8ba7),sky=hue(0xffeabc,0xffd471,0xc56975,0xe9c098)
 const high=0xfff8ca,dark=hue(0x545281,0x6e3450,0x1a1c42),low=hue(0x886a7b,0xbc5054,0x35294e)
 const sx=R(154+8.18*(h-6)),sy=R(97-68*sin((h-5.8)*PI/13.35))
 const mx=R(226+moon*11),my=R(73-26*sin(moon*.49))
 const l=131,r=346,Y=99
 windowTo(l,19,r-l,121)
 seed=9907
 for(let y=19;y<=Y;y++){
  let c=gradient([[13,top],[60,haze],[90,sky],[99,sky]],y)
  box(l,y,r-l,1,c)
  if(day>0&&rain<.86)for(let x=max(l,sx-70);x<min(r,sx+70);x++){
   let j=bloom(x,y,sx,sy,67,51)
   if(j>0)p(x,y,mix(c,high,(j*j*.91+j*.13)*day*(1-rain)))
  }
 }
 if(n>.01){
  for(let i=0;i<84;i++){let x=ri(l,r-1),y=ri(23,71);glaze(x,y,0xffeef7,n*(1-.86*rain)*(.59+.36*sin(t*1.7+i)))}
  lampBloom(mx,my,29,30,0xb9cffa,n*(1-.7*rain)*.36*(1-cos(TAU*L.phase))*.5)
  if(mx<355)paintMoon(mx,my,8,L,0xfdf5d8,n)
 }
 if(day>.06&&sy<107&&L.clouds<.83)oval(sx,sy,11,11,mix(0xfffdd9,0xbfb7b1,rain))
 // 把云画成几条剪纸形状的长边。
 seed=51
 for(let i=0;i<21;i++){
  const w=ri(5,29),x=R(l-32+mod(ri(0,299)+t*L.wind*(.3+.105*(i%5)),r-l+59))
  const y=ri(23,86),c=hue(0xe8eeed,0xffb069,0x392c5a)
  for(let j=0;j<4;j++){
   const m=ri(1,w),a=x+ri(-w,w),b=y+ri(-2,2)
   for(let u=a;u<a+m;u++)if(u>=l&&u<r)glaze(u,b,j===0?high:c,.25+.18*day)
  }
 }
 // 山、闸门和堤顶的市区，右侧留给海面倒影。
 seed=311
 for(let k=0;k<2;k++){
  let z=0
  for(let x=l;x<r;x++){
   let y=R(88+k*6+3*sin(x*.063+k*4)+2*sin(x*.092+1.5*k)+z)
   box(x,y,1,107-y,k?mix(dark,low,.72):mix(low,sky,.46))
   z=clamp(-2,z+ri(-1,1),2)
  }
 }
 for(let x=134;x<r;){
  let w=ri(3,11),h=ri(6,x<222?25:x>302?18:10),y=Y-h
  const c=mix(dark,low,ri(1,9)/10)
  box(x,y,w,h,c);box(x,y,w,1,mix(c,high,day*.45))
  if(x%3){box(x+w-2,y-3,1,5,c);box(x+2,y-1,3,2,c)}
  for(let a=x+2;a<x+w;a+=3)for(let b=y+3;b<Y;b+=4){
   if(rng()<.16+n*.24)box(a,b,1,2,mix(c,0xffdf87,.58+n*.41))
  }
  x+=w+ri(0,4)
 }
 // 灯塔白面、缆绳和警灯
 const q=184,coral=hue(0xc94332,0xc54137,0x783b52)
 poly(dark,q-8,100,q-4,68,q+4,68,q+8,100)
 poly(hue(0xffeebe,0xffb16a,0x9897b7),q,70,q+3,70,q+7,99,q-1,99)
 box(q-5,74,10,6,coral);box(q-6,83,12,6,coral)
 for(let i=0;i<3;i++)box(q-1,71+i*12,2,3,dark)
 box(q-7,67,15,3,dark);box(q-5,59,11,9,dark)
 box(q-4,60,9,6,0xffcc67);box(q-2,60,3,6,0xfff8c5)
 poly(coral,q-6,59,q,53,q+6,59);box(q,50,1,6,dark)
 box(q-7,63,1,5,dark);box(q+7,63,1,5,dark);box(q-8,63,17,1,dark)
 let shine=cos(t*.99)
 if(n>0||warm>.12){
  for(let x=l;x<r;x++)if((x-q)*shine>0){
   let y=62+R((x-q)*.055),w=R(abs(x-q)*.065)
   for(let j=y-w;j<=y+w;j++)glaze(x,j,0xffd997,(.04+.2*n)*shine*shine)
  }
  lampBloom(q,62,13,9,high,.52)
 }
 for(let j=0;j<4;j++){
  let x=R(353-mod(t*7+16*j,259)),y=R(63+6*sin(t*.52+j*.6)-3*j),v=R(1+sin(t*6+j))
  path(dark,x-3,y-v,x-1,y-v,x,y,x+1,y-v,x+3,y-v)
 }
 // 流动的反光来自天空和每栋亮窗的颜色。
 for(let y=Y;y<140;y++){
  const c=mix(hue(0x6396ae,0xc65753,0x28244b),hue(0x765f82,0x653456,0x191b35),(y-Y)/40)
  box(l,y,r-l,1,c)
  for(let i=0;i<23;i++){
   const x=l+mod(ri(-9,r-l+5)+R(3*sin(.89*t+y*.31+i)),r-l),w=ri(1,10)
   let a=read(x,ri(87,98))
   box(x,y,w,1,mix(c,a,.27+.42*mod(i,3)/3))
  }
  let x=day>.1?sx:mx
  if(x>120&&x<360)for(let i=0;i<4;i++){
   let j=x+ri(-13,12)+R(sin(t*1.7+y+i)*6)
   box(j,y,ri(2,10),1,mix(c,high,((i+1)*.18+(y%3)*.08)*(1-rain*.8)))
  }
 }
 // 对岸的小轮越过铁路桥下的视野。
 const a=R(350-mod(t*2.1+73,265)),b=108+R(sin(t*2)+3-6*L.tide)
 poly(dark,a-11,b,a+13,b,a+8,b+4,a-9,b+4)
 box(a-9,b-3,17,3,0xe2a784);box(a-3,b-6,9,3,0xffdb92)
 box(a-8,b-2,14,1,ink);box(a-5,b-7,2,4,ink);box(a,b-9,1,4,dark)
 for(let j=0;j<8;j++)box(a+10+j*3,b+3+(j%3),ri(1,6),1,mix(sky,haze,.3))
 seaFog(l,31,r-l,91,L,t)
 const iron=hue(0x413852,0x47243c,0x171228)
 for(let x=151;x<344;x+=42){
  box(x,121,5,24,iron);box(x-4,123,13,5,iron)
  path(iron,x+2,132,x+14,124,x-11,124,x+2,132)
 }
 for(let x=155;x<344;x+=78){
  box(x,94,2,31,iron);box(x-3,96,11,1,iron)
  wire(x,95,x+78,95,4,iron);wire(x,100,x+78,100,3,dark)
 }
 const tram=R(mod(t*13+146+when*23,705))-27
 for(let i=0;i<3;i++){
  let x=tram+48*i
  if(x<77||x>348)continue
  box(x,109,46,12,iron);box(x+1,110,44,9,coral);box(x+2,108,42,2,iron)
  box(x+2,111,42,5,mix(high,0xf48650,.28))
  for(let a=3;a<44;a+=5){box(x+a,111,1,5,iron);if((a+i)%3===0)box(x+a+2,113,2,3,iron)}
  box(x+7,111,5,8,dark);box(x+34,111,5,8,dark)
  box(x,117,46,1,0xeeac7a);box(x+44,115,2,2,i===2?high:iron)
  if(i===1)path(iron,x+18,108,x+13,104,x+23,101,x+27,101)
 }
 box(l,121,r-l,4,iron);box(l,121,r-l,1,coral)
 for(let x=l;x<r;x+=7)box(x,123,3,1,dark)
 if(rain>.02){
  seed=799
  for(let i=0;i<160;i++){
   const x=ri(l+6,r-1),f=ri(60,117),y=R(22+mod(t*f+ri(0,113),110))
   for(let j=0;j<5;j++)glaze(x+R(j*.086*L.wind),y+j,0xffeabc,.42*rain)
   if(!open||x<205||x>273){
    let xx=ri(l,r-1),yy=R(23+mod(ri(0,101)+t*(i%10===0?6:.5),108))
    glaze(xx,yy,0x211c34,.4*rain);glaze(xx,yy+1,0xffedc7,.67*rain)
   }
  }
 }
 for(let i=0;i<3;i++){
  let x=151+i*72
  if(!open||i!==1){
   poly(mix(0xa599b9,0xffdcbd,warm),x,53,x+18,29,x+20,29,x,55)
   shadeBox(x,24,3,107,0xb0caef,.23)
  }
 }
 windowTo()
}
