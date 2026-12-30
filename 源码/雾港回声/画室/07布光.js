function scenic(s){
 const {c,d,m,t,cast}=s,plan=stagePlan(c),{theme:[wall,plank,tile,style],light:[lx,ly,tint],window:win}=plan
 seed=1163+c*31
 floorboards(wall,plank,tile,t)
 seed=977+c*45
 if(style===1||style===4){
  for(let y=-4,i=0;y<111;y+=10,i++)for(let j=-10*(i%2);j<250;j+=21){
   const c=mix(wall,plank,rng()*.4)
   box(j,y,21,10,mix(wall,ink,.6))
   box(j+1,y+1,20,9,c);box(j+2,y+1,18,1,mix(c,plank,.5))
   box(j+ri(1,8),y+ri(2,8),ri(4,10),1,mix(c,0xffbd84,.08))
  }
 }
 if(style===2||style===3){
  for(let y=0;y<115;y++)box(0,y,250,1,mix(wall,plank,.07+.24*y/110))
  for(let j=0;j<210;j++){let x=ri(0,249),y=ri(2,112);box(x,y,ri(1,3),ri(1,2),mix(wall,plank,rng()*.69))}
  for(let j=0;j<6;j++)box(ri(0,249),0,1,117,mix(wall,ink,.25))
 }
 if(style===3||style===4){
  for(let j=0;j<7;j++){
   let y=121+j*8
   box(0,y,250,8,mix(tile,ink,.45))
   for(let i=-7;i<=7;i++){
    let x=122+i*(19+j),a=mix(tile,plank,(i+j)%2===0?.15:.02)
    poly(a,x,y+1,x+17+j,y+1,x+17+i+j,y+7,x+i,y+7)
    box(x+1,y+1,14,1,mix(a,amber,.09))
   }
  }
 }
 if(win)windowFrame(...win.slice(0,4),m,t,(c%3)+1,win[4]||3)
 seed=312+c*623
 plan.back(s)
 if(c>=4&&c<=7)silverObjects(s)
 dailyObjects(s)
 if(s.change?.behind)leaveTrace(s)
 let L=daylight(m/60,d)
 if(win){
  let [wx,wy,ww,wh]=win
  for(let y=111;y<172;y++){
   let a=R(wx+(14+(y-111)*.62)*cos(L.h*.26-1.52))
   for(let x=max(0,a);x<min(250,a+ww);x++){
    if(mod(x-a,ww/(win[4]||3))<3)continue
    glaze(x,y,L.warm>.2?0xff8e4e:L.wet>.31?0xc2d4ff:0xffcd98,(.16*L.day+.13*L.warm)*(1-.81*L.clouds))
    if(L.wet>.25&&(x+R(y*.19))%21<6&&y%6===0)glaze(x,y,0xffca82,L.wet*.1)
   }
  }
 }
 const resident=cast[0]
 if(!s.wire&&resident?.localLine){
  const w=resident.localLine
  resident.wire=w;s.wire=w
  resident.speaks=w.lift>.9&&mod(m+c*.87,5.2)<2.2
 }
 floorThings.paintAll(s,'back')
 wallPhone(c,s.wire)
 if(ui.page!=='reverse'||ui.s.stage===2)for(let a of cast)human(a)
 seed=423+c*263;plan.front?.(s)
 dailyObjects(s,true)
 for(let a of cast)byHand(a)
 if(!s.change?.behind)leaveTrace(s)
 floorThings.paintAll(s,'front')
 // 像素环境光。窗口自发光，暖灯与冷暗部分开，拒绝亚像素位移。
 let n=1-L.day,aR=(tint>>16)/255,aG=(tint>>8&255)/255,aB=(tint&255)/255
 const secondary=win?win[0]+win[2]/2:lx>118?52:199
 const [u,v,b,h]=win||[-50,-50,1,1]
 for(let j=0;j<173;j++){
  let my=((j-ly)/119)**2,ey=((j-84)/95)**4,glow=(j-86)**2/6600
  for(let i=0;i<250;i++){
   const k=i+j*250,z=frame[k],r=z>>16,gg=z>>8&255,bb=z&255
   const lamp=max(0,1-((i-lx)/94)**2-my),hot=(.68+.46*n)*lamp
   const fill=max(0,1-((i-secondary)/92)**2-glow)*(.19+.48*L.warm)
   const shine=i>=u&&i<=u+b&&j>=v&&j<=v+h
   const base=(shine?1:.95-.32*n-.07*L.rain)*(1-.14*ey-.17*((i-125)/122)**4)
   let red=r*(base+hot*.62*aR+fill*.61)+hot*17*aR+fill*10
   let green=gg*(base+hot*.49*aG+fill*.34)+hot*10*aG+2*n+6*fill
   let blue=bb*(base+.25*hot*aB+.13*fill+.3*n)+n*12
   if(r>228&&gg>154){red=max(red,r*.96);green=max(green,gg*.86)}
   frame[k]=rgb(red,green,blue)
  }
 }
 spotlight(lx,ly,49,44,tint,.11)
}
function neighborhoodEffects(s){
 if(s.cast[0]?.post==='aim'&&!ui.dim&&mod(s.m,11)<.22)spotlight(s.cast[0].x,84,72,64,0xfff6da,.82)
}
