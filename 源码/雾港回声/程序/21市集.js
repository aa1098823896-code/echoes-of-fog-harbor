machine('weigh','挂秤复核',()=>({chosen:[]}), (v,q)=>{
 let mass=sum(v.chosen.map(j=>q[2][j])),target=q[1],tilt=clamp(-16,mass-target,16)
 let x=153,y=79
 panel(x-15,49,30,79,C.black,0xce814b,0x5a4243,0x271e30)
 for(let i=0;i<4;i++)line(71,y-tilt+i,236,y+tilt+i,[P.ink,0xffc165,0xa85c40,0x271b26][i])
 bronzeKnob(x,y+2,13,tilt/12)
 for(let k of [-1,1]){
  let u=x+k*79,b=y+tilt*k
  path(0xcb9064,u-31,b+40,u,b+1,u+31,b+40)
  oval(u,b+41,35,7,0x271728);oval(u,b+39,34,6,0xda9962);box(u-34,b+37,68,3,0xffcd76)
  center(u-30,b+47,60,(k===-1?'物件':mass+' 两'),C.text)
  if(k===-1){miniEnvelope(u-15,b+16,30,22)}
  else v.chosen.forEach((a,j)=>{box(u-21+j*12,b+32-2*j,10,7,0x643d32);box(u-20+j*12,b+30-2*j,8,3,0xefa941)})
 }
 lampEye(x,113,tilt===0,C.gold)
 const w=floor(233/q[2].length)
 q[2].forEach((n,i)=>{
  const a=39+i*w,active=v.chosen.includes(i)
  let hot=hit('mass'+i,a,164,w-2,40,'取放 '+n+' 两',()=>{if(active)v.chosen.splice(v.chosen.indexOf(i),1);else v.chosen.push(i);fx('press')})
  box(a+13,168,w-27,4,hot?C.gold:0x9c6d53)
  panel(a+2,172,w-5,29,C.black,0xf2c571,hot?0xc06942:active?0x9f3329:0x6d5054,0x361c29)
  center(a+2,181,w-5,n+' 两',C.text)
 })
},(v,q)=>sum(v.chosen.map(j=>q[2][j]))===q[1],(v,q)=>{
 // 可能有两种配法。和「指一步」一样，保留现有砝码中可用的，优先少动手。
 const changes=sum(v.chosen.map(j=>q[2][j]))===q[1]?[]:weightChanges(v,q)
 const x=q[2].filter((_,n)=>v.chosen.includes(n)!==changes.includes(n))
 return ['按下面的砝码放在右边，再按一次拿走。','右边要凑到 '+q[1]+' 两，左高右低就是放多了。','试试这几个，'+x.join('、')+'。']
},(v,q)=>sum(v.chosen.map(j=>q[2][j]))<q[1]?'右盘轻了。':'右盘重了。')
// 听证厅这一案借用汉字偏旁。非中文界面在每枚旧铅字旁另刻一个指示图案，
// 和证物签使用同一图案。线索仍要逐件收集，字盘位置、判定和提示级别都不改变。
const proofSymbols={
 '请':[8,28,28,28,62,8,0], '退':[4,2,127,2,4,0,0], '进':[20,20,127,20,127,20,20],
 '来':[8,8,73,42,28,8,127], '行':[8,8,28,42,73,8,8], '门':[127,65,65,65,69,65,65],
 '免':[62,67,69,73,81,97,62], '旁':[0,119,85,85,85,119,0], '交':[34,34,20,8,20,34,34],
 '听':[28,34,73,81,74,36,24], '命':[54,73,65,65,34,20,8], '费':[34,20,62,8,62,8,8]
}
function proofSymbol(x,y,ch,col){
 const rows=proofSymbols[ch]
 if(rows)for(let j=0;j<7;j++)for(let i=0;i<7;i++)if(rows[j]&(64>>i))p(x+i,y+j,col)
}
function proofLabel(x,y,w,ch,col){
 if(gameLang.startsWith('zh')||!proofSymbols[ch])return centerZH(x,y,w,ch,col)
 const u=x+floor(w/2)
 typeZH(u-13,y,ch,col)
 proofSymbol(u+5,y+2,ch,col)
}
machine('types','铅字校样',q=>({row:Array.from(q[1],()=>null)}),(v,q)=>{
 const w=floor(226/q[1].length),label=q[1].length===4?proofLabel:centerZH
 for(let j=0;j<q[1].length;j++){
  let a=43+j*w
  panel(a,56,w-4,47,C.black,C.light,0xf5d2ab,0x423042)
  label(a,72,w-4,v.row[j]??'　',P.mark);box(a+6,91,w-16,1,P.coffee)
  Array.from(q[2][j]).forEach((ch,i)=>{
   let hot=hit('glyph'+j+'-'+i,a,112+i*30,w-5,28,'取字 '+printedClue(ch),()=>{v.row[j]=ch;fx('key')})
   panel(a+1,112+i*30,w-6,28,C.black,0xb39883,v.row[j]===ch?0xa6322b:hot?0xb87b5c:0x584352,0x321e2d)
   label(a+1,120+i*30,w-6,ch,C.white)
  })
 }
},(v,q)=>v.row.join('')===q[1],(v,q)=>['挑每列下面的一块铅字，按住户的顺序试读。','第一个字是「'+q[1][0]+'」。','整句应该读成「'+q[1]+'」。'],'词组不对。重选这一列就可以换字。')
machine('chime','呼号接力',()=>({seq:''}),(v,q)=>{
 panel(35,54,240,48,C.black,0x614346,0x1f1729,0x61373c)
 type(47,62,'次序',C.gold)
 center(36,81,239,[...v.seq].map(n=>q[2][n-1]).join('　')||'空',C.text)
 for(let i=0;i<q[2].length;i++){
  let w=floor(242/q[2].length),x=36+i*w,u=R(x+w/2),c=[0xde3a2d,0xffe0aa,0xf0b637,0x5286ca][i]
  let hot=hit('tone'+i,x,110,w-1,62,q[2][i],()=>{if(v.seq.length>=q[1].length)return tell('请先撤去一个。');v.seq+=String(i+1);fx('press')})
  oval(u,128,19,17,ink);oval(u,126,17,15,hot?C.gold:c);oval(u-5,120,6,2,mix(c,0xffffff,.7));center(x,123,w,String(i+1),P.ink)
  center(x,149,w,q[2][i],C.text)
 }
 deckKey('undo',180,178,93,'退一格',()=>v.seq=v.seq.slice(0,-1))
 type(40,184,'共 '+q[1].length+' 次',C.light)
},(v,q)=>v.seq===q[1],(v,q)=>['点击下面的按钮。最先的放在左边。','开头应该是 '+q[2][q[1][0]-1]+'。','完整的次序是 '+[...q[1]].join('、')+'。'],'它们没有回应。再听听中间的次序。')
machine('mask','纸面遮字',q=>({seq:Array(q[1].length).fill('0')}),(v,q)=>{
 sheetOf(38,70,237,101,0xf8dcae)
 type(49,80,'给收件人看的副本',P.coffee)
 box(49,97,214,2,P.ink)
 let w=floor(212/q[1].length)
 q[1].forEach((s,i)=>{
  let x=51+w*i
  const hot=hit('mark'+i,x,109,w-3,47,s,()=>{v.seq[i]=v.seq[i]==='0'?'1':'0';fx('tick')})
  if(v.seq[i]==='1'){
   box(x,111,w-2,33,0x2e2233);box(x+3,109,w-11,3,0x412c38);box(x+7,143,w-7,2,ink)
   if(hot)center(x,121,w,s,0xe4af86)
  }else{center(x,121,w,s,P.ink);if(hot)corners(x,112,w-2,31,P.mark,3)}
 })
 center(39,184,236,'按一下遮住，再按还原',C.light)
},(v,q)=>v.seq.join('')===q[2],(v,q)=>['遮掉不该转述的部分，保留想要的信息。','看对方同意保留几栏。','只留下「'+q[1].filter((a,i)=>q[2][i]==='0').join('、')+'」。'],'涂改范围对不上委托。')

