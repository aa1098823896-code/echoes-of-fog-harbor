// 量杯按实际容量倒，不会消耗掉多余的水。提示从玩家当前的局面反找最短方案。
function pourWater(q,p,i,j){
 const n=min(p[i],q[1][j]-p[j]),a=p.slice();a[i]-=n;a[j]+=n
 return a
}
function waterRoute(q,start){
 let seen=new Set([start.join(',')]),queue=[[start,[]]]
 for(let [p,trail] of queue){
  if(p.every((x,i)=>x===q[3][i]))return trail
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   if(i===j)continue
   let v=pourWater(q,p,i,j),key=v.join(',')
   if(!seen.has(key)){seen.add(key);queue.push([v,trail.concat([idFor(i).slice(1)+'至'+(j+1)])])}
  }
 }
 return null
}
machine('jugs','等分水量',q=>({p:[...q[2]],from:-1,trail:[]}), (v,q)=>{
 const rice=q[4]==='rice',which=rice?'斗':'壶',u=rice?9:10
 for(let j=0;j<3;j++){
  let x=45+78*j,h=q[1][j]*u,y=157-h
  const taken=v.from===j,a=v.p[j]
  let hot=hit('pot'+j,x-4,54,74,122,(j+1)+'号'+which+'　'+a+' / '+q[1][j],()=>{
   if(taken){v.from=-1;return}
   if(v.from<0){if(!a)return tell('这只'+which+'是空的。');v.from=j;fx('tick');return}
   let p=pourWater(q,v.p,v.from,j)
   if(v.p[j]===p[j])return tell('已经装满了。')
   if(v.trail.length>=100)v.trail.shift()
   v.trail.push(v.p);v.p=p;v.from=-1;fx('press')
  })
  if(hot||taken)corners(x-4,54,74,122,taken?C.red:C.gold)
  center(x,59,60,(j+1)+' 号',taken?C.red:C.text)
  let color=taken?0xffb04b:0xd1b885
  if(rice){
   panel(x+3,y-1,56,h+3,C.black,0xe99153,0x754132,0x4f2331)
   for(let k=1;k<7;k++)box(x+k*8+3,y+1,1,h-1,0x563038)
   for(let b of [y+3,149]){
    panel(x+1,b,61,6,C.black,taken?C.gold:0xee974e,0xad5f3b,0x542b33)
    for(let r of [4,53])box(x+r,b+2,2,2,C.gold)
   }
   let dy=157-u*a
   box(x+10,dy,40,u*a,0xe9b15f)
   if(a){
    seed=14500+j
    for(let i=0;i<38*a;i++){
     let n=ri(-18,18),b=ri(0,u*a-1),t=dy+b-R((1-(n/18)**2)*(a===q[1][j]?1:5))
     line(x+29+n,t,x+30+n,t+i%2,pick([0xffdf97,0xffedb4,0xcc7f3d,0xfcc664]))
    }
   }
   for(let k=1;k<q[1][j];k++)box(x+7,157-u*k,6,1,0x6b3031)
   box(x+1,y-2,61,3,color)
   center(x,162,62,a+' / '+q[1][j]+' 升',C.white)
   continue
  }
  panel(x+5,y-1,48,h+3,C.black,color,0x281f35,color)
  box(x+9,157-a*10,40,a*10,0x54749b)
  if(a){box(x+9,157-a*10,40,2,0x89c5d6);box(x+15,157-a*10,12,1,0xffebba)}
  for(let t=1;t<q[1][j];t++)box(x+7,157-10*t,6,1,0xcbbc99)
  path(color,x+53,y+6,x+61,y+6,x+61,149,x+53,149);box(x+2,y-1,55,3,color)
  center(x,162,62,a+' / '+q[1][j],C.white)
 }
 const ask=v.from>=0?'倒进哪一'+which+'？':'先选倒出的'+which
 if(!langBook||!twoLineKey(41,180,146,24,ask,C.gold,true))type(41,186,ask,C.gold,0,146)
 deckKey('undo',192,180,83,'撤销',()=>{v.from=-1;if(v.trail.length)v.p=v.trail.pop()})
},(v,q)=>q[3].every((n,i)=>v.p[i]===n),(v,q)=>{
 const trail=waterRoute(q,v.p)
 return ['先选倒出的一只，再选接的一只。倒满或倒空就停。','目标从左至右是 '+q[3].join('、')+' 格。'+(trail?.length?'试试 '+trail[0]+'。':''),trail?trail.length?'从这里起，'+trail.slice(0,6).join('，')+'。'+(trail.length>6?'再看提示。':''):'分量准确，可以核实。':'这一步走不通了，先复位。']
},'还有一只的分量不对。')
function shadowGrid(x,y,shape,hue,edge=0x4d3748){
 const unit=15
 for(let i=0;i<16;i++){
  let u=x+unit*(i%4),v=y+unit*floor(i/4)
  box(u,v,unit-1,unit-1,shape[i]==='1'?hue:edge)
  if(shape[i]==='1')box(u+1,v,unit-3,2,mix(hue,cream,.38))
 }
}
function turnShadow(a,b){
 let r=''
 for(let i=0;i<16;i++){
  let x=i%4,y=floor(i/4)
  let dx=b.h?3-x:x,dy=y
  for(let j=0;j<b.turn;j++)[dx,dy]=[dy,3-dx]
  r+=a[dy*4+dx]
 }
 return r
}
function castShadow(q,b){
 let u=turnShadow(q[2],b)
 return [...u].map((k,i)=>k==='1'||q[1][i]==='1'?'1':'0').join('')
}
const shadowGoal=q=>castShadow(q,{turn:q[3],h:q[4]})
machine('shadow','透光叠影',()=>({turn:0,h:false}), (v,q)=>{
 let a=turnShadow(q[2],v),b=castShadow(q,v),goal=shadowGoal(q)
 for(let i=0;i<3;i++){
  let x=36+i*82
  center(x,59,75,['转动的片','叠起来','原来的影'][i],i===2?C.gold:C.text)
  panel(x+1,79,72,73,C.black,0xd69759,0x563444,0x191325)
  shadowGrid(x+7,86,[a,b,goal][i],[0xffbb58,0xe8744d,0xffdc94][i])
 }
 deckKey('spin',41,174,105,'旋转一格',()=>{v.turn=(v.turn+1)%4;fx('press')})
 deckKey('flip',158,174,108,'左右翻面',()=>{v.h=!v.h;fx('tick')})
},(v,q)=>castShadow(q,v)===shadowGoal(q),(v,q)=>['中间是两片重叠透光的样子，右边是想要的影子。','只动左片。每转一次，右上角去往右下角。','先复位，向右转 '+q[3]+' 次，'+(q[4]?'再左右翻面。':'不用翻面。')],'光斑没有合上。看中间和右边哪里不同。')

