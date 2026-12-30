// 原件和铅字逐列对位。只有一个不同的字。加急单需要拣回正确铅字。
function printRoller(x,y,u,h,inkColor,shine,spin=0){
 for(let j=0;j<h;j++)box(x,y+j,u,1,mix(inkColor,shine,.11+.89*max(0,sin(PI*min(1,j*1.4/h)))**2))
 box(x,y,u,1,0x150f1b);box(x,y+h-1,u,1,ink)
 for(let k of [4,8,u-11,u-7])box(x+k,y+1,2,h-2,0x24192b)
 for(let k=15;k<u-15;k+=5)p(x+k,y+2+mod(floor(spin)+k*4,h-4),inkColor)
}
function typeSlug(id,x,y,ch,readOnly,run,bright=false){
 const hot=!readOnly&&hit(id,x-1,y-3,28,38,/[一-鿿]/.test(ch)?printedClue(ch):ch,run)
 const v=y+(hot?ui.down===id?3:-3:0)
 const metal=bright?0xac472c:hot?0x996440:readOnly?0x4b3946:0x6a5660
 chamfer(x+1,y+3,27,33,2,0x160e1c)
 panel(x,v,26,32,ink,0xe0a16a,metal,0x332139)
 box(x+3,v+25,20,1,0x2c2030);box(x+9,v+27,8,2,0x382233)
 panel(x+2,v+1,22,23,0x403044,0xead3ac,bright||hot?0xffd27c:readOnly?0xc3a87f:0xf3ddb5,0x745253)
 centerZH(x,v+6,26,ch,bright?P.mark:P.ink)
 if(hot||bright){
  box(x+3,v+20,20,2,P.mark)
  poly(P.mark,x+10,v-3,x+13,v-7,x+16,v-3)
 }
 return hot
}
function proofRoom(w,s){
 const fixing=w.redo,idx=w.step,[raw,types,,full,start,end]=cableLine(w,idx)
 shiftFrame(w,fixing?'在下面的字盘上挑回正确的铅字。':w.rush?'找出错字，再换上正确的铅字。':'对照上面的原件，按下打错的那枚铅字。',0x512937)
 const signed=s.stamped,stepOK=signed?.ok,elapsed=signed?ui.t-signed.t:2
 const roll=ui.dim?1:ease(elapsed/.23),metal=0x493345
 chamfer(17,60,449,160,6,0x1d1222);chamfer(18,58,446,158,6,0x694348)
 panel(25,78,430,131,ink,0x6c5861,metal,0x2c2030)
 // 两端卡纸器、齿轮、红黑色带
 printRoller(19,53,442,28,0x2e1b26,0x896157,roll*20)
 for(let x of [24,455]){
  roller(x,68,13,roll*2,0xbd7543)
  box(x-6,82,13,28,ink)
  box(x-4,84,9,24,0x4f3b44)
  screwAt(x,91);screwAt(x,104)
 }
 box(35,57,409,78,ink)
 sheetOf(43,51,393,76,0xecd3ac)
 for(let j=0;j<7;j++)for(let x of [50,429]){
  oval(x,56+j*10,2,2,0x412938);p(x+1,55+j*10,0x573343)
 }
 for(let x of [56,420])dotted(x,53,68,0xa26a57,true)
 box(62,71,353,1,P.line)
 type(69,55,'市内电报',P.mark,1,101);right(410,55,'校样　第 '+(idx+1)+' / 3 行',P.coffee,163)
 dotted(174,63,66,0xb98b71)
 const k=correctSlot(w),advance=28,x0=R(265-types.length*advance*.5)
 const offset=R(7*(1-roll))
 // 按每字实际列宽标出位置，错字前不显示答案。
 if(full){
  // 划出正在校对的一段。两行铅字同列排布，整封电文不透露哪一枚字有错。
  const slim=locWidth(full)>347,wt=t=>locWidth(t,slim),x=R(239-wt(full)/2)
  drawLetterLine(x,73,full,P.coffee,0,slim)
  box(x+wt(full.slice(0,start)),85,wt(full.slice(start,end)),1,P.mark)
 }
 stampMark(66,full?91:83,cut('原件',max(24,x0-80)),P.mark)
 for(let i=0;i<raw.length;i++){
  const x=x0+i*advance
  dotted(x+26,full?88:76,full?21:31,P.line,true)
  centerZH(x,full?94-R(offset*.65):87-offset,26,raw[i],P.ink)
 }
 printRoller(19,113,441,15,0x1c1020,0x493046,roll*18)
 box(47,116,386,4,0x2e1726);box(47,120,386,3,0xae2c37)
 printRoller(24,165,432,12,0x271725,0x774548)
 panel(27,128,426,39,0x1b1121,0xaa6862,0x352331,0x512f40)
 tag(63,138,cut('清样',max(24,x0-74)),0x934335)
 for(let i=0;i<types.length;i++){
  const x=x0+i*advance,picked=fixing&&i===k
  if(typeSlug('work'+i,x,129,types[i],fixing,()=>workStep(i),picked)||picked){
   outline(x+1,full?88:80-offset,24,full?21:27,P.mark)
   box(x+10,109,6,2,P.mark)
  }
 }
 if(fixing){
  panel(50,175,380,45,ink,0xc2946d,0x432336,0x251426)
  if(langBook)langPair(63,190,151,jobWord(7,'字盘'),stampWide+types[k]+'  →  ?',C.gold,C.text)
  else{type(68,190,'字盘',C.gold);type(113,190,'换掉「'+types[k]+'」',C.text)}
  for(let [i,ch] of cableOptions(w).entries()){
   const x=223+i*57
   typeSlug('slug'+i,x,180,ch,false,()=>fitSlug(i))
   micro(x+31,193,String(i+1),C.gold)
  }
 }else{
  box(34,182,411,29,ink)
  box(36,184,407,25,0x483447)
  for(let i=0;i<3;i++){
   const x=59+i*28
   socket(x,196,false,i<idx,i===idx?C.gold:0x7e5e4f)
   if(i<idx&&w.hits){
    const z=w.rows[i],j=w.hits[i]
    const ok=z[0][j]!==z[1][j]
    if(ok)tickMark(x-4,196,0xffdea8,7)
    else{line(x-3,193,x+3,199,C.red);line(x+3,193,x-3,199,C.red)}
   }else center(x-9,190,18,''+(i+1),i===idx?C.gold:C.text)
  }
  if(!signed)type(146,190,jobWord(6,w.rush?'找到错字，先别急着换下行。':'一行只错一个字。'),C.text,0,287)
  else{
   const [a,b]=cableLine(w,signed.step),u=Array.from(a).findIndex((s,i)=>b[i]!==s)
   type(144,190,stepOK?'已换好　＋3 元':'漏校　这行没奖金',stepOK?C.gold:C.red,0,174)
   right(426,190,langBook?stampWide+b[u]+' → '+a[u]:b[u]+' 应作 '+a[u],C.white,104)
  }
 }
}
