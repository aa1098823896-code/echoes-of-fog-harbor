// 本地物音。丢帧、拖带或倍速切换都直接从当前动作接着听，不补播经过的响声。
const foleyPattern=[
 'room','surf','hull','press',   'drip','film','vinyl','sew',
 'ice','simmer','birds','glass', 'tram','clock','roll','track',
 'ward','wash','dove','ward',   'cloth','floor','wood','cloth',
 'flame','torch','gear','simmer','ink','box','sew','tram',
 'vinyl','wind','relay','wind', 'pump','grain','chalk','door',
 'floor','ink','door','relay',   'surf','flame','simmer','relay'
]
const roadBed=['surf','film','glass','track','dove','wood','gear','hull','wind','drip','floor','relay']
const layers={
 room:[.035,.004,.069,.002], surf:[.12,.035,.12,.007], hull:[.11,.017,.24,.003],press:[.067,.013,.23,.003],
 drip:[.065,.001,.13,.004],film:[.084,.012,.245,.006],vinyl:[.032,.019,.083,.011],sew:[.057,.006,.13,.002],
 ice:[.086,.013,.16,.007],simmer:[.1,.034,.14,.017],birds:[.088,.013,.059,.004],glass:[.05,.002,.11,.002],
 tram:[.12,.009,.33,.004],clock:[.03,.002,.08,.001],roll:[.06,.012,.22,.004],track:[.088,.018,.24,.006],
 ward:[.022,.002,.12,.003],wash:[.123,.03,.24,.003],dove:[.08,.015,.136,.002],cloth:[.019,.002,.072,.002],
 floor:[.054,.006,.128,.003],wood:[.04,.005,.112,.003],flame:[.117,.019,.22,.011],torch:[.09,.024,.205,.015],
 gear:[.099,.011,.268,.008],ink:[.026,.004,.09,.003],box:[.046,.008,.16,.004],wind:[.173,.016,.035,.005],
 relay:[.053,.008,.139,.002],pump:[.097,.013,.38,.004],grain:[.087,.018,.098,.004],chalk:[.051,.007,.1,.002],
 door:[.051,.006,.15,.004],static:[.071,.022,.17,.008]
}
let spatialGroup=null,airLast=null,bedNoise=null,bedNext=0,heardEvent=null
// 物体撞击由衰减振动和一段高频摩擦声叠合。每次偏移少许以避免机械重复。
function soundBit(kind,hz,tail,vol,seconds,pan=0,delay=0,control=false,shape=.007){
 if(!ac||!ui.audio||document.hidden||!bedNoise||!(control?ui.foley:ui.volume))return
 const output=control?fxBus:spatialGroup
 if(!output)return
 let a=ac.currentTime+delay,b=a+seconds,h=ac.createGain(),r=ac.createStereoPanner(),src
 let startPan=clamp(-.86,pan,.86)
 r.pan.value=startPan
 if(kind==='tone'){
  src=ac.createOscillator();src.type='sine'
  src.frequency.setValueAtTime(hz,a)
  src.frequency.exponentialRampToValueAtTime(max(20,tail),b)
  src.connect(h)
 }else{
  let cutoff=ac.createBiquadFilter()
  src=ac.createBufferSource();src.buffer=bedNoise;src.loop=true
  cutoff.type=kind;cutoff.frequency.value=hz;cutoff.Q.value=tail
  src.connect(cutoff);cutoff.connect(h)
 }
 h.gain.setValueAtTime(.00001,a);h.gain.linearRampToValueAtTime(vol,a+min(shape,seconds*.4));h.gain.exponentialRampToValueAtTime(.00001,b)
 h.connect(r);r.connect(output)
 if(kind==='tone')src.start(a);else src.start(a,Math.random()*2)
 src.stop(b+.01)
}
function foley(k,pan=0,delay=0,ctrl=false,strength=1){
 if(!ac||!ui.audio||document.hidden)return
 const q=.92+.16*Math.random()
 const grain=(h,v,s,d=0,width=1,att=.009)=>soundBit('bandpass',h*q,width,strength*v,s,pan,d+delay,ctrl,att)
 const hit=(h,to,v,s,d=0)=>soundBit('tone',h*q,to*q,strength*v,s,pan,d+delay,ctrl)
 const clang=(f,m=1)=>{hit(f,f*.996,.016*m,.34);hit(f*2.24,f*2.2,.009*m,.19);grain(f*1.73,.082*m,.074)}
 switch(k){
  case 'step':grain(411,.18,.18);hit(139,64,.037,.14);grain(2284,.038,.125,.024);break
  case 'stamp':grain(785,.21,.14);hit(266,101,.049,.145);grain(912,.07,.064,.117);break
  case 'cloth':grain(671,.129,.41,0,.59,.083);grain(1678,.036,.2,.15);break
  case 'glass':clang(1529);hit(574,570,.014,.21,.02);break
  case 'doves':grain(1051,.077,.18,0,.8,.036);grain(1428,.099,.22,.09);grain(775,.124,.24,.24);break
  case 'bird':hit(2432,3553,.007,.15);hit(3442,2631,.004,.19,.099);break
  case 'gull':hit(1210,880,.008,.51);grain(1390,.034,.49,.05,7);break
  case 'bell':clang(1704,1.18);hit(2481,2481,.009,.68);hit(912,912,.011,.65);break
  case 'coin':clang(2673,.9);grain(1664,.14,.088,.049);hit(1466,1411,.018,.18,.067);grain(950,.097,.075,.17);break
  case 'rain':grain(3350,.048,.096);hit(768,1005,.01,.061);break
  case 'bubbles':hit(231,353,.021,.09);hit(400,532,.012,.09,.09);grain(880,.057,.25);break
  case 'wave':grain(734,.12,1.8,0,.7,.25);grain(972,.076,2,.35,.8,.22);break
  case 'motor':grain(224,.29,.83,0,1,.04);grain(1057,.053,.41,.08);hit(106,58,.013,.54,.16);break
  case 'wood':grain(950,.133,.125);hit(509,365,.032,.125);hit(203,160,.019,.17);break
  case 'metal':grain(3070,.045,.091);grain(1387,.072,.091,.048);hit(1148,1141,.008,.175);break
  case 'chalk':grain(4650,.048,.24);grain(2546,.077,.17,.1);break
  case 'pour':grain(1449,.092,.56,.025,.65,.08);hit(672,789,.013,.126,.09);hit(837,712,.009,.09,.27);break
  case 'print':grain(678,.116,.25,.014,.74);grain(2190,.054,.097,.123);hit(151,83,.027,.17,.069);break
  case 'whistle':grain(1635,.087,.47,0,7,.065);hit(1399,1541,.021,.43);break
  case 'brake':grain(1430,.095,.68,.05,3,.147);hit(647,584,.01,.53);break
  case 'knock':hit(195,96,.028,.24);grain(884,.043,.159);break
  case 'turn':grain(264,.25,.19);grain(2344,.082,.36,.024,.84,.035);break
  case 'tick':grain(2345,.052,.058);hit(1205,898,.011,.08);break
  case 'fuse':grain(1169,.095,.048);grain(4700,.054,.067,.047);break
 }
}
const bedsCue={
 surf:['wave',5.2],hull:['knock',3.7],press:['print',1.21],drip:['rain',2.8],film:['tick',.28],vinyl:['fuse',2.83],
 sew:['metal',4.6],ice:['glass',5.5],simmer:['bubbles',1.73],birds:['bird',3.3],glass:['tick',7],tram:['brake',6.92],
 clock:['tick',1],roll:['print',4.35],track:['motor',5.8],ward:['turn',9.2],wash:['wave',2.68],dove:['doves',4.8],
 wood:['wood',4.7],flame:['fuse',1.23],torch:['fuse',.7],gear:['motor',3.59],ink:['chalk',3.7],box:['turn',4.6],
 wind:['gull',8.8],relay:['metal',1.86],pump:['motor',2.11],grain:['cloth',3.5],chalk:['chalk',4.21],door:['knock',8.3]
}
function baseSound(open,playing,id){
 const t=ui.t,live=playing&&shown&&id>=0,active=live?shown.cast.find(a=>(a.person??a.i)===id):null
 const lastBed=ui.s?.stage===2?'relay':ui.s?.stage!==3?'surf':({hall:'door',town:'wind',company:'ink',leave:'relay',kiosk:'room',photo:'floor',word:'static'})[ui.s.code]||'surf'
 const bg=live?foleyPattern[id]:ui.page==='corner'?foleyPattern[ui.s.c]:ui.page==='archiveTape'?fieldRecord[ui.s.i][1]:({atlas:'surf',city:'tram',morning:roadBed[district(ui.s.d||1)],newsstand:roadBed[district(ui.s.vista||ui.s.d||1)],carriage:'tram',departures:'track',attic:ui.s.open?'surf':'room',roll:'surf',title:'surf',interlude:g?.day===24?'hull':'wind',road:roadBed[ui.s.i],radio:'static',phone:'room',work:'press',ending:'surf',reelArt:'surf',last:lastBed})[ui.page]||'room'
 const zone=live?'feed'+id:ui.page==='corner'?'corner'+ui.s.c+'.'+ui.s.k:ui.page==='archiveTape'?'tape'+ui.s.i+'#'+ui.s.take:ui.page+bg
 const now=ac.currentTime
 if(!open||zone!==airLast){
  airLast=open?zone:null;beat=-1;heardEvent=null;bedNext=0
  // 断开旧声源，避免转入另一个房间以后仍听到上一个房间的脚步。
  if(spatialGroup){spatialGroup.gain.setTargetAtTime(0,now,.014);spatialGroup=null}
  if(!open)return
  spatialGroup=ac.createGain();spatialGroup.connect(airBus)
 }
 if(now>=bedNext){
  bedNext=now+.071
  let [L,H,M,S]=layers[bg],rain=live?daylight(shown.m/60,shown.d).rain:ui.page==='atlas'?daylight(g.m/60,g.day).rain:ui.page==='attic'?daylight(g.m/60,g.day).rain*(ui.s.open?1:.24):ui.page==='morning'?daylight(7,ui.s.d).rain*(ui.s.fold?1:.52):ui.page==='newsstand'?daylight(7,ui.s.vista||1).rain:0
  if(ui.page==='corner'){L*=.27;H*=.27;M*=.27;S*=.27}
  if(ui.page==='morning'&&!ui.s.fold){L*=.52;M*=.52;S*=.67}
  const x=1+sin(t*.67+max(id,0))*.27
  if(bg==='static'){
   let f=ui.s.n||936,dist=min(...[936,983,1055,902,...offshore.slice(0,district(g.day)+1).map(p=>p[2])].map(k=>abs(f-k)))
   H+=min(.062,dist*.008);S+=min(.047,dist*.007)
  }
  let v=[L*x,H+.011*rain,M*(.95+.16*sin(t*2.7)),S+.015*rain]
  airSources.forEach((s,i)=>s.gain.setTargetAtTime(v[i],now,.085))
 }
 const cue=ui.page==='archiveTape'||ui.page==='corner'?null:bedsCue[bg]
 if(cue){
  let n=floor(t/cue[1])
  if(beat!==-1&&beat!==n){
   let p=.56*sin(n*.731+max(0,id))
   foley(cue[0],p,0,false,bg==='film'?.37:.56)
   if(bg==='track'||bg==='tram'){foley('metal',p,.38);foley('metal',p*.5,.48)}
   if(bg==='birds')foley('bird',-.3,.44,false,.7)
   if((bg==='surf'||bg==='dove')&&n%3===2)foley('gull',-.56,.4)
  }
  beat=n
 }
 if(ui.page==='last'&&!ui.dim){
  const s=ui.s,last=s.atBay
  if(last!==undefined&&t-last<.45){
   if(s.stage!==2&&(s.stage!==3||s.code==='home')){
    for(let [period,at,key,pan] of [[64.8,11.2,'brake',-.53],[64.8,17,'metal',-.46],[64.8,17.18,'metal',-.46],[355/3.5,-25.3,'motor',-.23],[355/3.5,-7,'wave',-.55]]){
     if(floor((last-at)/period)!==floor((t-at)/period))foley(key,pan,0,false,.38)
    }
   }
   if(s.stage===3&&s.answeredAt!=null){
    const a=t-s.answeredAt,b=last-s.answeredAt
    const cues=({hall:[[.64,'glass'],[.89,'step']],company:[[.77,'turn']],leave:[[.58,'cloth']],photo:[[.59,'wood']],kiosk:[[.59,'coin']],word:[[.52,'fuse'],[2.73,'fuse']],town:[[.5,'metal'],[1.12,'metal'],[1.99,'metal']]})[s.code]||[]
    for(let [time,key] of cues)if(b<time&&time<=a)foley(key,-.54,0,false,.43)
   }
  }
  s.atBay=t
 }
 if(ui.page==='atlas'&&!ui.dim){
  // 船与车过画面中段时，声音只跟这幅图走。空白或切出不会补放。
  const last=ui.s.airMoment
  if(last!==undefined&&t-last<.45){
   for(let [period,at,key,pan] of [[31,3.6,'brake',.23],[31,7.85,'metal',.48],[31,7.99,'metal',.51],[59,10.9,'motor',-.6],[59,16.3,'wave',.34],[59,41,'motor',.46],[59,48,'wave',-.51]]){
    if(floor((last-at)/period)!==floor((t-at)/period))foley(key,pan,0,false,.45)
   }
  }
  ui.s.airMoment=t
 }
 if(!active||!id)return
 const x=active.x,m=shown.m,pan=(x-125)/173,task=active.post
 const cueName=actionSound[task],step=active.walk?floor(active.walk.step*2):floor((active.t||m)*(cueName?.[1]||.25))
 if(heardEvent&&m>=heardEvent.m&&m-heardEvent.m<.64&&now-heardEvent.at>.17){
  const changed=task!==heardEvent.task
  if(changed||step!==heardEvent.step){
   const tone=active.walk?'step':changed&&task==='call'?'metal':cueName?.[0]
   if(tone){foley(tone,pan,0,false,active.walk?.95:.68);heardEvent.at=now}
  }
 }
 heardEvent={m,task,step,at:heardEvent?.at??now}
}
const actionSound={
 clean:['cloth',.6],fold:['turn',.48],stitch:['tick',.8],iron:['cloth',.5],slice:['wood',.9],drink:['glass',.15],
 serve:['glass',.25],weigh:['metal',.36],fan:['cloth',1.13],lift:['knock',.47],raise:['cloth',.3],knock:['wood',.88],
 tap:['tick',2.3],sew:['tick',1.4],tray:['glass',.24],dial:['metal',.4],pour:['pour',.42],tug:['cloth',.47],
 sort:['turn',.54],aim:['tick',.17],shovel:['wood',.67],bell:['bell',.18],stamp:['stamp',.44],dip:['pour',.43],paint:['chalk',.45]
}
