// 环境声实时合成，完全离线。播放暂停、跳转时不积压事件。
const roomSound=(()=>{
 let ctx,bus,wind,surf,rain,tap,hiss,hum,noise,last=null,enabled=false;
 function band(type,hz,q,pan,loop){
  let src=ctx.createBufferSource(),eq=ctx.createBiquadFilter(),level=ctx.createGain(),place=ctx.createStereoPanner()
  src.buffer=noise;src.loop=loop;eq.type=type;eq.frequency.value=hz;eq.Q.value=q;place.pan.value=pan;
  level.gain.value=0;src.connect(eq);eq.connect(level);level.connect(place);place.connect(bus)
  src.start(0,Math.random()*2);return {src,level:level.gain}
 }
 function texture(hz,q,pan,volume,seconds,filter='bandpass'){
  let v=band(filter,hz,q,pan,false),now=ctx.currentTime
  v.level.linearRampToValueAtTime(volume,now+.008);v.level.exponentialRampToValueAtTime(.0001,now+seconds)
  v.src.stop(now+seconds+.02)
 }
 function thud(hz,end,pan,volume,len){
  const osc=ctx.createOscillator(),g=ctx.createGain(),place=ctx.createStereoPanner(),now=ctx.currentTime;
  place.pan.value=pan;osc.frequency.value=hz;osc.frequency.exponentialRampToValueAtTime(end,now+len)
  g.gain.value=0;g.gain.linearRampToValueAtTime(volume,now+.007);g.gain.exponentialRampToValueAtTime(.0001,now+len)
  osc.connect(g);g.connect(place);place.connect(bus);osc.start();osc.stop(now+len+.03)
 }
 function start(){
  ctx=new AudioContext();bus=ctx.createGain();bus.gain.value=0;bus.connect(ctx.destination);
  noise=ctx.createBuffer(1,ctx.sampleRate*9,ctx.sampleRate);
  let arr=noise.getChannelData(0);for(let i=0;i<arr.length;i++)arr[i]=Math.random()*2-1
  wind=band('lowpass',380,.1,-.4,true);surf=band('bandpass',840,.6,.12,true);rain=band('highpass',1980,.14,0,true);
  tap=band('bandpass',2590,.98,.48,true);hiss=band('bandpass',5110,1.42,.63,true);hum=band('bandpass',115,3,.71,true)
 }
 function gain(node,amount,fade=.15){node.level.setTargetAtTime(amount,ctx.currentTime,fade)}
 function gate(v){if(ctx)bus.gain.setTargetAtTime(enabled&&v?.54:0,ctx.currentTime,.035)}
 function reset(){last=null}
 function tick(S,playing){
 if(!enabled||!playing)return
 let {k,t,a,h,x}=S,L=daylight(h),pan=(x-125)/160
 gain(wind,.19+.06*sin(t*.41));gain(surf,.037+.023*sin(t*.78));gain(rain,L.rain*.105);gain(hum,.145);gain(tap,S.tap?.23:0,.045);gain(hiss,S.fire?.077:0)
 if(last&&t>last.t&&t-last.t<.45){
 let hit=v=>a>=v&&(last.k!==k||last.a<v),next=v=>last.k===k&&floor(a*v)>floor(last.a*v)
 if(k==='walk'&&S.stride>.5&&floor(S.step*2)!==floor(last.step*2)){
 thud(135,52,pan,.094,.14);texture(530,1,pan,.26,.135)}
 if(k==='fridge'&&(hit(.52)||hit(S.sh.duration-.41))){thud(136,71,.6,.15,.29);texture(390,.64,.61,.27,.19)}
 if(k==='prep'&&h>14&&a>.8&&S.u<.87&&next(10/TAU)){texture(1950,.6,.48,.2,.073);thud(353,180,.5,.054,.1)}
 if((k==='serve'&&hit(1.14))||(k==='putCup'&&hit(1.04))||(k==='rinse'&&hit(.77))){
 thud(811,808,pan,.027,.22);thud(1480,1460,pan,.022,.3);texture(2300,2,pan,.22,.13)}
 if(k==='write'&&next(3.6)&&S.f>.5&&S.think<.1&&mod(a,2.45)<2.02)texture(4310,.7,-.23,.052,.19)
 if(k==='read'&&hit(.54)||k==='wake'&&hit(1.3)||k==='settle'&&hit(.83))texture(1220,.44,pan,.104,.57)
 if(k==='phone'&&(hit(.02)||hit(.32)))thud(150,137,pan,.051,.27)
 if(k==='pour'&&S.pour>.73&&next(7.2)){thud(410+S.a*29,378+S.a*33,-.17,.018,.07);texture(1775,1,-.16,.14,.14)}
 if(last.tv!==S.tv||S.flash!==last.flash||S.lamp!==last.lamp)texture(2550,1,pan,.14,.07)
 if(k==='watch'&&(hit(4.02)||hit(10.76)))texture(2150,.66,-.34,.085,.27)
 if(S.fire&&next(4.3))texture(3730,1,.51,.067,.05)
 if(L.rain>.6&&next(2.6))texture(3700,1,Math.random()-.5,.04,.085)
 if(floor(t/42)!==floor(last.t/42)&&L.day>.4){thud(159,156,-.37,.043,2.5);thud(236,234,-.39,.012,2)}
 }
 last=S;
 }
 async function toggle(playing){if(!ctx)start();enabled=!enabled;if(enabled)await ctx.resume();gate(playing);reset();return enabled}
 return {tick,reset,toggle,gate}
})()
