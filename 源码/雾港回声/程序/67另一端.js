handCraft[8]=(a,s)=>{
 const x=32,top=41,w=216,light=0x9caccf
 panel(24,34,232,93,ink,0xc9a47a,0x62443d,0x492735)
 panel(30,40,220,81,C.black,0x291520,0x181629,0xdf8c52)
 for(let x=35;x<245;x+=13)box(x,45,1,69,0x34273a)
 for(let y=50;y<119;y+=10)box(35,y,209,1,0x2f263d)
 let ok=solvedInHome(8,a)
 for(let [freq,shift,c] of [[4,4,C.gold],[...a,ok?C.white:light]]){
  let old=null
  for(let j=2;j<w-2;j++){
   const v=TAU*(j*freq/w+shift/8)
   let y=80+R(21*sin(v)+4*sin(2*v))
   if(old)line(x+j-1,old,x+j,y,c)
   old=y
  }
 }
 if(ok)lampBloom(138,81,104,34,0xffb766,.32)
 for(let j=0;j<2;j++){
  let y=149+j*41,start=89,last=224,k=j?0:1,z=j?7:6
  const listen=n=>{
   n=clamp(k,n,7)
   if(a[j]===n)return
   a[j]=n;fx('tick')
   if(solvedInHome(8,a))fx('tune')
  }
  const hot=handOp('wave'+j,start-7,y-14,150,30,s,j?'调相位':'调波峰',()=>listen(k+R((ui.mx-start)*z/(last-start))),'slider',{nudge:b=>listen(a[j]+b)})
  type(34,y-6,j?'相位':'波峰',C.text)
  box(start,y-2,last-start+2,5,ink);box(start,y+3,last-start,1,0xb0674d)
  for(let q=0;q<=z;q++){let u=start+R(q*(last-start)/z);box(u,y-10,1,6,C.light);micro(u-2,y+10,String(q+1),C.light)}
  let q=start+R((a[j]-k)*(last-start)/z)
  panel(q-6,y-10,14,21,ink,0xffe893,hot?0xf04831:0xca572c,0x74282c)
  box(q,y-6,1,13,C.white)
 }
}
handCraft[9]=(a,s)=>{
 const t=ui.dim?1:ui.t
 const lamp=0xffb75d,out=0x2c1731,pine=0x633238
 panel(23,31,235,182,out,lamp,0xc16440,pine)
 for(let i=0;i<5;i++){
  const x=30+45*i,start=37
  for(let y=0;y<154;y++)box(x,start+y,40,1,gradient([[0,0x322047],[38,0xb14c56],[51,0xff8a52],[62,0xffcb70],[73,0x683245],[95,0x2e263e],[153,0x141123]],y))
  for(let j=0;j<37;j+=6)box(x+j,start+R(55+5*sin(i*2+j)),6,28,out)
  for(let j=0;j<33;j++){
   let v=mod(j*71+i*31+t*51,151),u=x+4+mod(j*71+i*27-floor(v*.18),34)
   line(u,start+v,u-1,start+v+4,i%2?0xf08970:0xc98179)
  }
 }
 box(27,84,226,8,pine);box(27,85,226,1,0xffaf6a)
 box(27,190,226,18,pine)
 for(let j=0;j<5;j++){
  let x=49+45*j,y=a[j]?165:107
  let hot=handOp('bolt'+j,x-20,67,41,140,s,'扳动第 '+(j+1)+' 个扣',()=>{
   for(let n=max(0,j-1);n<=min(4,j+1);n++)a[n]^=1
   foley('metal',-.34+j*.16,0,true)
  })
  panel(x-14,72,29,111,ink,lamp,hot?0xc46838:0x7a4941,pine)
  panel(x-7,87,15,84,out,0x784339,0x3c2130,pine)
  panel(x-4,y-29,9,40,ink,0xf6cb82,0xbd764e,0x563134)
  workNail(x,78);workNail(x,176)
  oval(x,y,13,10,out);oval(x,y-2,12,9,hot?lightBrass():0xcc6e36)
  oval(x,y-3,9,7,0xffb254);box(x-6,y-8,9,2,0xffeda5)
  oval(x,199,5,5,ink);oval(x,199,3,3,a[j]?brass:0x653632)
 }
 function lightBrass(){return 0xffeb93}
}
handCraft[10]=(a,s)=>{
 const paper=0xffdd99
 const lights=lampMap
 sheetOf(24,29,230,186,paper,2)
 seed=827
 for(let x=27;x<246;x+=9)for(let y=35;y<206;y+=7)box(x+ri(0,2),y,7,4,0xf0c78d)
 for(let x=0;x<220;x++)box(27+x,187-R(12*sin(x*.03)),1,8,0xd3a487)
 for(let j=0;j<4;j++){
  const x=65+49*j,y=67+36*j
  const row=a.filter(v=>floor(v/4)===j).length,col=a.filter(v=>v%4===j).length
  for(let i=0;i<4;i++){
   const z=65+49*i
   if(row===1)box(z-21,y-13,43,27,0xf0bc70)
   if(col===1)box(x-20,54+i*36,41,26,0xeab273)
  }
 }
 for(let j=0;j<4;j++){
  const x=65+j*49,y=67+36*j
  const marker=(x,y,n)=>{if(!n)outline(x-3,y-3,7,7,P.coffee);else if(n===1)tickMark(x-5,y-3,P.blue,8);else{line(x-4,y-4,x+4,y+4,P.mark);line(x+4,y-4,x-4,y+4,P.mark)}}
  marker(35,y,a.filter(v=>floor(v/4)===j).length)
  marker(x,41,a.filter(v=>v%4===j).length)
 }
 for(let j=0;j<16;j++){
  const x=65+(j%4)*49,y=67+floor(j/4)*36,lit=lights.includes(j)
  const hot=handOp('hut'+j,x-22,y-16,45,32,s,'第 '+(floor(j/4)+1)+' 街第 '+(j%4+1)+' 号',()=>{
   if(!lit){s.readout='这家熄灯了，邮差没进去。';return}
   if(a.includes(j))a.splice(a.indexOf(j),1)
   else if(a.length===4)s.readout='先摘一颗图钉。'
   else a.push(j)
  })
  const selected=a.includes(j)
  const edge=selected?0x9f2528:lit?0x563e49:0xab8771
  box(x-11,y-5,23,15,edge);poly(edge,x-15,y-4,x,y-13,x+15,y-4)
  for(let dx of [-7,3])box(x+dx,y-3,5,7,lit?0xffe8a8:0x765c60)
  if(selected){
   oval(x+9,y-7,7,7,0x6e2032);oval(x+9,y-8,6,6,0xee4b2e);box(x+7,y-12,4,2,0xffe596)
  }
  if(hot)corners(x-20,y-15,41,30,P.mark,3)
 }
 center(28,194,221,'图钉 '+a.length+' / 4　　再点可以摘下',P.coffee)
}
handCraft[11]=(a,s)=>{
 const x=118,y=121
 const arm=.64,br=0xffbb62,orange=0xc0492b
 const add=k=>{
  if(a.length<4){a.push(k%10);fx('tick');s.readout=''}
  else s.readout='号码已经拨全了。'
 }
 const theta=(cx=ui.mx,cy=ui.my)=>Math.atan2(cy-y,cx-x)
 const turn=n=>.192+n*.489
 const returnTo=(v,n)=>{
  s.bounce=ui.t;s.dist=v;s.spin=null
  if(v>=turn(n)-.16)add(n)
  else s.readout='朝顺时针转到挡片再松手。'
  for(let j=0;j<n;j++)foley('metal',-.1,.038*j,true,.2)
 }
 const rate=s.dist?ramp(ui.t-s.bounce,0,.2+s.dist*.07):1
 // 松手后棘轮回位，下一次触摸始终对准固定的数字孔。
 const rot=s.spin?.v||0,ratchet=rot||(ui.dim?0:(s.dist||0)*(1-rate))
 oval(x,y+4,90,90,0x160e1b);oval(x,y,89,89,0x893027)
 oval(x,y,86,86,br);oval(x,y,83,83,0x392132)
 for(let j=1;j<=10;j++){
  const v=arm-turn(j)
  let u=x+R(75*cos(v)),b=y+R(75*sin(v))
  handOp('outer'+(j%10),u-9,b-9,19,19,s,'按 '+j%10,()=>add(j))
  center(u-9,b-6,18,String(j%10),br)
 }
 oval(x,y,67,67,0x16131c);oval(x,y-1,65,65,0xcf8a56);oval(x,y,63,63,0x994831)
 for(let j=0;j<50;j++){
  const v=ratchet+TAU*j/50,u=cos(v),b=sin(v)
  line(x+u*64,y+b*64,x+u*67,y+b*67,j%5?0xd49b68:br)
 }
 oval(x,y,37,37,0x361724);oval(x,y,34,34,0xffdfa4)
 for(let j=0;j<8;j++){
  const v=ratchet+TAU*j/8
  oval(x+R(31*cos(v)),y+R(31*sin(v)),1,1,j?0xba684a:0xcf2f2a)
 }
 micro(x-14,y-17,'0  -  9',P.mark)
 center(x-30,y-6,60,a.join('')+'-'.repeat(4-a.length),P.ink,2)
 type(x-12,y+9,'回拨',P.coffee)
 for(let j=1;j<=10;j++){
  const v=arm-turn(j)+rot,u=x+R(cos(v)*51),b=y+R(sin(v)*51)
  const id='wheel'+(j%10)
  const hot=handOp(id,u-11,b-11,23,23,s,'拨 '+j%10,()=>add(j),'spool',{
   start:()=>{s.dist=0;s.spin={v:0,t:theta(),travel:0}},
   move:()=>{
    if(!s.spin)return
    let q=theta(),change=mod(q-s.spin.t+PI,TAU)-PI
    s.spin.v=clamp(0,s.spin.v+change,turn(j));s.spin.t=q;s.spin.travel+=abs(change)
   },
   release:()=>{
    if(!s.spin)return
    if(s.spin.travel<.14){s.spin=null;add(j);foley('metal',-.1,.04,true,.65)}
    else returnTo(s.spin.v,j)
   },
   cancel:()=>s.spin=null
  })
  oval(u,b,11,11,hot||ui.down===id?br:0xe99c55)
  oval(u,b,9,9,0x1b101d);oval(u,b+2,8,7,hot?0xffbc63:0xffdda1)
  center(u-8,b-4,16,String(j%10),P.ink)
 }
 poly(ink,150,151,178,142,210,170,180,181)
 poly(0xbb7a4b,152,151,178,145,205,169,181,177)
 line(153,151,178,145,0xffdda0)
 type(212,56,'顺时',C.gold);type(212,73,'针转',C.gold)
 path(C.gold,203,101,211,119,211,136,207,144,206,137)
 handKey('undo',211,182,51,'退格',s,()=>a.pop())
}
