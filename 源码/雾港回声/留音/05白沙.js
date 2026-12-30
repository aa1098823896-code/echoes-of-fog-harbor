// 纸在中间撕开，名字留在诊所，手印跟着小满走。
function youngPalm(x,y,print=false){
 let shadow=print?0xb44844:0x94404d,skin=print?0xca3f36:0xf28a63,bright=print?0xda5342:sand
 const point=(c,...xy)=>poly(c,...xy.map((u,i)=>u+(i%2?y:x)))
 const each=(c,d)=>{
  for(let [a,b,u,v,w] of [[-14,-10,-21,-30,3],[-6,-12,-11,-41,4],[3,-12,3,-46,4],[12,-9,15,-40,4],[14,9,32,-9,5]]){
   if(print){
    oval(x+u,y+v+2,w+d,w+d+1,c)
    line(x+u,y+v+2,x+a,y+b,c)
   }
   for(let i=-w-d;i<=w+d;i++)line(x+a+i,y+b,x+u+i,y+v,c)
   oval(x+u,y+v,w+d,w+d,c)
   if(d<1&&!print){line(x+u-2,y+v-2,x+a-2,y+b-8,bright);line(x+u-2,y+v+6,x+u+2,y+v+6,0xcf6551);box(x+u-1,y+v-1,3,4,0xffb67b)}
  }
 }
 each(shadow,1);each(skin,0)
 point(shadow,-18,-8,-12,-16,10,-15,18,-8,20,6,15,20,7,28,-7,29,-17,14)
 point(skin,-17,-10,-8,-16,10,-14,17,-8,20,6,13,18,6,27,-7,26,-16,13)
 if(print){
  path(0xf1c194,x-16,y-6,x-6,y+1,x+1,y+1,x+9,y-2)
  path(0xf3a47e,x+6,y+20,x+6,y+9,x+12,y+1,x+17,y-1)
  oval(x-7,y+8,5,4,0xe77652)
  for(let i of [-21,-11,3,15])box(x+i-2,y-(i<0?23:27),6,1,0xf5c59e)
  for(let i=0;i<163;i++){
   let u=x+ri(-20,33),v=y+ri(-45,28)
   if([shadow,skin].includes(read(u,v)))p(u,v,pick([0xe99666,0xfdd7a7,0x9d3237]))
  }
 }else{
  point(0xe17657,-14,9,-7,14,10,5,18,1,11,19,19,51,-13,53,-9,18)
  point(0xfb9965,-14,-6,8,-13,12,-6,5,10,-11,21)
  point(0xffad70,-15,-8,-12,-11,-5,8,-8,11)
  point(0xb04544,-15,34,16,31,39,111,-36,112)
  point(0xf06c43,-14,38,8,34,16,92,-28,93)
  for(let k=0;k<7;k++)line(x-14+k*5,y+34,x-14+k*5,y+41,0xff9d5a)
 }
}
function popIce(x,y,i,k=0){
 let a=i?0xffa774:0xffe0a0,b=i?0xd94e49:0xe58d5b
 oval(x+4,y+72,6,7,V)
 box(x-1,y+31,10,42,bark);box(x,y+34,7,41,sand)
 box(x-14,y,37,55,S);oval(x+4,y,18,10,S)
 box(x-16,y,34,53,b);oval(x+1,y,17,9,b)
 box(x-16,y,31,49,a);oval(x-1,y-2,15,7,a)
 box(x-14,y-2,2,46,L);box(x-10,y-6,13,2,L)
 for(let j=-7;j<=7;j+=7){box(x+j,y+2,3,34,mix(b,a,.46));box(x+j+2,y+5,1,30,mix(L,a,.46))}
 for(let j=0;j<12;j++)box(x-14+ri(0,26),y+ri(5,46),1,1,L)
 if(k<1){
  let v=R(y-9+60*k)
  if(v<y+53){
   box(x-18,v,40,y+54-v,i?0xcb4148:0x556e9c)
   box(x-16,v,11,y+54-v,i?0xed6649:0x99a9c5);box(x-14,v,3,y+54-v,i?air:ice)
   for(let j=0;j<6;j++)line(x-18+j*7,v+1,x-16+j*7,v-3,sun)
   box(x-17,v+3,37,2,L);box(x-17,y+52,37,1,L)
   if(k<.58)type(x-8,v+9,stampInk('冰'),L,2)
  }
 }
}
paintings[4]=t=>{
 // 铺着一块蓝布的诊所台子。窗格投下来一片暖光。
 stripe(0,0,480,172,0x4f5176,0x80809d,0x4e4569)
 for(let j=0;j<19;j++)line(j*34-142,0,34*j,171,0x646482)
 for(let j=0;j<8;j++)box(0,17+j*27,480,1,0x716c8a)
 poly(0xaea2ac,0,7,216,0,82,172,0,172)
 poly(0x837892,112,172,268,0,470,0,302,172)
 scuff(0,0,475,169,0x676282,350,2)
 halo(141,55,195,138,0xffbd75,.38)
 const tear=ramp(t,19.3,19.85),xu=R(27*tear),yv=R(7*tear)
 for(let j=0;j<2;j++){
  const a=j?246+xu:137-xu,b=18+(j?-yv:yv),w=109
  box(a+3,b+7,w,132,V)
  box(a,b,w,132,j?0xffe0b2:0xffdfab)
  for(let y=0;y<132;y++){
   let u=R(sin(y*.92)*1.7+sin(y*.19)*3)
   if(j&&u<0||!j&&u>0)box(a+(j?u:w),b+y,abs(u),1,0xffdfa8)
   else if(u!==0&&tear)box(a+(j?0:w+u),b+y,abs(u),1,j?0x796a84:V)
  }
  box(a+6*j,b+5,103,1,air);box(a+6+6*j,b+3,97,1,air)
  line(a+(j?102:6),b+9,a+(j?102:6),b+126,air)
  for(let i=1;i<=5;i++)box(a+(j?5:10),b+18*i+17,94,1,0xe8b48c)
  if(j){
   micro(a+55,b+14,'40735',rose)
   if(langBook)center(a+4,b+12,48,'见证',bark)
   else type(a+11,b+12,'见证',bark)
   // 留下的手印。不跟着画面变浅。
   if(t>=7.65)youngPalm(a+50,b+78,true)
  }else{
   oval(a+24,b+17,11,11,rose);type(a+18,b+11,stampInk('医'),L)
   type(a+44,b+10,'登记簿',S,3,59)
   type(a+15,b+41,'林鹭',D,3,83)
   for(let k=0;k<3;k++){
    let px=a+16,py=b+66+k*17
    for(let i=0;i<(k===2?18:26);i++){
     let u=a+16+i*3,v=b+65+k*17+ri(-4,2)
     path(k===2?rose:V,px,py,u+ri(-3,1),v-4+ri(-3,2),u,v)
     px=u;py=v
    }
   }
   outline(a+73,b+103,19,20,rose);type(a+76,b+106,stampInk('收'),rose)
  }
  scuff(a+9,b+6,92,112,0xf2b996,58)
 }
 // 搪瓷托盘和印泥盒
 let y=R(26-sin(t*30)*ramp(t,.63,.8)*(1-ramp(t,1.05,1.33))*4)
 for(let [r,c] of [[0,V],[3,ice],[6,0x534c78],[8,0xd7d9d3],[14,0x898aaa],[17,0xd7d9d5]]){
  chamfer(-13+r,y+r,116-2*r,119-2*r,14-r*.5,c)
 }
 let slide=-R(38*ramp(t,6.39,6.96))
 oval(45,90,33,27,deep);oval(45,84,33,27,bark);oval(45,82,32,26,0xdbc2ae)
 oval(45,81,27,22,0xab2f43);oval(45,78,25,19,0xd43532)
 scuff(31,69,28,20,0xfd6b4a,78)
 oval(45-slide,81+slide*1.22,33,27,S);oval(45-slide,78+slide*1.22,33,25,0xd57651);oval(45-slide,78+slide*1.22,31,23,Rd)
 oval(45-slide,78+slide*1.22,22,18,rose);type(33-slide,72+slide*1.22,stampInk('印泥'),sun)
 for(let j=0;j<2;j++)popIce(399+j*47,36+(j?27:0),j,ramp(t,12.28+.58*j,13.36+.65*j))
 let beat=ramp(t,6.79,7.55)-ramp(t,8.31,9.68)
 if(beat>0)youngPalm(296+R((1-beat)*52),96+R((1-beat)*146),false)
 halo(287,64,156,133,0xffb363,.15)
 breeze(t,73,60,4,419,166,L)
}
