// 进度要能在没有任何页面缓存的情况下还原。验带只查看候选副本，不能调用读取全局 g 的题目初始化器。
const nums=(v,len,from,to)=>Array.isArray(v)&&(len==null||v.length===len)&&v.every(x=>intFit(from,x,to))
const distinct=v=>new Set(v).size===v.length
const numbered=(v,lo,hi,check)=>isObj(v)&&Object.entries(v).every(([key,item])=>String(+key)===key&&intFit(lo,+key,hi)&&check(item,+key))
const fitNum=(v,low=0,high=1e9)=>Number.isFinite(v)&&v>=low&&v<=high
const strFit=(v,n)=>typeof v==='string'&&v.length<=n
const onClock=(d,m)=>inDay(d)&&fitNum(m,startAt(d),endAt(d))
const inScene=(d,m,c)=>onClock(d,m)&&inFlat(c)&&areaBase(d)===areaBase(c+1)
function checkKit(v,d){
 if(!isObj(v)||!intFit(0,v.miss,1e6)||!intFit(0,v.hint,3)||typeof v.solved!=='boolean')return false
 const c=caseOf(d),q=c.puzzle
 if(v.solved&&!fitNum(v.at))return false
 const valid=()=>{
  switch(q[0]){
   case 'teeth':return nums(v.holes,null,1,7)&&distinct(v.holes)
   case 'order':return nums(v.order,null,0,2)&&distinct(v.order)
   case 'clock':return intFit(0,v.n,1439)
   case 'radio':return intFit(880,v.n,1080)
   case 'focus':return nums(v.values,3,0,6)
   case 'film':return nums(v.steps,3,0,9)
   case 'pulse':return strFit(v.input,q[1].length)&&/^[.-]*$/.test(v.input)
   case 'loom':return typeof v.row==='string'&&v.row.length===q[1].length&&/^[01]+$/.test(v.row)
   case 'weigh':return nums(v.chosen,null,0,q[2].length-1)&&distinct(v.chosen)
   case 'types':return Array.isArray(v.row)&&v.row.length===q[1].length&&v.row.every((s,i)=>s===null||strFit(s,1)&&q[2][i].includes(s))
   case 'chime':return strFit(v.seq,q[1].length)&&[...v.seq].every(n=>intFit(1,+n,q[2].length))
   case 'mask':return Array.isArray(v.seq)&&v.seq.length===q[1].length&&v.seq.every(x=>x==='0'||x==='1')
   case 'map':return strFit(v.route,q[2].length)&&mapPath(q[1],v.route).every(i=>intFit(0,i,24)&&!q[3].includes(i))
   case 'roster':return nums(v.rows,3,-1,2)&&distinct(v.rows.filter(n=>n>=0))
   case 'pipes':return nums(v.row,4,0,3)
   case 'jugs':{
    const full=p=>nums(p,3,0,100)&&p.every((n,i)=>n<=q[1][i])&&sum(p)===sum(q[2])
    return full(v.p)&&intFit(-1,v.from,2)&&Array.isArray(v.trail)&&v.trail.every(full)
   }
   case 'shadow':return intFit(0,v.turn,3)&&typeof v.h==='boolean'
   case 'flip9':return typeof v.tiles==='string'&&/^[01]{9}$/.test(v.tiles)
   case 'crane':return intFit(1,v.pos,4)
   case 'postmark':return nums(v.stamps,4,0,4)
   case 'ribbon':return nums(v.pos,2,0,80)&&v.pos.every((k,i)=>k<q[1+i].length)
   case 'phase':return intFit(0,v.x,11)&&intFit(0,v.flip,1)
   case 'beacon':return intFit(-1,v.p,35)
   case 'picross':return Array.isArray(v.board)&&v.board.length===25&&v.board.every(n=>['0','1','2'].includes(n))
   case 'counter':return intFit(-1,v.quote,2)&&intFit(-1,v.item,2)
   case 'tally':return nums(v.n,4,0,9)&&Array.isArray(v.rows)&&v.rows.length===3&&v.rows.every(r=>Array.isArray(r)&&strFit(r[0],10)&&intFit(0,r[1],100)&&intFit(1,r[2],2))
   case 'parallel':return intFit(0,v.pick,1)&&Array.isArray(v.lines)&&v.lines.length===2&&v.lines.every((r,i)=>nums(r,null,0,24)&&r[0]===q[2][i][0]&&r.every((k,j)=>!q[1].includes(k)&&(!j||jackStep(k,r[j-1]))))&&distinct(v.lines.flat())
  }
 }
 return !!valid()&&(!v.solved||!!benches[q[0]].ok(v,q,c))
}
function checkRoad(q,i){
 if(!isObj(q)||q.time!==streetAt(i)||typeof q.heard!=='boolean'||!intFit(0,q.moves,1e8)||!isObj(q.action))return false
 if(q.walked!==false&&!fitNum(q.walked,q.time)||q.fix!==false&&(!q.walked||!fitNum(q.fix,q.walked)))return false
 if(q.pick!==null&&(!intFit(0,q.pick,3)||!fitNum(q.at,q.time)||q.pick<2&&!q.fix))return false
 const a=q.action,n=(k,lo,hi)=>a[k]==null||intFit(lo,a[k],hi),vec=(k,l,hi=1)=>a[k]==null||nums(a[k],l,0,hi)
 switch(i){
  case 0:return n('cat',1,1)&&n('coin',1,2)&&vec('light',null,2)&&(!a.light||a.light.every((k,j)=>k===[1,2,0][j]))
  case 1:return vec('seq',3,2)&&(!a.seq||distinct(a.seq))&&n('sel',0,2)&&(a.film==null||a.film===true)
  case 2:return vec('bins',8,2)&&n('delta',-1,1)&&(a.done==null||Array.isArray(a.done)&&a.done.length<=2&&a.done.every(s=>strFit(s,64)))
  case 3:return vec('switches',3)
  case 4:return n('step',0,3)
  case 5:return vec('lit',5)
  case 6:return n('last',0,2)&&n('hook',0,2)&&(a.list==null||Array.isArray(a.list)&&a.list.length===3&&a.list.every(row=>nums(row,null,1,3))&&a.list.flat().sort().join('')==='123'&&(a.hook==null||a.list[a.hook].length>0))
  case 7:return vec('bank',3)&&n('boat',0,1)&&n('on',0,2)
  case 8:return vec('dir',3)
  case 9:return vec('pots',3,8)&&(!a.pots||sum(a.pots)===8&&a.pots[1]<=5&&a.pots[2]<=3)&&n('pick',0,2)
  case 10:return vec('mask',8)
  case 11:return vec('walk',null,11)&&(a.walk==null||a.walk[0]===8&&distinct(a.walk))
 }
}
function checkWork(w,d){
 return !w||isObj(w)&&w.shift===d&&intFit(0,w.idx,2)&&intFit(0,w.step,w.idx===0?5:2)&&
 nums(w.pieces,6,0,2)&&nums(w.order,3,0,2)&&distinct(w.order)&&nums(w.seq,null,0,2)&&w.seq.length<3&&distinct(w.seq)&&
 Array.isArray(w.a1)&&w.a1.length===3&&w.a1.every(x=>postTerms.includes(x))&&
 Array.isArray(w.rows)&&w.rows.length===3&&w.rows.every(r=>Array.isArray(r)&&r.length===2&&r.every(s=>strFit(s,12)&&s.length>0))&&
 w.rows.every(([a,b])=>a.length===b.length&&Array.from(a).filter((s,i)=>s!==b[i]).length===1)&&
 (w.rush===undefined||typeof w.rush==='boolean')&&(!w.redo||w.rush===true&&w.idx===2&&w.redo===true)&&
 (!w.rush||Array.isArray(w.letters)&&w.letters.length===3&&w.letters.every(k=>typeof k==='string'&&k.length===1))&&
 (!w.hits||nums(w.hits,w.step,0,w.idx===0?2:11))&&
 intFit(0,w.mistakes,6)&&intFit(0,w.bonus,12)
}
function safeLetter(a,later=false){
 if(!a||!strFit(a.title,100)||!strFit(a.body,1600)||!strFit(a.from,65))return false
 if(later?!intFit(1,a.day,49):!onClock(a.d,a.t))return false
 let r=a.route,k=a.ref
 if(!r)return true
 if(['journal','directory','replay','consequence'].includes(r))return inDay(k)
 if(['pledges','chase','kiosk','district','relay','relief','tram'].includes(r))return intFit(0,k,11)
 if(r==='census')return intFit(0,k,16)
 if(r==='errand')return inFlat(k)
 return strFit(r,24)
}
function checkProfile(a){
 const story=['normal','hard','calm'].includes(a.mode),n=a.network
 if(!inScene(a.day,a.m,a.cam)||a.job>a.day&&story||a.real!=null&&!fitNum(a.real))return false
 if(![a.health,a.sleep,a.hunger].every(x=>fitNum(x,0,100))||!fitNum(a.heat,0,10)||!intFit(0,a.purse,1e8)||!intFit(0,a.arrears,1e5))return false
 if(!Array.isArray(a.today.remind)||!Array.isArray(a.today.warnings)||!intFit(0,a.today.food,1)||!intFit(0,a.today.work,2))return false
 if(a.work&&(!story||!checkWork(a.work,a.day)||a.report||a.end||a.final))return false
 if(a.report&&(!story||a.report.day!==a.day||!onClock(a.day,a.report.at)||a.m!==endAt(a.day)||!strFit(a.report.what,150)||!['','ill','rent','watch'].includes(a.report.critical)))return false
 if(a.final!=null&&(typeof a.final!=='boolean'||a.final&&(!story||a.day!==CASES.length||a.report)))return false
 if(a.end&&(!story||!Object.hasOwn(sunsets,a.end)||a.summary?.id!==a.end||!strFit(a.summary.line,150)||a.report))return false
 if(a.mode==='editor'||a.mode==='extra'){
  if(!checkPlan(a.plan)||a.mode==='extra'&&a.plan.list.length!==4)return false
 }else if(a.plan!==null)return false
 if(!numbered(a.seen,0,FACTS.length-1,(x,i)=>x?.day===F(i).day&&Number.isFinite(x.m)&&anytime(x.m,F(i))&&fitNum(x.at)))return false
 if(!validStills(a)||!validIndex(a)||!validPins(a))return false
 if(!numbered(a.listened,1,a.day,(x,d)=>x?.id===needed(d)&&!!a.seen[x.id]))return false
 if(!numbered(a.puzzles,1,a.day,(x,d)=>!!a.listened[d]&&checkKit(x,d)))return false
 if(!numbered(a.decisions,1,a.day,(x,d)=>intFit(0,x?.pick,2)&&a.puzzles[d]?.solved&&x.to===[...caseOf(d).conn,-2][x.pick]&&onClock(x.d,x.m)&&intFit(0,x.paid,150)&&fitNum(x.at)))return false
 if(!numbered(a.errands,0,47,x=>typeof x?.good==='boolean'&&inDay(x.day)&&fitNum(x.at)))return false
 if(!numbered(a.cross,0,11,x=>typeof x?.good==='boolean'&&intFit(-1,x.to,47)))return false
 if(!validShiftLine(a)||!validLoft(a)||!validCensus(n.census,a))return false
 if(n.mix!=null&&!intFit(880,n.mix,1080)||n.last!=null&&(typeof n.last!=='string'||!/^\d{4}$/.test(n.last)))return false
 if(n.shade!=null&&(!story||!numbered(n.shade,0,district(a.day),(v,i)=>{
  const z=returnsOfLight[i]
  if(!isObj(v)||!intFit(0,v.pick,2)||typeof v.close!=='boolean'||typeof v.miss!=='boolean'||v.miss&&v.pick===1)return false
  if(v.at!==timeVal(z.night,endAt(z.night))||v.at>timeVal(a.day,a.m))return false
  if(v.broke!==null&&(v.pick===2||!fitNum(v.broke,z.start,z.end)||timeVal(z.day,v.broke)>timeVal(a.day,a.m)))return false
  if(v.settled!==undefined&&(v.settled!==true||timeVal(a.day,a.m)<timeVal(z.day,z.end)))return false
  return v.fee===(v.pick===1&&v.broke===null&&a.mode!=='calm'?(v.close?10:6):0)
 })))return false
 if(n.chase!=null&&!numbered(n.chase,0,district(a.day),(f,i)=>{
  const t=timeVal(a.day,a.m)
  if(!isObj(f)||!numbered(f.neg,0,5,(when,k)=>fitNum(when,chaseRolls[i].frames[k].when,t)))return false
  if(!nums(f.pair,null,0,5)||f.pair.length>2||!distinct(f.pair)||!f.pair.every(k=>!!f.neg[k])||!intFit(0,f.misses,1e8))return false
  if(!nums(f.covered,2,0,1)||typeof f.verified!=='boolean'||f.verified&&!pairFits(i,f.pair)||!f.verified&&sum(f.covered))return false
  return f.finish===null||intFit(0,f.finish,1)&&f.verified&&sum(f.covered)===2-2*f.finish&&fitNum(f.at,max(...f.pair.map(k=>f.neg[k])),t)
 }))return false
 if(n.street!=null&&!numbered(n.street,0,11,checkRoad)||n.offshore!=null&&!numbered(n.offshore,0,11,x=>fitNum(x)))return false
 if(!nums(a.books,null,0,11)||!distinct(a.books)||!a.milestones.every(x=>[12,24,36].includes(x.day)&&intFit(0,x.pick,2)))return false
 if(!a.visits.every(x=>inScene(x.d,x.m,x.c)&&intFit(0,x.k,2))||!a.memo.every(x=>inScene(x.d,x.m,x.c)&&strFit(x.say,200)&&strFit(x.key,70)&&(x.id==null||!!F(x.id))))return false
 if(!a.notes.every(x=>strFit(x.s,180)&&onClock(x.d,x.t)&&(x.q==null||!!F(x.q)))||!a.clips.every(x=>inScene(x.day,x.m,x.cam)&&strFit(x.text,220)))return false
 if(!a.letters.every(x=>safeLetter(x))||!a.posts.every(x=>safeLetter(x,true))||!a.events.every(x=>inDay(x.d)&&strFit(x.s,300)))return false
 if(!trueRail(n.trams,a,story)||!checkWires(a)||!checkCarbon(a))return false
 if(!a.acts.every(x=>inDay(x.day)&&intFit(0,x.kind,3)))return false
 return true
}
