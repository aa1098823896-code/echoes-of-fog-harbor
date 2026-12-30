// 交完第二班，有人才发现镜头。按约停录的那一段不能靠回放、四窗、细看或快进偷看。
const agreement=i=>g.network.shade?.[i]
const turnBack=d=>{
 let i=district(d)
 return normal()&&homeDay(d)===2&&!agreement(i)&&[d-1,d].some(n=>g.decisions[n]||g.listened[n]||g.errands[n-1]?.good)
}
const trusted=i=>{const v=agreement(i);return !!(v&&v.pick!==2&&v.broke===null)}
const keptCount=()=>returnsOfLight.filter(z=>trusted(z.i)&&now()>=timeVal(z.day,z.end)).length
const agreedFocus=()=>returnsOfLight.filter(z=>trusted(z.i)&&agreement(z.i).pick===1&&now()>=timeVal(z.day,z.end)).length
const recorded=p=>p.pick===2||p.broke!==null
const shutterAt=(c,d,m)=>{
 if(!normal()||homeDay(d)!==3)return null
 const z=returnsOfLight[district(d)]
 if(z.c!==c||m<z.start||m>=z.end)return null
 let p=agreement(z.i)
 if(!p)return null
 return {z,p,pass:p.pick===2||p.broke!==null&&m>=p.broke,window:p.pick===1}
}
const standing=c=>clamp(-8,g.favor[c]||0,24)
function seekEyes(i){
 const z=returnsOfLight[i],q=g.decisions[z.c+1],x=standing(z.c),local=inspectedAt(z.c,z.k)
 const contact=knowHome(z.c)||sharing(z.c)||q?.pick===0||x>=3
 const known=q?.pick===2&&!contact
 const greeting=gateGreetings[i]
 return {contact,known,local,tip:contact||local,owner:z.c,
  call:greeting[known?2:contact?1:q?.pick===1?3:0],cue:greeting[4]}
}
function beginEyes(){
 const i=district(g.day),z=returnsOfLight[i]
 if(!g.report||!turnBack(g.day))return
 ui.playing=false;ui.review=ui.side=null;ui.quad=false;ui.intro=null;ui.on=true;ui.history=[]
 go('reverse',{i,stage:0},true);fx('ring');fx('press',.41)
}
function turnScene(s,n){
 s.stage=n;ui.turn=ui.t;ui.focus='';s.hover=null;fx('press')
}
function proposeShade(s,pick){
 const z=returnsOfLight[s.i]
 if(!g.report||!turnBack(g.day)||g.day!==z.night)return
 const state=seekEyes(z.i),cost=state.contact?10:6
 const perk=casual()?'对方愿意替你作证。':'从明天的房租里替你付 '+cost+' 元。'
 const body=pick===0?'明早七点到七点二十四分，这个镜头没有画面。守约能增加一份信任。':pick===1?'只录「'+z.closeup+'」，人留在画面外。'+perk:'让电话局照常收下整段，拿十四元。对方失去一份信任。'
 ask(['把帘子放下来？','留一个小孔？','把镜头交给局里？'][pick],body,()=>{
  save('decision')
  const shade=g.network.shade??={}
  shade[z.i]={at:now(),pick,broke:null,close:state.contact,fee:pick===1&&!casual()?cost:0,miss:!!s.wrong}
  log('回望　'+RNAME(z.c)+'　'+['拉帘','只留一角','照常录'][pick],3)
  if(pick===2){g.trust--;g.favor[z.c]=standing(z.c)-1;balance(14,'转交清晨录像')}
  turnScene(s,3);fx('power');save()
 },pick===0?'放下':pick===1?'只看这一处':'照常录')
}
function findAperture(s,k){
 const z=returnsOfLight[s.i]
 if(!g.report||!turnBack(g.day)||k<0||k>2||s.wrong)return
 if(k===z.k)return proposeShade(s,1)
 s.wrong=true;turnScene(s,1);fx('fail')
}
function firstLight(){
 if(!normal()||homeDay(g.day)!==3)return
 const i=district(g.day),z=returnsOfLight[i],p=agreement(i)
 if(!p)return
 g.cam=z.c
 const body=['你答应过，七点到七点二十四，帘子是合上的。','按说好的，只留一道小窗。七点二十四再掀开。','柜台收走了带子。七点到七点二十四分，可以调录像。'][p.pick]
 letter(RNAME(z.c),'回望　'+z.title,body+'那段时间没有案子需要拍。','pledges',i)
}
function fulfill(z){
 let p=agreement(z.i)
 if(!p||p.settled||g.day!==z.day||g.m<z.end)return
 p.settled=true
 let open=recorded(p),text=open?z.open:p.pick===1?z.focus:z.blind
 if(!open){
  g.trust++;g.favor[z.c]=standing(z.c)+1
  if(p.pick===0)addHeat(-.6,'守约')
  if(keptCount()===6)letter('街坊轮值簿','我们也想试一回','六扇窗户愿意听你说话了。最后一通，拔线前请留意另一种选择。','pledges',z.i)
 }
 letter(open?'局内通报':RNAME(z.c),'七点二十四分　'+z.title,text,'pledges',z.i)
 log('回望　'+(open?'整段送局':p.pick===1?'只留一角':'空了一段'),2)
}
function breakShade(z){
 let p=agreement(z.i)
 if(!trusted(z.i)||g.day!==z.day||g.m>=z.end||ui.review)return tell('录像不能改动')
 let body='拆封后，电话局能看到从现在起的画面。之前的空白仍是空白。你收到十四元，失去两份信任。'+(p.fee?'约好的房租补助也会取消。':'')
 ask('现在揭开？',body,()=>{
  save('decision')
  p.broke=g.m;p.fee=0;g.trust-=2;g.favor[z.c]=standing(z.c)-2
  balance(14,'撕下封条');addHeat(.65,'毁约');log(RNAME(z.c)+'　你撕下了封条',3);fx('press')
  ui.playing=false;fx('ring',.18);save()
 },'揭开封条','照旧')
}
const shadeCredit=d=>homeDay(d)===3&&trusted(district(d))?agreement(district(d)).fee:0
function reopenPact(i){
 if(!normal()||!agreement(i))return tell('还没有和这户谈过')
 go('pledges',{i})
}
function followLight(z){
 if(g.end||g.final||g.report)return tell('这段回放只能在当班时看')
 const m=agreement(z.i)?.broke??z.start
 moment(z.day,m,z.c)
}

