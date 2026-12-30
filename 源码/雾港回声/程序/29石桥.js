// 邮政纸件。选择每行的落戳处，或用纸袋的开窗读出上下两句。
machine('postmark','四路销戳',q=>({stamps:[0,0,0,0]}),(v,q)=>{
 sheetOf(37,55,236,145,0xffdda5,3)
 box(45,67,45,1,P.faint)
 for(let j=0;j<4;j++){
  let y=71+30*j
  for(let i=1;i<=4;i++){
   let x=58+i*41,lit=v.stamps[j]===i
   let hot=hit('pmark'+j+i,x-1,y,40,30,q[2][j]+' · 第 '+i+' 列',()=>{v.stamps[j]=lit?0:i;fx('press')})
   if(j===0)center(x,57,38,String(i),P.blue)
   if(hot)box(x,y+1,38,28,0xf5b366)
   dotted(x,y,40,P.coffee);box(x,y,1,30,P.faint)
   if(lit){
    let u=x+19,b=y+14
    let c=v.stamps.filter(k=>k===i).length>1?P.mark:P.blue
    for(let k=0;k<64;k++)p(u+12*sin(TAU*k/64),b-12*cos(TAU*k/64),c)
    for(let n of [-5,6])line(u-10,b+n,u+10,b+n,c)
    micro(u-5,b-2,'P'+String(j+1),c)
    box(u+10,b-1,7,1,c);box(u+11,b+2,6,1,c)
   }
  }
  if(!langBook||!twoLineKey(41,y,54,30,q[2][j],P.ink))right(langBook?94:90,y+8,q[2][j],P.ink,53)
  box(262,y,1,30,P.faint)
 }
 dotted(48,191,214,P.coffee)
},(v,q)=>v.stamps.join('')===q[1],(v,q)=>['点格子落戳。再按同一格撤销。横排、竖列各用一次。','从最上面一行开始，先在「'+q[2][0]+'」盖第 '+q[1][0]+' 列，红戳表示撞列了。','从上到下，列数依次选 '+[...q[1]].join('、')+'。'],v=>v.stamps.includes(0)?'还有空行。':new Set(v.stamps).size<4?'两枚戳叠在同一列。':'跟留下来的邮戳位置对不上。')
machine('ribbon','纸袋开窗',()=>({pos:[0,0]}),(v,q)=>{
 panel(36,53,242,149,C.black,0xf3b670,0x934932,0x2c1723)
 for(let a of [42,265])for(let b of [60,194])screwAt(a,b)
 for(let i=0;i<2;i++){
  let y=73+i*63,x=86,r=q[1+i],n=v.pos[i],l=r.length
  panel(x-5,y-4,149,50,0x341d29,0xb97145,0x512736,0xf5c077)
  box(x,y,139,41,0x361928);box(x,y+3,139,35,0xffdf9e)
  for(let j=0;j<4;j++){
   let b=x+8+j*33
   box(b,y+6,22,29,0xf3c388)
   centerZH(b,y+14,22,r[mod(n+j,l)],j===0||j===3?P.mark:P.ink)
   box(b+7,y+5,6,2,P.faint);box(b+7,y+34,6,2,P.faint)
  }
  adjust('left'+i,43,y+3,33,36,'〈',()=>v.pos[i]=mod(n+1,l),'纸带往左',0x4b4057)
  adjust('right'+i,237,y+3,31,36,'〉',()=>v.pos[i]=mod(n-1,l),'纸带往右',0x4b4057)
  for(let j=0;j<l;j++)box(125+j*10,y-12,7,4,j===n?C.gold:0x593140)
 }
},(v,q)=>v.pos.every((k,i)=>k===q[i+3]),(v,q)=>{
 const sentence=i=>(q[i+1]+q[i+1]).slice(q[3+i],q[3+i]+4)
 return ['两侧的键可以移动纸带。注意首尾两个红字。','上面以「'+sentence(0)[0]+'」开头，下面以「'+sentence(1)[0]+'」开头。','上行「'+sentence(0)+'」，下行「'+sentence(1)+'」。']
},(v,q)=>v.pos[0]===q[3]?'上行没错，下面的字对不上。':v.pos[1]===q[4]?'下行已经可读，再挪上面那行。':'开窗的边缘没有对准。')

