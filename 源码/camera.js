const pixels=new ImageData(W,H),data=new Uint32Array(pixels.data.buffer);
const actors=new Uint32Array(N),skyPlate=new Uint32Array(N),covers=new Uint32Array(N);
function draw(t){
 const S=state(t),L=daylight(S.h),k=S.k;
 board=frame;wall();sky(L,t);skyPlate.set(frame);panes(t,L);kitchen(t,S);bed();bedside(S);
 board=covers;covers.fill(0);quilt(S.lie);board=frame;
 for(let y=89;y<=126;y++)for(let x=15;x<69;x++){let i=x+y*W;if(covers[i])frame[i]=covers[i]}
 chair();desk(t,S);
 if(k!=='pour'){
  flask(...sillFlask)
  if(S.sh.carry!=='cup'&&!['takeCup','putCup','sip','hold'].includes(k))cupAt(...sillCup)
 }
 
 if(['sit','eat','wipe','rise'].includes(k)&&((S.h>=7.5&&S.h<9.1)||(S.h>18&&S.h<20.16)))bowl(99,104,k==='eat'?1-S.u:k==='sit'?1:0);
 if(!S.bed){oval(S.x,140,13,2,0x522635);oval(S.x,139,8,1,0x261e31)}
 near(t);lighting(L,S,t)
 board=actors;actors.fill(0);body(S,t);
 if(S.lie>0){
  const edge=16+R(ramp(S.lie,.2,.59)*53)
  for(let y=90;y<127;y++)for(let x=15;x<edge;x++){let i=x+y*W;if(covers[i])actors[i]=0}
  if(S.lie>.76){let [x,y]=S.hands[1];box(x-2,y-2,5,2,shad);box(x-2,y-2,4,1,skin);p(x-1,y-1,pale)}
 }
 if(S.x===116&&S.sit>0){for(let y=111;y<=136;y++)for(let x=101;x<104;x++)actors[x+y*W]=0}
 for(let y=61;y<145;y++)for(let x=max(0,S.x-43);x<min(W,S.x+36);x++){
 let i=y*W+x,c=actors[i];if(!c)continue
 let a=glow(x,y,47,80,53,45)*S.lamp+glow(x,y,203,80,57,61)*S.kit+glow(x,y,95,96,79,62)*S.lamp*(S.kit?.63:.11);
 let screenLight=S.tv?glow(x,y,82,94,60,37):0;
 let lum=max(0,(1-L.day)*(.56-a*.5-screenLight*.44))
 let cool=mix(c,0x18224e,lum*(S.flash?.57:.93))
 let rimLit=(!actors[i-W]||!actors[i+(x>129?-1:1)])&&y<115
 out[i]=mix(cool,0xffb65d,(rimLit?.56:.017)*L.warm)
 if(L.day<.5&&rimLit&&x<156)out[i]=mix(cool,0x908bc0,.43);if(screenLight>0)out[i]=mix(out[i],0x95eeec,screenLight*(rimLit?.8:.17))
 }
 board=out;motes(t,L);
 if(S.fire)steam(213,90,t);if(S.mug)steam(...S.mug,t);
 if(S.tap){let m=R(sin(t*18)*3);p(183+m,99,0xcbe7dd)}
 if(S.flash||S.echo){
 let xx=S.flash?128:95,yy=S.flash?85:40;
 for(let y=yy-13;y<=yy+13;y++)for(let x=xx-16;x<=xx+16;x++)p(x,y,mix(out[x+y*W],0xffdf7a,.64*glow(x,y,xx,yy,16,13)))
 box(xx-1,yy-1,3,3,0xffffd5);box(xx-4,yy,9,1,0xffffd5)
 }
 for(let i=0;i<N;i++){let c=out[i];data[i]=0xff000000|((c&255)<<16)|(c&0xff00)|(c>>16)}
 return S
}
