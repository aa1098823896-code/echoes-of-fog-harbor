function itemArt(id,x,y,t){
 const shadow=0x28192a,m=0xffdc94,l=0x9b5e43,r=0xd94a2e,blue=0x545372
 oval(x,y+26,57,7,0x171322)
 if(id==='tape')return tapeBody(x-46,y-26,t)
 if(id==='oats'){
  for(let j of [0,1]){
   let u=x-45+21*j,v=y-20+13*j
   panel(u,v,68,28,shadow,C.gold,r,0x96272d)
   box(u+9,v+2,19,24,m);for(let k=0;k<7;k++)box(u+3,v+2+k*4,3,2,C.gold)
   for(let k=0;k<9;k++)box(u+13+k%3*5,v+6+floor(k/3)*6,2,2,l)
   type(u+34,v+7,'谷饼',P.light)
  }
 }else if(id==='bike'){
  for(let z of [-34,34]){
   oval(x+z,y+6,18,18,0x0d0c1a);oval(x+z,y+6,15,15,0x9c8076);oval(x+z,y+6,14,14,0x403646)
   for(let i=0;i<5;i++)line(x+z+14*sin(i*PI/5),y+6-14*cos(i*PI/5),x+z-14*sin(i*PI/5),y+6+14*cos(i*PI/5),0x8d7173)
  }
  for(let k=0;k<3;k++)path([r,C.gold,r][k],x-34,y+6+k,x-17,y-15+k,x+22,y-15+k,x+34,y+6+k,x+14,y-28+k,x+29,y-28+k)
  path(m,x-16,y-19,x-3,y+8,x+20,y-15)
  path(r,x-17,y-19,x-4,y+8,x+19,y-15)
  path(m,x-34,y+6,x-3,y+8)
  box(x-26,y-23,17,5,shadow);box(x-25,y-22,16,2,l);oval(x-2,y+8,5,5,shadow);line(x-4,y+6,x+6,y+12,m)
 }else if(id==='headset'){
  for(let k of [-1,1]){
   for(let i=0;i<33;i++){
    let u=x+k*R(cos(i/21)*33),v=y+4-R(33*sin(i/21))
    oval(u,v,3,3,0x100f19);p(u,v-3,m)
   }
   panel(x+k*34-9,y-7,18,30,shadow,m,blue,shadow)
   box(x+k*28-4,y-4,8,24,0x1a1620);box(x+k*34,y-4,3,24,r)
  }
  wire(x+36,y+23,x+68,y+18,8,0x251727,2)
 }else if(id==='meter'){
  oval(x-7,y-4,25,25,m);oval(x-7,y-4,22,22,shadow)
  oval(x-7,y-4,19,19,blue);poly(0x9690ac,x-23,y-8,x-17,y-20,x+5,y-14,x+9,y-5)
  for(let j=0;j<8;j++)line(x+8+j,y+12,x+32+j,y+30,j===1?m:l)
 }else if(id==='pillow'){
  chamfer(x-48,y-21,96,42,9,0x895955);chamfer(x-47,y-22,94,38,9,0xffd09b)
  for(let i=0;i<5;i++)box(x-42+i*2,y-13,1,26,0xb07169)
  for(let j=0;j<3;j++){oval(x+14*j,y,4,3,0x954548);box(x+14*j,y-1,2,2,P.light)}
 }else if(id==='screen'){
  panel(x-51,y-23,101,49,0x161020,m,l,shadow)
  for(let i=0;i<31;i++)box(x-48+i*3,y-19,2,42,0x331e29)
  for(let j=0;j<11;j++)box(x-48,y-18+j*4,94,1,m)
 }else{
  for(let i=0;i<3;i++)sheetOf(x-44+i*2,y-24+i*2,83,45,i===2?id==='pass'?0xebaa65:0xeadcb2:blue)
  type(x-32,y-15,id==='pass'?'市营电车':id==='guide'?'站台时刻':'复写专用',P.mark)
  for(let i=0;i<3;i++)dotted(x-32,y+3+4*i,56,P.coffee)
  stampMark(x+8,y,'港')
 }
}
panels.shop=s=>{
 deck('南街五金行','现钱 '+g.purse+' 元')
 let i=s.i??0,item=stock[i],[id,label,cost,msg]=item
 for(let j=0;j<stock.length;j++){
  const [k,n,pay]=stock[j],y=48+j*19
  const hot=hit('goods'+j,33,y,160,19,n,()=>s.i=j)
  if(j===i||hot)box(32,y,164,19,hot?0xb17b63:0x793532)
  const ink=j===i||hot?C.white:C.light,price=g.gear[k]?'已购':pay+' 元'
  if(langBook)langPair(38,y+3,150,n,price,ink,C.gold)
  else{type(38,y+3,n,ink);right(188,y+3,price,C.gold)}
 }
 box(207,52,1,185,C.black)
 panel(215,49,232,87,0x160f1a,0x8b6055,0x453444,0x1f1322)
 itemArt(id,330,90,1)
 if(langBook)langPair(220,145,220,label,cost+' 元',C.gold,C.text)
 else{type(220,145,label,C.gold);right(440,145,cost+' 元',C.text)}
 text(220,165,msg,224,C.text,3)
 deckKey('ledger',218,215,78,'去挣钱',()=>go('job'))
 deckKey('go',301,215,138,g.gear[id]?'已经买过':'买下'+label,g.gear[id]?null:()=>buy(i),true)
}
panels.work=s=>{
 const w=g.work
 if(!w)return panels.job({})
 return [nightMail,bulbBench,proofRoom][w.idx](w,s)
}
