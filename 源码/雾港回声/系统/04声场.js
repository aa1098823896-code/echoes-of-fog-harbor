
// 环境声、配乐与交互声分轨。波段、打印机、海水、继电器都在本机生成。
let ac=null,fxBus=null,airBus=null,roomTrack=false,airSources=[],oldCam=-1,beat=-1
function initAudio(){
 if(ac)return
 ac=new (window.AudioContext||window.webkitAudioContext)()
 fxBus=ac.createGain();airBus=ac.createGain();fxBus.connect(ac.destination);airBus.connect(ac.destination)
 airBus.gain.value=0
 const buff=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),a=buff.getChannelData(0)
 for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
 bedNoise=buff
 for(let [freq,q] of [[330,1],[1620,.65],[95,4],[4400,.9]]){
  const src=ac.createBufferSource(),f=ac.createBiquadFilter(),level=ac.createGain()
  f.type='bandpass';f.frequency.value=freq;f.Q.value=q
  src.buffer=buff;src.loop=true;src.connect(f);f.connect(level);level.connect(airBus);level.gain.value=0
  src.start(0,Math.random()*2.5);airSources.push(level)
 }
}
function fx(id='tap',delay=0){
 if(!ac||!ui.audio||!ui.foley||document.hidden)return
 if(id==='ring'){
  for(let n=0;n<4;n++){let d=delay+.044*n;soundBit('tone',1478,1444,.021,.126,.35,d,true);soundBit('tone',2113,2106,.017,.144,.35,d,true);soundBit('bandpass',2173,3,.047,.061,.32,d,true)}
  return
 }
 if(id==='tap'||id==='press'||id==='tick'||id==='snap'||id==='mail'){
  const pan=ui.mx<0?0:(ui.mx-240)/410
  foley(({tap:'tick',press:'wood',tick:'metal',snap:'stamp',mail:'turn'})[id],pan,delay,true,id==='snap'?1:.65)
  return
 }
 let [f,to,length,v,type]=({tap:[740,210,.037,.049,'triangle'],key:[443,139,.028,.028,'square'],clue:[965,1730,.12,.054],win:[390,1120,.25,.057],fail:[127,69,.24,.055,'sawtooth'],
  ring:[845,862,.21,.046,'triangle'],power:[160,53,.29,.064],mail:[1260,620,.17,.036],
  press:[142,65,.092,.044],tick:[530,154,.041,.032],short:[780,780,.12,.039],long:[780,780,.39,.039],tune:[430,428,.34,.038],
  horn:[157,153,1.75,.066,'triangle'],snap:[480,44,.074,.09,'triangle']})[id]||[200,70,.05,.04]
 const at=ac.currentTime+delay,S=ac.createOscillator(),vol=ac.createGain()
 S.type=type||'sine';S.frequency.setValueAtTime(f,at);S.frequency.exponentialRampToValueAtTime(to,at+length)
 vol.gain.setValueAtTime(.00001,at);vol.gain.linearRampToValueAtTime(v,at+min(.008,length*.15));vol.gain.exponentialRampToValueAtTime(.00001,at+length)
 S.connect(vol);vol.connect(fxBus);S.start(at);S.stop(at+length+.02)
}
function enableAudio(val=!ui.audio){
 try{
  initAudio();if(val)ac.resume().catch(()=>{})
  ui.audio=!!val;ui.want=ui.audio
  if(val&&!roomTrack){roomTrack=true;roomSound.toggle(false).catch(()=>{roomTrack=false})}
  if(!val)roomSound.gate(false)
  storePrefs();soundDesk();fx()
 }catch(e){ui.audio=false;ui.want=false;tell('当前设备不支持环境声')}
}
function soundDesk(){
 if(!ac)return
 const sound=ui.audio&&!document.hidden,a=ac.currentTime
 const matte=ui.page==='watch'&&ui.live&&(shown?.shade||shutterAt(ui.sceneCam,episode().day,episode().m))
 const playing=sound&&ui.page==='watch'&&ui.live&&!(matte&&!matte.pass)
 let cam=playing?ui.sceneCam:-1
 fxBus.gain.setTargetAtTime(sound?ui.foley/100:0,a,.02)
 if(oldCam!==cam){beat=-1;oldCam=cam;roomSound.reset()}
 roomSound.gate(!!(playing&&shown?.subject&&cam===0),ui.volume/100)
 if(playing&&shown?.subject&&cam===0)roomSound.tick(shown.subject,true)
 const tape=ui.page==='archiveTape'&&ui.s.play&&!ui.s.words
 const gap=tape&&ui.s.i===8&&ui.s.t>=12.33&&ui.s.t<14.33
 const sketch=ui.page==='corner'&&!ui.s.photo&&ui.s.n==null&&(!ui.dim||ui.s.animate)&&!ui.ask
 const open=(tape&&!gap||playing||sketch||['carriage','departures','title','attic','roll','city','atlas','morning','newsstand','work','ending','reelArt','phone','radio','road','last','reverse','interlude'].includes(ui.page))&&sound
 airBus.gain.setTargetAtTime(open?ui.volume/100*(cueKind()==='radio'?.19:1):0,a,.05)
 baseSound(open,playing,cam)
 if(tape){
  if(sound&&!gap)sceneNoise(ui.s)
  else ui.s.past=ui.s.t
 }
 playRecord()
}
