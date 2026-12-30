const stock=[
 ['oats','压缩饼干',4,'一次买两包。不用耗时，可在晚饭时立即吃。'],
 ['bike','折叠车',35,'替街坊跑腿只用原来六成时间。'],
 ['tape','空白带',18,'把录像标记从二十四段扩到八十段。'],
 ['screen','屏蔽网',64,'以后公开消息时少增加三成暴露。'],
 ['pass','电车月票',24,'往后电车绕路免票，交到拆线那天都算。'],
 ['pillow','荞麦枕',29,'交班多恢复十八点精力。'],
 ['receipt','复写纸',41,'每次接通多得三元誊写费。'],
 ['headset','单边耳机',55,'插好蓝线，按「听耳语」听街坊的小声话。'],
 ['guide','时刻卡',26,'把今天的动静写进回放。独立调查时也能看。'],
 ['meter','补光镜',19,'观察时自动标出新出现的证物。可在设置中关闭。']
]
const partJobs=[
 ['分拣夜邮',75,8,'按邮戳把信投入正确的邮袋，每封投对奖两元。'],
 ['灯泡试线',98,11,'按标签还原三个灯泡的顺序，成功多得九元。'],
 ['夜校誊抄',108,12,'对照原件找错字。每行找对奖三元。'],
 ['挑箱上船',152,24,'一口气搬完一船货，不用答题。额外消耗十四点精力。']
]
const postTerms=['南街','天桥','旧市','江湾','北坡','渔港','小巷','老城']
function jobsOffer(idx,rush=false){
 rush=idx!==3&&rush
 const a=partJobs[idx]
 const n=g.today.work
 if(!normal())return tell('自由观察不用付房租。')
 if(g.work)return go('work')
 if(n>=2)return tell('劳务所每人每班最多领两次。')
 if(!canSpend(a[1]))return
 if(idx===3&&g.sleep<24)return tell('精力不足，先打个盹。')
 ask((rush?'加急 · ':'')+a[0]+'　'+a[1]+' 分钟',(rush?rushSheets[idx]+'全对另奖六元。':a[3])+'开工便会扣掉时间，现场能回放。',()=>{
  if(!spend(a[1],0,''))return
  g.today.work++;seed=145*g.day+idx*647+n*4502
  let m=ri(0,7),a1=postTerms.map((_,j)=>wrap(postTerms,m+j)).slice(0,3)
  let pieces=[0,1,2,ri(0,2),ri(0,2),ri(0,2)]
  for(let j=5;j>0;j--){let k=ri(0,j);[pieces[j],pieces[k]]=[pieces[k],pieces[j]]}
  let start=ri(0,2),end=mod(start+ri(1,2),3)
  let order=[start,3-start-end,end]
  const types=wireJob(g.day,n),rows=types.map(x=>x.slice(0,2))
  g.work={idx,step:0,pieces,a1,order,rows,seq:[],mistakes:0,bonus:0,shift:g.day,rush,letters:types.map(x=>x[2]),redo:false,hits:[]}
  if(idx===3){g.sleep=max(0,g.sleep-14);finishPart()}
  else go('work')
 },'开工')
}
function finishPart(skip=false){
 const w=g.work
 if(!w)return
 const perfect=!skip&&w.mistakes===0&&w.idx<3
 const a=partJobs[w.idx],pay=a[2]+w.bonus+(w.rush&&perfect?6:0)
 balance(pay,a[0]);g.work=null
 g.acts.push({day:g.day,kind:w.idx,pay,skip,rush:!!w.rush,perfect})
 if(!skip)g.counts.works=(g.counts.works||0)+1
 if(w.idx===3)g.hunger=max(0,g.hunger-6)
 ui.playing=false;ui.review=null;ui.side=null
 go('watch');fx('mail')
 const result=skip?'提前收工':perfect?(w.rush?'加急全对':'全部正确'):w.idx===3?'货已装船':'错了 '+w.mistakes+' 处'
 tell(result+'　底薪 '+a[2]+' ＋ 奖金 '+(pay-a[2])+'　领到 '+pay+' 元',4)
}
function payPiece(w,x,ok,bonus){
 if(ok){w.bonus+=bonus;fx(w.idx===2?'snap':'mail')}else{w.mistakes++;fx('fail')}
 if(w.hits)w.hits.push(w.idx===2&&!ok&&x===correctSlot(w)?mod(x+1,w.rows[w.step][0].length):x)
 ui.s.stamped={t:ui.t,id:x,ok,step:w.step}
 speak((ok?'正确，奖金加 '+bonus+' 元。':'错了。')+'下一件')
 w.step++;w.redo=false
 if(w.step===(w.idx===0?6:3))finishPart()
}
function fitSlug(x){
 const w=g.work
 if(!w?.rush||w.idx!==2||!w.redo||x<0||x>=3)return
 let k=correctSlot(w)
 payPiece(w,k,slugKeys(w)[x]===w.rows[w.step][0][k],3)
}
function workStep(x){
 const w=g.work
 if(!w||!Number.isInteger(x)||x<0)return
 let i=w.step
 if(w.idx===0){
  if(x>2)return
  payPiece(w,x,w.pieces[i]===x,2)
 }else if(w.idx===1){
  if(x>2)return
  if(w.seq.includes(x)){w.seq.splice(w.seq.indexOf(x));fx('tick');return}
  w.seq.push(x);fx('press');fx('tick',.07)
  if(w.seq.length===3){
   let wrong=w.seq.filter((v,i)=>v!==w.order[i]).length
   if(!wrong)w.bonus=9;else{w.mistakes=wrong;fx('fail')}
   finishPart()
  }
 }else{
  if(w.redo||x>=w.rows[i][0].length)return
  const match=correctSlot(w)===x
  if(w.rush&&match){w.redo=true;ui.focus='';fx('press');return}
  payPiece(w,x,match,3)
 }
}
function buy(item){
 const [id,label,cost,msg]=stock[item]
 const once=id!=='oats'
 if(once&&g.gear[id])return tell('已经摆在屋里了。')
 if(!normal())return tell('自由观察不用购买。')
 if(!canSpend(0,cost))return
 ask('买'+label+'？',msg+'\n花 '+cost+' 元，还剩 '+(g.purse-cost)+' 元。',()=>{
  if(!spend(0,cost,'五金行　'+label))return
  if(once)g.gear[id]=true
  else g.inventory.oats=(g.inventory.oats||0)+2
  if(id==='meter')ui.showNew=true
  fx('mail');tell(label+' 已收好')
 },'付款')
}

