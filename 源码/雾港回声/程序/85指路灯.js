// 随身手册的第三层提示。指向此刻能操作的那一个零件，保持手动。
// 只用现状找一步。试过的倒法、转过的弯头、已经接好的孔都尽量保留。
function fewSwitches(cells,goal){
 let best=null
 for(let mask=1;mask<1<<cells;mask++){
  const picks=[]
  for(let i=0;i<cells;i++)if(mask&(1<<i))picks.push(i)
  if((!best||best.length>picks.length)&&goal(picks))best=picks
 }
 return best
}
function loomChanges(v,q){
 return fewSwitches(v.row.length,ids=>[...v.row].every((b,n)=>{
  let invert=ids.filter(j=>j===n||q[3]&&abs(j-n)===1).length%2
  return (+b^invert)===Number(q[1][n])
 }))
}
function weightChanges(v,q){
 return fewSwitches(q[2].length,ids=>sum(q[2].filter((_,n)=>v.chosen.includes(n)!==ids.includes(n)))===q[1])
}
const cablePlans=new Map()
function twinWays(q){
 if(cablePlans.has(q))return cablePlans.get(q)
 const paths=[]
 function extend(a,b){
  let i=b?1:0,r=b||a,p=r.at(-1)
  if(p===q[2][i].at(-1)){
   if(!i)extend(a,[q[2][1][0]])
   else paths.push([a,b])
   return
  }
  for(let k of [p+1,p-1,p+5,p-5]){
   if(!intFit(0,k,24)||!jackStep(p,k)||q[1].includes(k)||a.includes(k)||b?.includes(k))continue
   if(!i&&(k===q[2][1][0]||k===q[2][1].at(-1)))continue
   if(i)extend(a,b.concat(k))
   else extend(a.concat(k))
  }
 }
 extend([q[2][0][0]],null)
 cablePlans.set(q,paths)
 return paths
}
const sharedHoles=(a,b)=>{let i=0;while(i<a.length&&a[i]===b[i])i++;return i}
function cableTip(v,q){
 let best=null,tax=Infinity
 for(let paths of twinWays(q)){
  // 先保住玩家已经铺的线。空板和仍然合图的半截线路优先沿实物图走。
  let price=paths.every((r,i)=>r.join()===q[2][i].join())?-30:0,retract=[],more=[]
  for(let i of [v.pick,1-v.pick]){
   const used=v.lines[i],target=paths[i],n=sharedHoles(used,target)
   if(n<used.length)retract.push([i,used[n-1]])
   else if(n<target.length)more.push([i,target[n]])
   price+=(used.length-n)*60+target.length-n
  }
  if(price<tax&&retract.length+more.length){
   tax=price
   best=[...(retract[0]||more[0]),!!retract.length]
  }
 }
 if(!best)return null
 const [i,n,back]=best,wire=i?'蓝':'红'
 if(i!==v.pick)return partCue('choose'+i,back?'wireBack':'wireOther',wire)
 const p=v.lines[i].at(-1),row=floor(n/5)+1,col=n%5+1,dir=stepDirection(({1:'右','-1':'左',5:'下','-5':'上'})[n-p])
 return back?partCue('socket'+n,'retreat',row,col):partCue('socket'+n,'wire',wire,dir,row,col)
}
// 整句先选语种，再填题面参数。画面用的箭头、铅字与控件名在此确定，后续不再逐字翻译。
function stepPhrase(key,...args){
 const template=gamePacks._guide[gameLang][key]
 const result=template.replace(/\{(\d+)\}/g,(_,i)=>lineString(args[i]))
 return langBook?stampWide+result:result
}
const partCue=(id,...msg)=>[id,stepPhrase(...msg)]
const stepDirection=ch=>langBook?({左:'←',右:'→',上:'↑',下:'↓'})[ch]:ch
const pipeDirections=['↑→','→↓','↓←','←↑']
const flipControl=j=>(j<3?'横':'竖')+(j%3+1)
function nextMove(v,q,c){
 const [kind,a,b]=q,tool=benches[kind]
 if(tool.ok(v,q,c))return partCue('go','ok','核实')
 const idx=(row,goal)=>row.findIndex((z,j)=>z!==goal[j])
 switch(kind){
  case 'teeth':{
   let n=v.holes.find(i=>!a.includes(String(i)))
   if(n!=null)return partCue('tooth'+n,'removeHole',n)
   n=[...a].find(i=>!v.holes.includes(+i))
   return partCue('tooth'+n,'punch',n)
  }
  case 'order':{
   const n=v.order.findIndex((e,i)=>e!==i)
   if(n!==-1)return partCue('remove'+n,'take',n+1)
   const t=v.order.length
   return partCue('step'+b.indexOf(t),'place',a[t],t+1)
  }
  case 'clock':{
   const goal=clockGoal(q),delta=mod(goal-v.n+720,1440)-720
   if(delta%5)return null
   const hr=abs(delta)>30,dir=delta>0?'+':'-'
   return partCue((hr?'h':'m')+dir,hr?'hour':'minute',hm(goal),dir+(hr?' 时':' 分'))
  }
  case 'radio':{
   const dif=a-v.n,large=abs(dif)>=6,dir=dif<0?'-':'+'
   return partCue((large?'mhz':'tick')+dir,'tune',dialNum(a),dir+(large?' 1':' .1'))
  }
  case 'focus':{
   const j=idx(v.values,q.slice(1))
   return partCue('tankmore'+j,'bath',['显影','停显','定影'][j],q[1+j])
  }
  case 'film':{
   const j=idx(v.steps,[...a].map(Number)),up=mod(+a[j]-v.steps[j],10)<=5
   return partCue((up?'up':'down')+j,'film',j+1,a[j],up?'+':'−')
  }
  case 'pulse':{
   if(!a.startsWith(v.input))return partCue('undo','undo')
   const n=v.input.length,k=a[n]==='.'?0:1
   return partCue('signal'+k,k?'long':'short',n+1)
  }
  case 'loom':{
   const j=loomChanges(v,q)?.[0]
   if(j==null)return null
   return partCue('loom'+j,!q[3]?'pin':!j?'pinR':j===v.row.length-1?'pinL':'pinBoth',j+1)
  }
  case 'weigh':{
   const j=weightChanges(v,q)?.[0]
   if(j==null)return null
   const r=sum(v.chosen.map(n=>b[n]))
   return partCue('mass'+j,v.chosen.includes(j)?'weightOff':'weightOn',a,r,b[j])
  }
  case 'types':{
   const j=idx(v.row,a)
   return partCue('glyph'+j+'-'+b[j].indexOf(a[j]),'type',j+1,langBook?stampWide+a[j]:a[j])
  }
  case 'chime':{
   if(!a.startsWith(v.seq))return partCue('undo','undo')
   const j=v.seq.length,k=a[j]-1
   return partCue('tone'+k,'sound',j+1,b[k],k+1)
  }
  case 'mask':{
   const j=idx(v.seq,b)
   return partCue('mark'+j,b[j]==='1'?'cover':'uncover',a[j])
  }
  case 'map':{
   if(!b.startsWith(v.route))return partCue('undo','undo')
   const n=v.route.length,t=mapPath(a,b)[n+1]
   return partCue('pin'+t,'step',n+1,stepDirection(b[n]),floor(t/5)+1,t%5+1)
  }
  case 'roster':{
   const j=idx(v.rows,b)
   return partCue('assign'+b[j]+'-'+j,'roster',a[b[j]],q[3][j])
  }
  case 'pipes':{
   const goal=pipeGoal(q),j=idx(v.row,goal)
   return partCue('elbow'+j,'bend',(langBook?['↖','↗','↙','↘']:['左上','右上','左下','右下'])[j],mod(goal[j]-v.row[j],4),
    (langBook?pipeDirections:['上和右','右和下','下和左','左和上'])[goal[j]])
  }
  case 'jugs':{
   const next=waterRoute(q,v.p)?.[0]
   if(!next)return null
   const j=next[0]-1,k=next[2]-1
   if(v.from!==-1&&v.from!==j)return partCue('pot'+v.from,'release',v.from+1)
   if(v.from===-1)return partCue('pot'+j,'pick',j+1,k+1)
   return partCue('pot'+k,q[4]==='rice'?'rice':'pour',k+1,min(v.p[j],a[k]-v.p[k]))
  }
  case 'shadow':{
   if(v.turn!==q[3])return partCue('spin','turn',mod(q[3]-v.turn,4))
   return partCue('flip','mirror')
  }
  case 'flip9':{
   const j=flipSolution(v.tiles,b)?.[0]
   if(j==null)return null
   return partCue(j<3?'row'+j:'col'+(j-3),j<3?'row':'col',flipControl(j))
  }
  case 'crane':{
   const n=a*b/q[3]
   return partCue('load'+n,'crane',a,b,n)
  }
  case 'postmark':{
   const j=idx(v.stamps,[...a].map(Number))
   return partCue('pmark'+j+a[j],'post',b[j],a[j])
  }
  case 'ribbon':{
   const j=idx(v.pos,q.slice(3)),n=q[1+j].length,left=mod(q[3+j]-v.pos[j],n)<=n/2
   return partCue((left?'left':'right')+j,j?'lower':'upper',stepDirection(left?'左':'右'))
  }
  case 'phase':{
   if(v.x===a)return partCue('polarity','invert',v.flip?'已反相':'反相')
   const right=mod(a-v.x,12)<=6
   return partCue(right?'later':'earlier','shift',stepDirection(right?'右':'左'))
  }
  case 'beacon':return partCue('loc'+a,'beacon',floor(a/6)+1,a%6+1)
  case 'picross':{
   const j=v.board.findIndex((b,i)=>(b==='1')!==(a[floor(i/5)][i%5]==='1'))
   return partCue('cell'+j,v.board[j]==='2'?'cross':v.board[j]==='1'?'clear':'light',floor(j/5)+1,j%5+1)
  }
  case 'counter':return v.quote===b?partCue('arg'+q[3],'arg',F(c.ids[q[3]]).name):partCue('quote'+b,'quote',a[b])
  case 'tally':{
   const digits=auditTotal(v.rows),j=idx(v.n,[...digits].map(Number)),add=mod(+digits[j]-v.n[j],10)<=5
   return partCue((add?'sum':'sub')+j,j===3?'address':'pay',j===3?digits[3]:Number(digits.slice(0,3)),j+1,add?'+':'−')
  }
  case 'parallel':return cableTip(v,q)
 }
}
function nextTool(v,q,c){
 const t=nextMove(v,q,c)
 return t&&zones.some(z=>z.id===t[0])?t:partCue('reset','reset','复位')
}
// 解法页按机关给出的顺序重排。列表是实物上的孔、音、方向或当前局面，从未写入玩家进度。
function solutionNote(v,q,c,original){
 if(!langBook)return original
 const [kind,a,b]=q,raw=s=>stampWide+s
 const terms=arr=>raw(arr.map(s=>lineString(s).trim()).join(' · '))
 const arrows=path=>raw(path.slice(1).map((n,i)=>({1:'→','-1':'←',5:'↓','-5':'↑'})[n-path[i]]).join(''))
 switch(kind){
  case 'teeth':return stepPhrase('holes',terms([...a]))
  case 'order':return raw(a.map(x=>gameText(x).trim()).join(' → '))
  case 'clock':return stepPhrase('time',hm(clockGoal(q)))
  case 'radio':return stepPhrase('frequency',dialNum(a))
  case 'focus':return stepPhrase('baths',terms(q.slice(1)))
  case 'film':return stepPhrase('order',terms([...a]))
  case 'pulse':return stepPhrase('order',terms([...signalWords(a)]))
  case 'loom':return stepPhrase('needles',terms([...a].map(n=>n==='1'?'挑':'压')))
  case 'weigh':return stepPhrase('weights',terms(original.match(/\d+/g)))
  case 'types':return original
  case 'chime':return stepPhrase('chimes',terms([...a]))
  case 'mask':return stepPhrase('mask',terms(a.filter((z,i)=>b[i]==='0')))
  case 'map':return stepPhrase('route',raw([...b].map(stepDirection).join('')))
  case 'roster':return raw(q[3].map((n,i)=>gameText(n)+' → '+gameText(a[b[i]])).join('\n'))
  case 'pipes':return stepPhrase('pipes',terms(pipeGoal(q).map(i=>pipeDirections[i])))
  case 'jugs':{
   const path=waterRoute(q,v.p)
   if(!path)return stepPhrase('reset','复位')
   if(!path.length)return stepPhrase('ok','核实')
   const moves=path.slice(0,6).map(s=>s.replace('至','→'))
   const groups=[moves.slice(0,3),moves.slice(3)].filter(a=>a.length).map(a=>a.join('  '))
   return stepPhrase(path.length>6?'waterMore':'water',raw((moves.length>2?'\n':'')+groups.join('\n')))
  }
  case 'shadow':return q[4]?stepPhrase('shadow',q[3]):original
  case 'flip9':{
   const todo=flipSolution(v.tiles,b)
   return todo?.length?stepPhrase('flips',terms(todo.map(flipControl))):stepPhrase('ok','核实')
  }
  case 'crane':return stepPhrase('hook',a*b/q[3])
  case 'postmark':return stepPhrase('columns',terms([...a]))
  case 'ribbon':{
   const [upper,lower]=originalMarks(q).split(' / ')
   return stepPhrase('strips',upper,lower)
  }
  case 'phase':return b?stepPhrase('phase',a):original
  case 'beacon':return stepPhrase('location',floor(a/6)+1,a%6+1)
  case 'picross':{
   const j=v.board.findIndex((n,i)=>(n==='1')!==(a[floor(i/5)][i%5]==='1'))
   if(j<0)return stepPhrase('ok','核实')
   const row=floor(j/5)
   return stepPhrase('picture',row+1,terms([...a[row]].map(n=>n==='1'?'亮':'空')))
  }
  case 'counter':return stepPhrase('against',b+1,F(c.ids[q[3]]).name)
  case 'tally':{
   const total=auditTotal(v.rows)
   return stepPhrase('ledger',total.slice(0,3),total[3])
  }
  case 'parallel':return stepPhrase('cables',arrows(b[0]),arrows(b[1]))
  default:return original
 }
}
function lampCorners(id){
 const area=zones.find(z=>z.id===id)
 if(!area)return
 const [x,y,w,h]=area.r
 corners(x,y,w,h,0x251524,8);corners(x+1,y+1,w-2,h-2,0xffe5a1,7)
 corners(x+2,y+2,w-4,h-4,0xe34223,6)
 const k=x+w-5
 box(k-4,y+1,8,8,0x311c27)
 box(k-3,y+2,6,6,0xe04d25)
 box(k-2,y+3,4,4,0xffec89)
}

