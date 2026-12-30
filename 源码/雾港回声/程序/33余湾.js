// 接出两通并行的电话。只要求两对端点连通，保留所有不冲突的走法。
const routesDone=(v,q,i)=>v.lines[i].at(-1)===q[2][i].at(-1)
const jackStep=(u,v)=>abs(floor(u/5)-floor(v/5))+abs(mod(u,5)-mod(v,5))===1
function selectJack(v,q,j){
 const i=v.pick,a=v.lines[i],b=v.lines[1-i]
 if(q[1].includes(j))return tell('这个孔坏了。')
 if(j===b[0]){v.pick=1-i;fx('tick');return}
 if(a.includes(j)){a.splice(a.indexOf(j)+1);fx('press');return}
 if(b.includes(j)||j===q[2][1-i].at(-1))return tell('两通电话不能挤在一个孔里。')
 if(routesDone(v,q,i))return tell('这条已经通了。点用过的孔，可退回那里。')
 if(!jackStep(a.at(-1),j))return tell('按亮框的孔，每次只走上下左右一格。')
 a.push(j);fx('tick')
 if(routesDone(v,q,i)){
  fx('ring',.12)
  if(!routesDone(v,q,1-i))v.pick=1-i
 }
}
// 接线端使用成对的图例，端子内只有 16 格，避免翻译成截断的人名。
function jackMark(k,x,y,c){
 if(k===5)micro(x-5,y-2,'SOS',c)
 if(k===9){box(x-1,y-5,3,11,c);box(x-5,y-1,11,3,c)}
 if(k===15){
  line(x-5,y,x,y-5,c);line(x,y-5,x+5,y,c)
  line(x-4,y,x-4,y+4,c);line(x+4,y,x+4,y+4,c)
  box(x-4,y+4,9,1,c);box(x-1,y+1,3,4,c)
 }
 if(k===19){
  box(x-4,y-5,9,2,c);outline(x-3,y-3,7,9,c)
  box(x-2,y+1,5,1,c);box(x,y-2,1,3,c)
 }
}
machine('parallel','台底布线',q=>({lines:q[2].map(r=>[r[0]]),pick:0}),(v,q)=>{
 let u=n=>51+mod(n,5)*31,b=n=>68+floor(n/5)*31,lines=v.lines
 const active=lines[v.pick],hues=[0xff6642,0x70b5ff]
 panel(32,51,161,157,0x1d0e18,0x875444,0x4c2e37,0x2e192b)
 for(let k=0;k<25;k++){
  let x=u(k),y=b(k)
  if(k%5!==4)line(x,y,x+31,y,0x23142a)
  if(k<20)line(x,y,x,y+31,0x23142a)
 }
 lines.forEach((a,i)=>a.slice(1).forEach((n,j)=>{
  let m=a[j]
  for(let k=-2;k<=2;k++)line(u(m)+k,b(m)+k,u(n)+k,b(n)+k,k===-1?C.text:k===2?0x170f17:hues[i])
 }))
 for(let k=0;k<25;k++){
  let x=u(k),y=b(k),out=q[1].includes(k),tag=({5:'救',9:'医',15:'家',19:'亭'})[k]
  let focus=lines.findIndex(a=>a.includes(k)),t=k===5||k===9?0:k===15||k===19?1:focus
  let hot=hit('socket'+k,x-14,y-14,29,29,tag|| (out?'坏孔':'沿线走'),()=>selectJack(v,q,k))
  if(out){screwAt(x,y);continue}
  let color=t===-1?0xab7657:hues[t]
  oval(x,y,11,11,0x24142c);oval(x,y,10,10,color);oval(x,y,8,8,t===-1||tag?0x211526:0x563447)
  if(tag)langBook?jackMark(k,x,y,color):center(x-10,y-6,20,tag,color)
  else if(focus!==-1)oval(x,y,5,5,color)
  let possible=!routesDone(v,q,v.pick)&&jackStep(active.at(-1),k)&&focus===-1&&(t===-1||t===v.pick)
  if(hot||possible)corners(x-12,y-12,25,25,hot?C.white:C.gold,3)
 }
 for(let j=0;j<2;j++){
  let y=55+j*36
  const pressed=adjust('choose'+j,198,y,80,29,langBook?'→':['救 → 医','家 → 亭'][j],()=>v.pick=j,'切换到'+(j?'蓝线':'红线'),j?0x31466f:0x973838)
  if(langBook){
   const ink=pressed?P.ink:C.text
   jackMark(5+j*10,216,y+14,ink);jackMark(9+j*10,259,y+14,ink)
  }
  if(v.pick===j)corners(196,y-2,84,33,C.gold)
  if(routesDone(v,q,j))lampEye(272,y+5,true,C.gold,3)
 }
 text(199,130,'点邻孔续线。按原路可退回。',84,C.light,langBook?4:3,langBook?12:14)
 deckKey('undo',199,181,79,'退一孔',()=>{if(active.length>1)active.pop()})
},(v,q)=>v.lines.every((_,i)=>routesDone(v,q,i)),(v,q)=>['先点金色框里的相邻孔。到达医或亭，自动换线。用过的孔留给原来的线。','从救开始，先去左上角，横过两格再回到中间一排。下方一排留给另一根线。','复位后，红线上右右下下右右上。蓝线下右右右上右。'],(v,q)=>!routesDone(v,q,0)?'医院还没接通。':'家里那盏灯还没亮。')
