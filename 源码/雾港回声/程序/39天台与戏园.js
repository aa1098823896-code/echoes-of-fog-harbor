// 鸽房的脚环带有刻口。辨不出颜色也可以读环，吹哨以后鸽子会换落脚点。
const loftBands=[[2,3],[0,3],[0,2],[1,1],[1,2]]
const loftColor=[0xf44930,0x629df2,0xffbc35]
const ringName=k=>['红','蓝','黄'][loftBands[k][0]]+'环'+['','一','二','三'][loftBands[k][1]]+'刻'
function loftDove(x,y,k,t,flight=0,band=true){
 const [col,n]=loftBands[k],shade=[0x685b76,0x674859,0x767795,0x484958,0x564662][k]
 const light=[0xf2d8ac,0xc3a797,0xffefd3,0x8294a7,0xd7d3d0][k],ring=loftColor[col],v=R(2*sin(t*3+k))
 for(let d of [-1,1]){
  box(x+d*5,y-16,2,14,0xeda068);box(x+d*5-3,y-2,8,2,0xffab78)
 }
 poly(ink,x-10,y-22,x-25,y-28,x-20,y-14,x-8,y-11)
 poly(shade,x-8,y-21,x-23,y-26,x-19,y-16,x-3,y-14)
 oval(x,y-19,15,12,ink);oval(x+1,y-19,14,11,light)
 oval(x+9,y-23,8,11,shade)
 oval(x+9,y-20,7,8,light)
 poly(shade,x+3,y-18,x+6+v,y-31,x+15+v,y-31,x+16,y-18)
 oval(x+11+v,y-33,7,7,ink);oval(x+11+v,y-33,6,6,mix(light,shade,.63))
 poly(0xe7955a,x+16+v,y-34,x+22+v,y-31,x+16+v,y-30)
 box(x+12+v,y-35,3,3,0xffdb78);box(x+13+v,y-34,2,2,ink)
 if(mod(t+k*.65,4)<.18)box(x+12+v,y-34,3,2,shade)
 for(let i=0;i<3;i++)line(x+5,y-26+i*2,x+14,y-24+i*2,[0x835678,0x857ca3,0xd3a2a5][i])
 const a=flight*R(18+14*sin(t*27))
 poly(shade,x+4,y-23,x-4,y-29-a,x-20,y-19-a,x-12,y-13,x+1,y-15)
 poly(light,x+3,y-23,x-4,y-27-a,x-17,y-19-a,x-4,y-22)
 for(let i=0;i<3;i++)line(x-12+i*4,y-22-a,x-9+i*4,y-17,mix(shade,ink,.46))
 if(!band)return
 box(x-3,y-10,18,9,ink);box(x-2,y-9,16,7,ring)
 for(let i=0;i<n;i++)box(x+5+(i-(n-1)/2)*4,y-8,2,5,ink)
}
function loftKey(x,y,b){
 const light=b?0xffeead:0xb16444
 oval(x,y,8,8,0x331f35);oval(x,y,7,7,light);oval(x,y,4,4,0x512630)
 box(x+5,y-2,28,5,0x452235);box(x+5,y-2,27,3,light)
 box(x+24,y-1,3,6,light);box(x+29,y-1,3,8,light);p(x-2,y-6,cream)
}
roads[4]=(a,s,t,q)=>{
 skyRoad(4,t,147,45,120,19)
 for(let i=0;i<4;i++){
  let x=119+43*i
  box(x,64+i%2*22,3,91,plum)
  for(let j=0;j<4;j++)box(x-10+j*6,61+i%2*22,1,10,plum)
  box(x-13,66+i%2*22,26,1,plum)
  wire(x,68+i%2*22,480,13,20,plum)
 }
 paving(4,139,168)
 railing(0,119,474,26)
 for(let j=0;j<6;j++){let x=198+j*51;beam(x,41,52,106,ink,0x885046,0x683a3d,honey)}
 // 阁楼的斜瓦和孔洞。
 poly(0x492640,172,48,209,14,425,14,473,48)
 for(let j=0;j<5;j++){
  let y=14+j*6
  for(let i=0;i<15+j;i++){
   let x=208-7*j+i*15
   poly(0x572e41,x-7,y+8,x,y,x+12,y,x+10,y+8)
   path(0xc6503d,x-7,y+7,x,y,x+12,y,x+8,y+7)
   line(x-4,y+6,x+1,y,0xf38e54)
  }
 }
 beam(173,44,301,8,ink,0x883c3d,0x752d3d,0xffc76e)
 for(let j=0;j<5;j++){
  let x=205+58*j
  box(x-25,51,53,83,0x411e2d);box(x-24,53,50,79,0xa75a42)
  for(let i=0;i<4;i++)box(x-23,57+i*14,48,1,0x693240)
  oval(x,81,20,21,0xf19a52);oval(x,82,19,20,0x321b2f)
  box(x-19,82,39,32,0x321b2f)
  for(let i=0;i<12;i++)line(x+ri(-15,4),ri(90,102),x+ri(1,17),ri(96,103),i%2?honey:0xb95033)
  box(x-26,51,3,74,0xed8a54)
 }
 beam(173,105,300,12,ink,0xd87c46,0x89403b,0xffcc85)
 for(let x of [194,301,439]){box(x,117,9,46,ink);box(x+1,119,5,42,wood)}
 phoneBox(s,18,15,t)
 mechanic(141,167,t,1,a.step>0)
 let stage=a.step||0,order=[2,3,0],aim=order[stage],dur=ui.dim||s.toss==null?1:sat((ui.t-s.toss)/.61)
 for(let k=0;k<5;k++){
  const slot=mod(k+2*stage,5),base=205+58*slot
  let x=lerp(205+58*mod(slot-2,5),base,ease(dur)),y=104-(20+7*k)*sin(PI*dur)
  loftDove(x,y,k,t,dur<1?1:0)
  roadPart(s,'dove'+slot,[base-26,58,53,49],ringName(k)+'　吹哨',()=>{
   if(k!==aim)return roadNo(s,'它不肯回来。林雀看着你，指了指这只鸽子的脚环。')
   a.step=stage+1;s.toss=ui.t;foley('whistle',-.25,0,true)
   if(a.step===3)roadSolved(s)
   else roadYes(s,(stage?'第二张纸上写着“黄环三刻，把钥匙捎回来。”':'鸽子带回一张纸，找蓝环一刻的那只。')+'它们换了位置。')
  })
 }
 streetCrate(190,142,256,45)
 panel(203,148,231,33,ink,0xffe29b,0xf6ca87,0x7f4337)
 type(211,158,'白沙医院',0x653047)
 for(let j=0;j<3;j++){
  let x=267+j*55,i=order[j],k=loftBands[i]
  box(x,151,54,26,j>stage?0xcf9b6f:0x472536)
  if(j>stage){center(x,158,54,'？',ink);continue}
  if(j===2&&q.fix){loftKey(x+10,163,true);continue}
  box(x+17,154,18,6,loftColor[k[0]])
  for(let z=0;z<k[1];z++)box(x+25+(z-(k[1]-1)/2)*4,155,2,4,ink)
  center(x,162,54,ringName(i),j<stage?0xe1ab80:C.white)
  if(j<stage)line(x+1,167,x+47,166,0xf1995a)
 }
 explain(s,'点一只信鸽，吹哨让它带回口信。纸条上写着“'+(ringName(aim??0))+'”。留意脚环，鸽子会换位置。','从左往右数。第一次找第三只，第二次找第一只，最后找第五只。')
}
function playCurtain(x,y,d,h,t){
 const red=0xb12638,shadow=0x4b152b,glow=0xe86235
 for(let j=0;j<h;j++){
  let w=R(9+20*(1-j/h)**2+3*sin(.6*t+j*.09))
  for(let i=0;i<w;i++)p(x+i*d,y+j,mix(shadow,red,.51+.48*sin(i*.68+j*.024)))
  if(j>h-6)line(x,y+j,x+w*d,y+j,j===h-3?0xffd557:gold)
  else p(x+w*d,y+j,glow)
 }
 for(let j=0;j<14;j++){
  let u=x+d*(4+j),v=y+h+.5*j
  line(u,y+h,u+d*cos(t+j/8),v+61,j%2?red:shadow)
 }
}
function puppet(x,y,i,t,active){
 const m=0x321727,k=active?0x572138:0x392337,l=active?0xffd890:0x69484d
 let v=active?R(4*sin(t*2.8+i)):0,z=active?R(sin(t*2+i)*2):0
 let u=x+z
 for(let j of [-1,1]){
  let a=x+j*7,b=x+j*(14+R(3*sin(i+t*.9))),d=y-28+j*v,z=y-17
  line(a,y-14,a+j*3,y,m);line(a+1,y-14,a+j*3+1,y,m)
  box(a-2+j*3,y-2,7,3,m)
  path(m,x+j*5,26,x+j*6,y-40)
  path(m,b,30,b,d)
  path(k,u,y-32,x+j*9,y-22,b,d)
  path(k,u,y-31,x+j*9,y-20,b,d+1)
  oval(b,d,2,2,m)
 }
 poly(k,x-5,y-33,x+6,y-33,x+10,y-11,x-11,y-12)
 for(let j of [-1,0,1])line(x+j*4,y-25,x+j*7,y-14,m)
 box(x-7,y-23,15,2,l)
 oval(u,y-39,8,7,m);oval(u+1,y-38,6,5,k)
 box(u-4,y-40,8,5,l);box(u-2,y-39,1,2,m);box(u+3,y-39,1,2,m)
 if(i===0||i===4)for(let j of [-1,1]){oval(u+j*7,y-44,4,4,m);line(u+8*j,y-45,u+10*j,y-26,m)}
 else if(i===2){oval(u,y-44,9,4,k);box(u-12,y-44,25,2,m)}
 else if(i===1){box(u-7,y-47,15,6,m);box(u-9,y-49,18,3,k);for(let j=-2;j<=2;j++)oval(u+j*4,y-50-abs(j),1,2,k)}
 else{poly(k,u-9,y-43,u,y-52,u+9,y-43);box(u-10,y-43,22,2,m)}
}
roads[5]=(a,s,t,q)=>{
 skyRoad(5,t,104,79,104);paving(5,142,306)
 for(let i=0;i<3;i++)wire(-20,6+i*4,232,28,17+i*4,0x351628)
 const lamps=a.lit||[1,0,1,0,1],names=['李琼','阮卿','柯枣','江月','沈音'],copper=0xd57843
 panel(123,-8,357,161,0x321326,copper,0x821d34,0x551632)
 panel(139,4,330,145,0x351328,0xfb9d3e,0x211328,0xc84e30)
 for(let y=19;y<139;y++)box(144,y,321,1,mix(0x20162a,0x48233d,y/139))
 for(let j=0;j<5;j++){
  let x=193+j*56,on=lamps[j],u=R(4*sin(t*.65+j)),light=on?0xffad54:0x472337
  if(on){
   for(let y=28;y<127;y++){
    let w=R((y-26)*.23+3)
    box(x-w+u,y,2*w,1,mix(0xff9e4b,0xffdc81,y/127))
   }
   lampBloom(x,83,32,83,0xff8043,.41)
  }
  puppet(x,112,j,t,on)
  if(!on){
   center(x-26,80,52,names[j],j===2?0xffe070:0xfec680)
   box(x-17,97,35,1,0x9e6446)
  }
  for(let k=0;k<6;k++)box(x-6+k*2,24,2,9,0x23162a)
  oval(x,33,7,4,0x221126);oval(x,34,5,2,on?0xffe9a3:0x613649)
  if(on)lampBloom(x,34,16,15,0xff8c36,.5)
  oval(x,124,11,6,on?0x64283a:0x4e2a40)
  oval(x,122,10,5,light)
  micro(x-1,120,String(j+1),on?plum:cream)
 }
 for(let j=0;j<11;j++){
  const x=144+30*j
  oval(x,5,27,20,0xffba44);oval(x,3,26,20,0xa32a33)
  oval(x,0,22,17,0x74162e)
  oval(x,0,16,14,0xbd3430);marqueeBulb(x,21,t)
 }
 playCurtain(130,0,1,97,t);playCurtain(477,0,-1,97,t)
 roadSign(253,2,100,'投币人',0x482038)
 beam(129,134,347,13,ink,0x873436,0xce5032,amberRoad)
 phoneBox(s,21,15,t);mechanic(128,177,t,1,q.fix)
 panel(153,145,304,41,ink,copper,0x472137,0x2c1326)
 for(let j=0;j<5;j++){
  let x=193+j*56,y=166,c=lamps[j]?0xff942c:0x6d4650
  oval(x,y,15,15,ink);oval(x,y,12,12,0x9e503e);oval(x,y+1,11,11,0x301629)
  let dy=lamps[j]?-3:1
  oval(x,y+dy,10,10,c);box(x-5,y-7+dy,10,1,0xe5945c);center(x-10,y-6+dy,21,String(j+1),lamps[j]?ink:C.white)
  if(lamps[j])lampBloom(x,y,23,21,0xff7d35,.33)
  roadPart(s,'spot'+j,[x-22,144,45,43],'第 '+(j+1)+' 路灯　连动左右两盏',()=>{
   a.lit=lamps.map((b,i)=>abs(j-i)<=1?1-b:b);fx('press')
   if(!a.lit.some(Boolean))roadSolved(s)
  })
 }
 explain(s,'熄灭戏台上全部五盏灯。每按一次，自己和紧挨的灯都会切换。玻璃上映出名字时，那盏灯就灭了。','重来后按第 1、3、5 路。刚好让两边的暗灯各变两次。')
}
