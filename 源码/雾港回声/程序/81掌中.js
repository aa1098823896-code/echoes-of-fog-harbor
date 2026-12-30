// 每件物品都有实物面和留着两条认站线索的一面。把线索念出来，不让颜色成为唯一依据。
function railPalm(x,y,i,front,tab=false){
 const hi=0xffbc82,skin=0xe2845d,soft=0xbf5c4b,dark=0x7d3641,shade=0x45213a
 if(!front){
  // 前臂和虎口
  const r=tab?-12:[4,5,5,5,6,8].includes(i)?19:1
  poly(ink,x-135,y+97,x-93,y+27,x-70,y+11,x-37,y+3,x+r,y+2,x+r+4,y+31,x+r-5,y+48,x-23,y+55,x-54,y+66,x-84,y+121)
  poly(skin,x-124,y+98,x-91,y+28,x-63,y+11,x-37,y+6,x+r-1,y+4,x+r+2,y+36,x+r-8,y+46,x-58,y+63,x-76,y+106)
  poly(soft,x-88,y+54,x-64,y+25,x+r-4,y+13,x+r,y+39,x+r-5,y+46,x-60,y+67,x-80,y+89)
  path(hi,x-99,y+44,x-88,y+27,x-69,y+13,x-39,y+6,x-27,y+6)
  const color=[0x403b57,0xc8672e,0xa72f33,0x6a4960][i%4]
  poly(ink,x-148,y+102,x-112,y+43,x-98,y+28,x-83,y+31,x-56,y+55,x-53,y+71,x-85,y+113)
  poly(color,x-145,y+102,x-108,y+42,x-97,y+30,x-83,y+33,x-60,y+56,x-57,y+71,x-85,y+116)
  for(let j=0;j<3;j++)line(x-95-j*2,y+32,x-60-j*2,y+65,j===0?hi:j===1?color:shade)
  oval(x-95,y+46,4,4,shade);oval(x-96,y+45,3,3,0xffb256);box(x-97,y+43,2,1,0xffdf83)
 }else{
  for(let f=0;f<3;f++){
   let u=x+(tab?-38:[4,5,6,8].includes(i)?-17:-28)+13*f,v=y+(tab?30:26)+R(2*f-1)
   chamfer(u-1,v-1,15,20-f,5,shade);chamfer(u,v,13,18-f,5,soft)
   chamfer(u+1,v,10,10,3,skin);box(u+2,v+1,7,3,hi)
   line(u+3,v+9,u+8,v+10,dark)
  }
  const short=tab||![4,5,6,8].includes(i)
  if(short){
   poly(shade,x-97,y+29,x-86,y+21,x-77,y+15,x-63,y+10,x-48,y+3,x-40,y+3,x-37,y+9,x-40,y+16,x-67,y+36,x-76,y+40)
   poly(skin,x-97,y+29,x-86,y+22,x-74,y+16,x-62,y+11,x-48,y+5,x-41,y+5,x-39,y+10,x-43,y+17,x-68,y+36,x-79,y+41)
   poly(soft,x-76,y+37,x-55,y+17,x-42,y+15,x-53,y+25,x-66,y+36)
   path(hi,x-83,y+21,x-78,y+18,x-65,y+14,x-55,y+8,x-42,y+5)
   poly(0xffbe91,x-54,y+10,x-46,y+5,x-41,y+7,x-41,y+12,x-50,y+17)
   path(0xaa4943,x-63,y+16,x-59,y+19,x-59,y+22)
   line(x-65,y+19,x-62,y+23,soft)
   line(x-80,y+34,x-72,y+35,soft)
   return
  }
  poly(shade,x-77,y+28,x-68,y+12,x-47,y+3,x-28,y-8,x-20,y-10,x-14,y-4,x-15,y+3,x-33,y+22,x-42,y+27,x-63,y+37)
  poly(skin,x-78,y+29,x-66,y+13,x-45,y+3,x-27,y-7,x-20,y-8,x-15,y-3,x-17,y+3,x-37,y+23,x-51,y+30,x-63,y+36)
  poly(soft,x-64,y+35,x-44,y+19,x-27,y+10,x-37,y+22,x-47,y+28)
  path(hi,x-66,y+13,x-44,y+3,x-26,y-7,x-21,y-7)
  poly(0xffbe91,x-32,y-3,x-22,y-7,x-17,y-4,x-18,y+1,x-28,y+6)
  path(0x873846,x-45,y+9,x-42,y+10,x-41,y+16)
  line(x-55,y+15,x-53,y+20,soft)
 }
}
function railToken(u,v,i,a,t){
 const deep=0x241a30,verm=0xa6242b,brass=0xdd924a,ivory=0xffd48f,dust=0xa56856
 const b=(x,y,w,h,c)=>box(u+x,v+y,w,h,c)
 const e=(x,y,r,h,c)=>oval(u+x,v+y,r,h,c)
 const l=(x,y,j,k,c)=>line(u+x,v+y,u+j,v+k,c)
 const pts=(...xy)=>xy.map((v0,j)=>v0+(j%2?v:u))
 const f=(c,...xy)=>poly(c,...pts(...xy))
 const r=(c,...xy)=>path(c,...pts(...xy))
 const tile=(x,y,w,h,fill)=>panel(x+u,y+v,w,h,deep,ivory,fill,dust)
 if(i===0){
  const paper=[0x95b7da,0xf7d498,0xee9880,0xafbad5][a.source]
  sheetOf(u-67,v-30,133,64,paper)
  b(-64,-27,127,2,P.blue);b(-64,28,127,2,P.blue)
  for(let j=0;j<7;j++)b(25,-24+j*7,1,3,P.blue)
  type(u-(langBook?61:55),v-19,['海岬航线','寻人启事','招领凭条','未售船票'][a.source],P.blue,2,84)
  micro(u-55,v-2,'N0. 018 + 01',0x1c2b54)
  micro(u+31,v-17,'18',P.ink)
  if(a.source===0){e(42,-4,7,7,deep);e(42,14,7,7,deep)}
  else if(a.source===1){for(let j=0;j<6;j++)b(30,5*j-6,24-j*2,2,dust)}
  else if(a.source===2){for(let dx of [40,48])b(dx,-4,2,9,0x553142);b(40,3,10,1,deep)}
  else{b(29,10,30,2,P.ink);b(29,13,30,3,P.blue)}
  pressDate(u+1,v+10,16,verm,'9/03')
 }else if(i===1){
  sheetOf(u-52,v-39,109,80,0xffebbf)
  b(-46,-34,96,63,0x331f32);b(-43,-31,90,57,0x735260)
  for(let j=0;j<5;j++)b(-43+18*j,-26,15,52,0x523e55)
  for(let j of [-22,12]){
   e(j,-8,13,13,0x2a1c30);e(j+3,-4,8,10,0x9a6b65)
   f(0x241b2b,j-18,25,j-13,8,j-1,0,j+15,9,j+19,26)
  }
  f(0xd89c7c,-17,6,-7,-11,16,-21,18,-14,0,-6,-8,14)
  f(deep,-5,-15,6,-30,24,-29,31,-22,38,-19,34,-14)
  r(ivory,-6,-14,10,-13,34,-16);b(37,-24,2,43,0x9a7080)
  if(a.source===2)r(ivory,-28,-38,1,-8,1,7,23,28)
  else for(let j=0;j<21;j++)b(ri(-43,45),ri(-29,24),2,1,dust)
 }else if(i===2){
  tile(-54,-39,112,77,0xffc687);outline(u-49,v-35,102,67,verm)
  for(let j=0;j<4;j++)b(-51,-21+12*j,102,1,dust)
  type(u-42,v-34,'南市过磅',verm,4,90)
  for(let j=0;j<5;j++)b(-40+j*13,-21,1,50,dust)
  micro(u-24,v-16,'17  09  13',P.ink)
  e(21,7,9,9,0xc34034);e(20,12,6,6,verm)
  for(let j=0;j<5;j++)e(9+j*5,-4-R(5*sin(j*.9)),2,j===0?3:5,verm)
 }else if(i===3){
  tile(-59,-31,118,61,0x465876);b(-54,-26,108,51,0x815242);b(-53,-25,106,49,0xefe0ab)
  b(-47,-21,31,39,0x986c5f);e(-31,-9,9,11,0x49283e);e(-31,-7,6,8,dust)
  f(deep,-46,18,-43,4,-32,1,-20,4,-17,18)
  type(u-9,v-19,'环线驾驶',P.blue,0,60);b(-9,-3,46,2,P.blue);micro(u-9,v+4,'0840',P.ink)
  pressDate(u+29,v+7,13,verm,'08')
 }else if(i===4){
  e(6,-34,15,6,deep);b(-9,-36,31,14,brass);e(6,-37,15,5,ivory)
  e(6,-17,21,8,deep);b(-15,-17,43,42,deep);e(6,25,21,7,0x673e40)
  for(let j=-19;j<=19;j++)b(6+j,-18,1,46,gradient([[-19,0x5a3645],[-12,0xed9b46],[-8,0xffe8ab],[7,0xe37531],[19,0x883644]],j))
  tile(-18,-11,49,28,0xf5e0a6);b(-15,-9,42,2,verm)
  for(let j=0;j<5;j++)e(6+7*sin(1.26*j),4+7*cos(1.26*j),4,4,verm)
  e(6,3,3,3,brass)
 }else if(i===5){
  for(let n=0;n<4;n++){
   let x=-16+12*n,j=abs(n-1)*4
   for(let k of [-31,-15]){tile(x-4,j+k-6,10,17,brass);e(x,j+k-6,5,5,dust);e(x-1,j+k-7,3,3,ivory);e(x,j+k-6,2,2,deep)}
  }
  tile(-22,-3,49,31,0xb56439)
  f(brass,-12,17,-37,-6,-32,-13,-6,3)
  e(3,11,8,8,dust);e(4,11,6,6,ivory);e(4,12,3,3,deep)
  b(-12,28,29,10,brass)
 }else if(i===6){
  for(let j=3;j>=0;j--)e(2,j,35,35,j?deep:0xed9946)
  e(2,-2,31,31,ivory);e(2,-2,28,28,brass);e(2,-25,4,4,deep)
  for(let j=0;j<39;j++)e(2+31*sin(j*.16),-1+30*cos(j*.16),1,1,0x794334)
  center(u-24,v-3,52,'饭 牌',0x6c3230);micro(u-7,v+13,'048',verm)
 }else if(i===7){
  sheetOf(u-64,v-30,130,66,0xffdeb0)
  for(let j=0;j<18;j++)for(let d=0;d<3;d++)b(-63+j*7+d,-30+d,5,1,j%2?verm:P.blue)
  litStamp(u+29,v-24,2);pressDate(u+24,v+1,14,P.blue,'03')
  for(let j=0;j<5;j++)outline(u-57+11*j,v-21,9,9,verm)
  for(let j=0;j<3;j++)b(-38,6+9*j,45-j*5,2,dust)
 }else if(i===8){
  e(2,-2,33,35,deep);e(2,-4,32,33,0x685364);e(2,-3,27,29,deep)
  for(let y=-25;y<25;y++)for(let x=-22;x<=22;x++)if(x*x+y*y<560&&(x+2*y)%3===0)p(u+x,v+y,y<0?0xba8c74:0x795569)
  b(22,7,10,12,brass);b(24,18,6,23,deep);b(25,18,1,19,dust)
  for(let j=0;j<7;j++)b(24,18+j*3,6,1,dust)
 }else if(i===9){
  b(-58,-32,115,63,0xab3032)
  for(let j=0;j<19;j++)b(-56+6*j,-30,2,62,0xb53b35)
  for(let j=0;j<28;j++)b(-55+4*j,24,2,ri(7,16),j%2?ivory:verm)
  outline(u-53,v-27,106,50,ivory);type(u-41,v-19,'风箱里夜戏',ivory,4,91)
  e(18,7,14,11,ivory);e(19,7,10,9,verm);b(10,5,14,3,ivory)
 }else if(i===10){
  for(let j=2;j>=0;j--){
   let a=-58+j*5,d=-31+j*5
   tile(a,d,105,53,j===2?0xd67c55:j===1?0xf2be81:0xf9d083)
   outline(u+a+4,v+d+4,96,45,verm)
  }
  type(u-42,v-19,'中台食堂',verm,3,60);micro(u-18,v+4,'X 48',P.ink)
  for(let j=0;j<6;j++)b(19,-20+j*5,1,3,verm)
  type(u+24,v-10,langBook?'1':'壹',verm)
 }else{
  tile(-59,-28,111,62,0xb46a50)
  b(-54,-23,100,52,0xe8a970)
  for(let j=0;j<500;j++)b(ri(-53,44),ri(-22,28),ri(1,2),1,pick([ivory,dust,0xffdfb5]))
  for(let j=0;j<3;j++){
   let a=j*21-22,h=j%2*18-7
   e(a,h-2,6,9,0xffe2ae);e(a,h+10,4,3,0xffe2ae)
  }
 }
}
function showProof(i,x,s,elapsed,t){
 const u=319,v=97+R(ui.dim?0:55*(1-ramp(elapsed,0,.38))+sin(2.3*t))
 const z=tramTales[i],{lead,side}=carHint(i,x)
 railPalm(u,v,i,false,x.flipped)
 if(x.flipped){
  // 拇指最右到 u-37。第二行数字不可被盖住，纸张向右伸展，保持握点。
  sheetOf(u-74,v-38,langBook?190:147,72,0xffe4af)
  bInset()
  function bInset(){
   dotted(u-68,v-14,langBook?177:135,P.coffee)
   center(u-61,v-30,langBook?164:122,'记住这两样',P.mark,3)
   center(u-(langBook?33:43),v-9,langBook?143:112,z.mark[lead],P.ink)
   center(u-(langBook?33:43),v+9,langBook?143:112,(i>=8?'灯号 ':'')+z.side[side],P.blue)
   for(let k=0;k<6;k++)box(u-69+3*k,v+28,2,2,P.mark)
  }
 }else railToken(u,v,i,x,t)
 railPalm(u,v,i,true,x.flipped)
 if(!x.flipped&&i){
  const paper=[0xfedb91,0xffe8bd,0xf7c3a0,0xdfc39d][x.source]
  const mark=['亲收','传阅','登记','留件'][x.source]
  box(u+26,v+14,42,21,0x442537);box(u+25,v+13,42,21,paper)
  stampMark(u+28,v+13,mark,x.source===1?P.blue:P.mark)
 }
 if(hit('turnProof',229,44,174,115,'翻动'+z.item,()=>{x.flipped=!x.flipped;fx('tick')},'object'))corners(229,44,174,115,C.gold)
}
