handCraft[4]=(a,s)=>{
 const pins=[[88,92],[193,92],[88,180],[193,180],[140,44]]
 seed=15523
 for(let y=31;y<188;y++)for(let x=23;x<258;x++){
  const v=abs(mod(x-30,32)-16)+abs(mod(y+15,32)-16)
  const c=v<12?(v<7?0x84444c:0xad5a47):0x623647
  p(x,y,mix(c,0xf6d77b,rng()*.12))
 }
 for(let y=33;y<=186;y+=5){box(26,y,1,3,brass);box(254,y,1,3,brass)}
 for(let x=26;x<251;x+=5){box(x,34,3,1,brass);box(x,185,3,1,brass)}
 for(let [j,k] of stitchEdges){
  const [x,y]=pins[j],[u,v]=pins[k]
  for(let h=0;h<18;h++){let t=h/18;box(R(lerp(x,u,t)),R(lerp(y,v,t)),2,2,0xb8aa9f)}
 }
 for(let k=1;k<a.length;k++){
  let [x,y]=pins[a[k-1]],[u,v]=pins[a[k]]
  line(x+1,y+1,u+1,v+1,ink);line(x,y,u,v,0xffe5a5);line(x+1,y,u+1,v,brass)
 }
 if(ui.down.startsWith('pin')&&/^pin[0-4]$/.test(ui.down)){
  let [x,y]=pins[+ui.down.slice(-1)]
  line(x,y,clamp(20,ui.mx,262),clamp(27,ui.my,188),C.gold)
 }
 const pin=j=>{
  const from=a.at(-1)
  if(from===j)return
  const prev=from==null?null:across(from,j)
  if(prev===-1||visitedEdge(a).includes(prev)){s.readout=prev===-1?'两颗扣子之间没有旧针眼。':'这段已经缝过了，换一个方向。';fx('fail');return}
  a.push(j);s.readout='';foley('cloth',-.1,0,true)
 }
 for(let [j,[x,y]] of pins.entries()){
  const hot=handOp('pin'+j,x-12,y-12,25,25,s,'扣子 '+(j+1),()=>pin(j),'wire',{drop:z=>{
   if(!/^pin[0-4]$/.test(z.id))return
   if(!a.length)pin(j)
   if(a.at(-1)===j)pin(+z.id.slice(-1))
  }})
  const c=a.at(-1)===j||hot
  oval(x,y+2,8,8,0x341f35);oval(x,y,8,8,c?C.red:0xf3b364);oval(x,y-1,6,6,c?0xffebb7:0x813947)
  for(let k of [-2,2])for(let h of [-2,2])p(x+k,y+h,c?ink:0xffc86d)
  if(c)corners(x-11,y-11,23,23,C.gold,4)
 }
 type(29,198,(a.length?'已缝 '+(a.length-1)+' / 8':'点一颗扣子起针'),C.text)
 handKey('undo',181,194,76,'退一针',s,()=>a.pop())
}
function shadowWard(x,y,a,dye,ghost){
 let t=[0,-.58,.68,1.26][a[0]],u=[1.31,.74,-.81,.08][a[1]],d=[0,1,0,-1][a[2]]
 const limbs=(x,y,h,b,w,k)=>{
  let left=x+cos(h)*b*k,base=y+sin(h)*b
  let q=-sin(h)*w,r=cos(h)*w*k
  poly(dye,x-q,y-r,x+q,y+r,left+q*1.5,base+r*1.5,left-q*1.5,base-r*1.5)
  oval(left,base,4,4,dye)
  if(!ghost){line(x,y,left,base,0xc9693c);line(left,base,left+k*6,177,0x8b4939);workNail(x,y)}
 }
 const blouse=(shade)=>poly(shade,x-16,y-14,x+16,y-14,x+13,y+26,x+23,y+34,x-24,y+34,x-12,y+23)
 for(let k of [-1,1]){
  box(x+k*9-4,y+31,8,22,dye)
  const offset=a[2]===1?-9:a[2]===2?1:9
  chamfer(x+k*9-5+min(0,offset),y+49,10+abs(offset),6,2,dye)
 }
 blouse(dye)
 const right=a[2]===1||a[2]===0?1:-1
 box(x-5,y-25,11,13,dye);oval(x,y-31,13,15,dye)
 // 帽翅、发髻和鞋尖朝向都由第三根签联动。
 chamfer(x-16,y-47,33,10,3,dye);oval(x,y-45,10,6,dye)
 line(x,y-41,x+right*31,y-43-8*d,dye)
 oval(x+right*33,y-43-8*d,9,3,dye)
 oval(x-14*right,y-30,3,3,dye)
 if(!ghost){
  p(x-6*right,y-32,brass);box(x-10,y-6,22,1,0xcc7444)
  for(let j=0;j<3;j++)box(x-1,y+j*7,2,2,brass)
  box(x-15,y+21,30,5,0xb64d35)
  box(x,y+29,1,48,ink)
 }
 limbs(x-13,y-9,t,39,6,-1);limbs(x+13,y-9,u,39,6,1)
}
handCraft[5]=(a,s)=>{
 for(let y=31;y<180;y++)box(28,y,224,1,gradient([[31,0xb45538],[68,0xffb757],[138,0xffce76],[179,0xe08144]],y))
 lampBloom(126,82,70,64,0xffe687,.69)
 for(let u of [-1,1])for(let j=0;j<4;j++){
  let x=140+u*(112-j*7)
  poly(j%2?0x78232c:0x9f362e,x,34,x-11*u,34,x+(6-j)*u,114,x+10*u,179,x,179)
  line(x-3*u,38,x+u*6,119,0xdf6540)
 }
 shadowWard(141,106,[3,2,1],0xca6831,true)
 shadowWard(141,106,a,0x3b2130,false)
 for(let j=0;j<3;j++){
  const x=30+j*75,v=a[j]
  let f=()=>{a[j]=(v+1)%4;foley('wood',-.4+j*.29,0,true,.8)}
  let hot=handOp('rod'+j,x,181,71,33,s,['左袖','右袖','帽翅'][j],f)
  panel(x,182,70,32,0x391120,0xe6a353,hot?0xb6442d:0x6a3230,0x441b2a)
  center(x,188,71,['左袖','右袖','帽翅'][j],C.text)
  for(let k=0;k<4;k++)box(x+16+k*10,205,7,3,v===k?C.gold:0x2e1823)
 }
}
handCraft[6]=(a,s)=>{
 const totals=bulbCurrent(a)
 for(let j=0;j<2;j++){
  const y=j===0?33:164,goal=[10,9][j],power=totals[j+1],ok=power===goal
  const c=j===0?C.red:C.blue
  panel(26,y,228,47,0x160f1e,0xbb8256,0x42333a,0x321b27)
  panel(37,y+8,111,30,C.black,0xd9804c,0xffe099,0x613332)
  for(let k=0;k<=22;k++){
   const x=43+k*4
   box(x,y+11,1,k===goal?12:k%5?4:8,k===goal?0xce3329:0x613433)
   if(k===goal)poly(oxide,x-3,y+12,x+4,y+12,x,y+17)
  }
  line(93,y+34,43+power*4,y+12,0xa62427);workNail(93,y+34,3)
  type(157,y+17,power+' / '+goal,C.text)
  oval(229,y+22,15,15,ink);oval(229,y+20,13,13,ok?brass:0x673e3e);oval(229,y+19,10,10,ok?0xfffab7:0x382534)
  path(ok?C.gold:0x9f744f,223,y+17,226,y+24,229,y+20,232,y+24,235,y+17)
  if(ok)lampBloom(229,y+20,26,21,0xffb63b,.42)
  box(23,j===0?83:158,235,3,c)
 }
 for(let i=0;i<5;i++){
  const x=48+46*i,d=a[i],pos=d===1?-1:d===2?1:0
  let hot=handOp('toggle'+i,x-20,88,41,67,s,'分流 '+[2,3,4,6,7][i]+' 格',()=>{a[i]=(d+1)%3;foley('metal',.1,0,true)})
  for(let p of [-1,1]){
   const z=122+p*25
   box(x-1,z+(p<0?-12:0),3,12,d&&p===pos?C.gold:0x96604a)
  }
  panel(x-19,90,39,64,ink,0xd59250,hot?0xa85e3a:0x624443,0x321b28)
  box(x-14,95,28,54,ink)
  box(x-11,100,22,44,0x402331)
  let y=122+pos*15
  panel(x-15,y-11,31,22,0x140d1b,0xfce491,d===1?0xd24a2c:d===2?0x465586:0x7a5a4c,0x311522)
  center(x-15,y-6,31,String([2,3,4,6,7][i]),C.text)
 }
}
const borrowTiles=['长夜海从','水开衣人','门风半城','要明内灯']
handCraft[7]=(a,s)=>{
 const colors=[0xa33933,0x655082,0xc2673a,0x485482]
 for(let j=0;j<4;j++){
  let x=25+j*58
  panel(x,32,56,130,0x190f20,0xf5a860,colors[j],0x4d2937)
  for(let l of [4,49])box(x+l,34,1,126,mix(colors[j],0xffe2a0,.45))
  for(let y of [53,156])box(x+6,y,44,1,0xffc674)
  center(x,38,56,'第'+(j+1)+'册',C.gold)
  for(let k=0;k<4;k++){
   const n=j*4+k,y=56+k*24
   const hot=handOp('letter'+n,x+2,y,52,23,s,'第'+(j+1)+'册，第'+(k+1)+'行',()=>{if(a.length<4){a.push(n);fx('mail')}else s.readout='已经取了四个字。可以退一字。'})
   if(a.includes(n)||hot)box(x+7,y,42,23,hot?0xffce75:0xffe3ac)
   centerZH(x,y+5,56,borrowTiles[j][k],hot||a.includes(n)?P.ink:C.text)
   micro(x+9,y+8,''+(k+1),hot||a.includes(n)?P.coffee:0xffbe80)
  }
 }
 sheetOf(22,167,230,49,0xffe4a8,6)
 type(30,172,'借书条',P.coffee,0,langBook?83:0)
 type(langBook?119:77,172,'3/1　1/4　4/3　2/2',P.mark)
 for(let j=0;j<4;j++){
  let n=a[j]
  if(n!=null)typeZH(37+29*j,193,borrowTiles[floor(n/4)][n%4],P.blue,2)
  box(32+29*j,209,22,1,P.mark)
 }
 handKey('undo',166,190,73,'退一字',s,()=>a.pop(),'ghost')
}
