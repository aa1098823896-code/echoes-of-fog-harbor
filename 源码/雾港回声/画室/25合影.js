// 沿用居民骨架，把正脸、合影时的站姿和目光分开处理。
function familyMember(i,t,dir,wave,link,hold){
 const last=board;board=frame;windowTo();frame.fill(0)
 const a={x:100,y:114,i,t:t+i*.7,dir,walk:null,post:'photo',step:0,blend:1,sit:0,turn:true,wave,link,hold}
 human(a)
 board=last
 return frame
}
function photoFace(i,x,y){
 const [coat,shade,hi,pants,accent,hair,skin]=suits[i],f=profiles[i],s=f.style
 const dark=colorSkin(i,-.48),light=colorSkin(i,.6)
 if(s==='髻'){oval(x-6,y-8,5,5,ink);oval(x-6,y-9,4,4,hair);line(x-8,y-11,x-6,y-12,hi)}
 if(s==='尾'){oval(x+7,y,4,11,ink);oval(x+7,y-1,3,11,hair);box(x+7,y-7,4,2,accent)}
 oval(x,y-1,8,10,ink);oval(x,y-2,7,9,hair)
 oval(x,y,6,8,dark);oval(x-1,y-1,5,8,skin);line(x-6,y-3,x-6,y+1,light)
 for(let d of [-1,1]){
  box(x+6*d-1,y,3,3,skin);p(x+6*d,y+2,dark)
  let b=x+3*d
  box(b-1,y-1,3,2,putty);box(b-1,y-1,2,2,ink);line(b-1,y-3,b+2,y-3,hair)
  if(f.feature==='镜')border(b-2,y-2,5,5,i===52?0xbb2032:ink)
  if(f.feature==='纹')box(b-1,y+2,3,1,dark)
  if(i===58)p(x+6*d,y+4,gold)
 }
 box(x-1,y+2,2,1,dark);box(x-2,y+4,4,1,0x903533);p(x+2,y+3,0x903533)
 if(s==='稀'){oval(x-1,y-6,5,4,skin);line(x-4,y-6,x+2,y-6,dark)}
 else{
  poly(hair,x-7,y-4,x-6,y-8,x,y-10,x+6,y-8,x+7,y-1,x+3,y-5,x-2,y-4)
  line(x-6,y-7,x+1,y-9,mix(hair,putty,.4))
 }
 if(f.hat){
  const c=s==='工'?0xffbd43:accent
  oval(x,y-8,8,5,ink);oval(x,y-8,7,4,c)
  box(x-8,y-7,17,3,c);box(x-6,y-10,6,1,mix(c,cream,.48))
  if(s==='工')box(x-10,y-6,18,2,c)
  if(s==='巾')for(let l=0;l<3;l++)p(x-3+4*l,y-8,putty)
  if(s==='绒')for(let l=0;l<5;l++)box(x-6+l*3,y-8,1,4,hi)
 }
 if(f.feature==='胡'){for(let j=0;j<4;j++)box(x-6+j,y+3+j,13-2*j,2,hair);box(x-2,y+4,4,1,skin)}
 if(i===58){poly(accent,x-8,y+8,x-1,y+13,x+6,y+7,x+4,y+16,x-3,y+15);line(x+6,y+9,x+5,y+23,accent)}
}

