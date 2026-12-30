// 《七点二十四分》。只有片头、调到 90.2 的收音机和结局会接通这条轨。
// 画面里的钟与音频播放头分离。退到后台时断开音乐，回来按上一次听到的位置继续。
const recordData='__THEME__'
const recordPlayer={buffer:null,loading:false,needle:null,bus:null,kind:'',offset:0,start:0,fault:false,lastVol:-1}
function cueKind(){
 if(ui.page==='title')return ui.s.turntable?'title':''
 if(ui.page==='radio'&&ui.s.n===902&&!ui.s.stopSong)return 'radio'
 if(g?.end&&!ui.inMenu&&(ui.page==='ending'||ui.page==='roll'||ui.page==='after'))return 'ending'
 return ''
}
function loadRecord(){
 let s=recordPlayer
 if(!ac||s.buffer||s.loading||s.fault)return
 s.loading=true
 const data=Uint8Array.from(atob(recordData),c=>c.charCodeAt(0))
 ac.decodeAudioData(data.buffer).then(v=>{s.buffer=v;s.loading=false;playRecord()}).catch(()=>{s.loading=false;s.fault=true;tell('本机不能解码唱片，其他声音仍然可用。')})
}
const recordMark=()=>{
 let s=recordPlayer
 return s.needle&&s.buffer?mod(ac.currentTime-s.start+s.offset,s.buffer.duration):s.offset
}
function playRecord(){
 if(!ac)return
 const s=recordPlayer,n=cueKind(),t=ac.currentTime,active=n&&ui.audio&&!document.hidden&&ui.music>0
 if(s.needle&&(n!==s.kind||!active)){
  s.offset=recordMark()
  const old=s.bus,tap=s.needle
  old.gain.cancelScheduledValues(t);old.gain.setTargetAtTime(0,t,.035)
  tap.onended=()=>{tap.disconnect();old.disconnect()}
  tap.stop(t+.28);s.bus=null;s.needle=null;s.lastVol=-1
 }
 if(n!==s.kind){s.kind=n;s.offset=0}
 if(!active)return
 if(!s.buffer)return loadRecord()
 if(!s.needle){
  let source=ac.createBufferSource()
  source.buffer=s.buffer;source.loop=true
  s.bus=ac.createGain();s.bus.gain.value=0
  source.connect(s.bus);s.bus.connect(ac.destination)
  s.needle=source;s.start=t
  source.start(t,s.offset)
 }
 if(s.lastVol!==ui.music){
  s.lastVol=ui.music
  s.bus.gain.setTargetAtTime(ui.music/100*(n==='radio'?.83:n==='title'?.67:.49),t,.12)
 }
}
function flipRecord(s){
 const active=!!(ui.music&&ui.want&&cueKind())
 if(!ui.want)enableAudio(true)
 if(!ui.music){ui.music=defaultOptions.music;storePrefs()}
 if(ui.page==='title')s.turntable=!active
 else s.stopSong=active
 playRecord()
}
function vinylBadge(){
 let a=ui.audio&&ui.music&&recordPlayer.needle&&cueKind()==='title',t=ui.dim?1:ui.t
 const hot=hit('song',342,237,74,20,a?'停下唱片':'听片头曲',()=>flipRecord(ui.s))
 const c=hot?C.gold:a?C.white:C.light,x=352,y=247
 oval(x,y,8,8,ink);oval(x,y,7,7,c);oval(x,y,6,6,0x29182b)
 oval(x,y,3,3,0xbd4033);box(x,y,1,1,0xffd286)
 for(let j=0;j<3;j++){
  let r=a?1.9*t:1
  p(x+R((4+j)*sin(r)),y+R((4+j)*cos(r)),0xf8dcac)
 }
 if(hot||!a)type(364,241,a?'停唱片':'听片头',c)
 else{
  let m=recordMark()
  for(let j=0;j<6;j++){
   let h=ui.dim?4:3+R(7*abs(sin(m*3+j*.54)))
   box(365+3*j,252-h,2,h,j<4?C.gold:C.red)
  }
  micro(387,245,zero(floor(m/60))+':'+zero(floor(m)%60),C.text)
 }
}
