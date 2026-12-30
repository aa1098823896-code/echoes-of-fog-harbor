// 查号有两条路。一张不会转让的原件，加上另一处登记，或一位愿意开口的旧人。
const indexPair=d=>[needed(d),caseOf(d).ids[registerCues[d].other]]
const missingIndex=(d,a)=>indexPair(d).findIndex(k=>!a.includes(k))
const guidedBy=d=>g.folders[d]?.by||0
const knownGuide=d=>d>1&&!!(g.decisions[registerCues[d].by]||pickedScene(registerCues[d].by-1))
const mayIntroduce=d=>knownGuide(d)&&!!g.seen[needed(d)]&&!g.folders[d]
const reachableFriend=d=>d>1&&!g.folders[d]&&!!g.seen[needed(d)]&&(knownGuide(d)||!!dailyBar(registerCues[d].by-1))
const readyIndex=d=>found(d).length>=2||reachableFriend(d)
const linkCount=(pick=null)=>Object.values(g.folders).filter(x=>x.by&&(pick===null||x.kind===pick)).length
const guidedMode=(d)=>g.decisions[registerCues[d].by]?.pick
function guideCost(p){
 if(p===3)return '凭一段日常　不记账'
 if(p===0)return '私下引见　人情 +1'
 if(p===1)return casual()?'登报辗转　不收钱':g.gear.screen?'登报辗转　暴露约 +3':'登报辗转　暴露 +4'
 return '凭旧单调档　付 4 元'
}
function fileIndex(d,a,by=0,fromFilm=false){
 const c=caseOf(d),z=registerCues[d]
 if(!normal()||g.folders[d]||!c||d>g.day||g.end||g.report||g.final||!a.every(n=>c.ids.includes(n)&&g.seen[n]))return false
 if(!by){
  if(a.length!==2||a[0]===a[1]||missingIndex(d,a)!==-1&&!casual())return false
  g.folders[d]={a:[...a],at:now(),edition:1}
 }else{
  if(z.by!==by||!mayIntroduce(d)||a.length!==1||a[0]!==needed(d))return false
  const kind=fromFilm?3:guidedMode(d),cost=kind===2?4:0
  if(kind===undefined||kind===3&&!pickedScene(by-1))return false
  if(cost&&!canSpend(0,cost))return false
  save('decision')
  const who=RNAME(by-1)
  if(kind===2)balance(-4,'调档　'+who)
  if(kind===1)addHeat(.4,'向报社查证')
  if(kind===0)g.trust++
  g.folders[d]={a:[...a],at:now(),edition:1,by,kind,cost}
  log(who+'替你找到'+RNAME(c.lead),3)
 }
 remember(c.lead)
 log('查到旧闻《'+c.title+'》')
 fx('key');fx('mail',.1);g.job=d
 return true
}
function whyNot(s,d,miss){
 s.error=miss
 fx('fail')
}
function meetGuide(s,via,fromFilm=false){
 const d=s.d,z=registerCues[d]
 if(s.read||g.folders[d]||via!==z.by||!mayIntroduce(d))return
 const name=RNAME(via-1),p=fromFilm?3:guidedMode(d),cost=guideCost(p)
 if(p===undefined||p===3&&!pickedScene(via-1))return
 const intro=p===3?'提起「'+heldMoments[via-1][0]+'」。只说记得的事，不把旧带给别人看。':''
 if(p===2&&!canSpend(0,4))return
 ask('请'+name+'引路？',intro+cost+'。留下「'+F(needed(d)).name+'」和这份口信就能查到号码。也可以回去找第二件证物。',()=>{
  if(!fileIndex(d,[needed(d)],via,fromFilm))return
  if(ui.history.at(-1)?.[0]==='directory')back()
  else go('directory',{d},true)
  ui.s.chosen=[needed(d)];ui.s.error=null;ui.s.read=true
  tell('查到了。'+name+'的话夹在剪报里。')
 },p===3?'提起往事':p===2?'付费调档':p===1?'请报社转':'请引见','先不查')
}
function validIndex(a){
 return numbered(a.folders,1,a.day,(x,d)=>{
  if(!isObj(x)||!nums(x.a,null,0,191)||!distinct(x.a)||!x.a.every(i=>a.seen[i]&&caseOf(d).ids.includes(i)))return false
  if(x.edition===undefined)return x.a.length===2&&x.by===undefined&&x.kind===undefined&&x.cost===undefined
  if(x.edition!==1||!fitNum(x.at,timeVal(d,startAt(d)),timeVal(a.day,a.m)))return false
  if(x.by===undefined)return x.a.length===2&&x.kind===undefined&&x.cost===undefined&&(a.mode==='calm'||missingIndex(d,x.a)===-1)
  if(!intFit(1,x.by,d-1)||x.by!==registerCues[d].by||x.a.length!==1||x.a[0]!==needed(d))return false
  if(x.kind===3){const h=a.network?.stills?.[x.by-1];return h&&h.at<=x.at&&x.cost===0}
  const p=a.decisions[x.by]
  return p&&p.at<=x.at&&p.pick===x.kind&&x.cost===(x.kind===2?4:0)
 })
}
