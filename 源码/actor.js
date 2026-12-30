// 岑遥。面部以 1:1 字模直接绘制。关节是坐标，轮廓和衣褶在当前原生网格生成。
const sillCup=[98,87],sillFlask=[91,90]
const hair=0x241725,rg=0x522635,hiHair=0x8b4040,rim=0xff9855,skin=0xf0a274,pale=0xffcf91,shad=0xb95c4d,rose=0xd97858;
const facePal={k:hair,b:rg,l:hiHair,r:rim,w:cream,y:gold,t:skin,f:pale,s:shad,c:rose,o:0x521c28,d:0xbd2829,h:0xfc5133,e:0xffede1};
const profiles=[
['.....rbbbkk....','...rlbbbbbbkk..','..rbbbbkkkkbbk.','.rlbbkkbbkkkkbk','.bbkktkbkkkkkkk','rkkfttkkkbkkkkk','.bkffftkbkkkbkk','..fooftkbkbkbkk','..fffttkbstkbkk','..fekttkbftkbk.','.tfokttkbtskkk.','ffttccttksskk..','.tftttttts.kb..','..sotttts..k...','..fttts........','...sss.........'],
['.....rbbkk.....','...rllllbbkk...','..rbbkkbbkbbk..','.rbkkbkktkbkbk.','.lkkkftkfttkkk.','.bkktffffftbkk.','.bktffffftttkk.','.kktooffftookk.','.bkffftffttttk.','.stfekfffektec.','.ssftkttftktcs.','..kfcctttccsb..','..kttttttttkb..','...kttosstsk...','....stttts.....','......ss.......'],
['....rbbkkk.....','..rllbbbbbkk...','.rbbkkkkkkbbk..','.lbkkbbbbbbkkk.','rbkkbbkkkkbbkk.','lbkbbkkkbbkkbk.','bbkbkkkbbkkkbkk','bkbbkkkbkkkkkkb','bkbkkkkkkkbkkkb','skkkkkkkkkkbkkt','tkbkkkkkkkkkkbs','.sbkkkkkkkkkkb.','.rkkbkkkkkkkb..','..kkkbbbbkkk...','..k.ksccssk....','....scccs.k....']
];
// 平躺时五官和发髻另画，避开竖直的立姿轮廓。
const sleeping=[
 '.............f......',
 '.......bbb..fff.....',
 '.....bbkktffffftf...',
 '....bkkfttfotttttt..',
 '...bkkkffottccstts..',
 '..lbkkkktfttcccts...',
 '..bkkkktbtttttts....',
 '.rbkkkktfttssts.....',
 '..lkkkkkssstssc.....',
 '...bkkkkkbksstts....',
 '....kkkbkbkkscs.....',
 '.....kkbbkkb........',
 '.......kbk..........'
]
function head(x,y,dir,t,S){
 if(S.lie>.65){
  oval(x-5,y,5,5,hair);oval(x-6,y-1,4,3,rg)
  path(hiHair,x-9,y,x-8,y-3,x-6,y-4,x-4,y-4);line(x-6,y-2,x-5,y+2,0xc13630)
  stamp(x-8,y-9,sleeping,facePal)
  p(x+1,y-1,gold)
  return
 }
 let back=S.look==='back',front=S.look==='front',mode=back?2:front?1:0,q=-dir,blink=mod(t+.15*sin(t),3.79)<.13||S.close;
 let X=x-q*7,Y=y-8;
 let bun=x+q*(back?0:front?3:5),by=Y+1;
 oval(bun,by,5,5,hair);oval(bun-1,by-1,4,4,rg);path(hiHair,bun-5,by-1,bun-2,by-4,bun+1,by-4);path(hair,bun-2,by+2,bun+2,by-1,bun+2,by-3);box(bun-2,by-4,2,1,rim)
 line(bun-5,by+1,bun+3,by+3,0xb42229);box(bun-2,by+2,5,1,0xfe4931)
 let ribbon=R(sin(t*4)+S.trail*2)
 path(0xb52d35,bun+q*4,by+2,bun+q*7,by+5,bun+q*(6+ribbon),by+8);
 path(0xf75a37,bun+q*4,by+2,bun+q*7,by+3,bun+q*8,by+6)
 stamp(X,Y,profiles[mode],facePal,q)
 if(!back){
 if(blink){
 for(let a of front?[4,9]:[3]){box(X+a*q-(q<0?1:0),Y+9,2,2,skin);line(X+(a-1)*q,Y+10,X+(a+1)*q,Y+10,rg)}
 }else if(S.down>.42&&!front){line(X+3*q,Y+9,X+4*q,Y+9,skin);p(X+4*q,Y+11,rg)}
 if(!front){box(X+10*q,Y+11,1,2,gold);p(X+10*q,Y+12,cream)}
 if(S.speak&&sin(13*t)>.15)p(X+3*q,Y+14,rg)
 if(S.k==='phone'&&!front&&S.a>6){
  box(X+2,Y+7,3,1,skin);line(X+2,Y+8,X+4,Y+7,rg)
 }
 if(S.k==='eat'&&eating(S)>.85){p(X+3*q,Y+14,rg);p(X+2*q,Y+13,rose)}
 }
}
function limb(a,b,w,z,c){
 let dx=b[0]-a[0],dy=b[1]-a[1],length=hypot(dx,dy)||1,nx=-dy/length,ny=dx/length;
 poly(c,a[0]-w*nx,a[1]-w*ny,a[0]+w*nx,a[1]+w*ny,b[0]+z*nx,b[1]+z*ny,b[0]-z*nx,b[1]-z*ny)
}
function joint(a,b,l1,l2,side){
 let dx=b[0]-a[0],dy=b[1]-a[1],d=max(.1,hypot(dx,dy)),m=(d*d+l1*l1-l2*l2)/(2*d),s=sqrt(max(0,l1*l1-m*m))*side
 return [R(a[0]+(dx*m-dy*s)/d),R(a[1]+(dy*m+dx*s)/d)]
}
function leg(a,b,k,dir,near){
 let dark=0x172037,blue=near?0x34546a:0x26344d,mid=near?0x456980:0x334b63,light=near?0x648494:0x455976;
 for(let d of [1,0]){
 let c=d?dark:blue;
 limb(a,k,4+d,3+d,c);oval(...k,3+d,3+d,c);limb(k,b,3+d,2+d,c)
 }
 limb([a[0]+dir*2,a[1]+1],[k[0]+dir*2,k[1]],1,1,mid)
 path(light,a[0]+dir*3,a[1]+2,k[0]+dir*3,k[1]-1,k[0]+dir*2,k[1]+1);
 line(k[0]+dir*2,k[1]+1,b[0]+dir,b[1]-1,mid)
 path(0x25283e,k[0]-dir*3,k[1]-1,k[0]+dir,k[1]+1,k[0]-dir*2,k[1]+1)
 let [x,y]=b;
 box(x-2,y-2,5,2,light);box(x-2,y,5,2,near?0xf4c995:0xb48278);
 let e=dir==1?x-2:x-6;box(e,y+3,9,2,hair);box(x-2,y+2,5,2,near?0xc54c37:0x963538);box(e+1,y+3,7,1,near?0xf47842:0x9f4834);p(x+dir*3,y+2,gold)
}
function arm(a,b,dir,near,S){
 let dx=b[0]-a[0],dy=b[1]-a[1],d=hypot(dx,dy),side=dir;
 let k=joint(a,b,10,10,side)
 if(d<6)k=[a[0]-dir*4,a[1]+8]
 if(S.k==='phone'&&near)k=pt(k,[a[0]-dir*4,a[1]+6],ramp(S.f,.25,.83))
 if(S.k==='stretch'&&S.f>.15)k=pt(k,[a[0]+(near?-8:6),a[1]-4],S.f)
 if(S.k==='walk'&&!S.sh.carry)k=pt(k,[R(lerp(a[0],b[0],.55))-dir*2,a[1]+9],S.stride)
 if(S.k==='stir'&&near)k=pt(k,[a[0]+dir*9,a[1]+4],S.f)
 if(near&&S.k==='doze')k=pt(k,[S.x-10,103],S.nod)
 if(near&&(S.think||S.attention))k=pt(k,[S.x-9,103],S.think+S.attention)
 if(S.k==='turn'&&S.sh.carry)k=pt(k,[S.x+(near?-8:8),a[1]+9],sin(PI*S.u))
 let sleeve=near?0xf1b86c:0xb36641,light=near?0xffdf91:0xde9453;
 limb(a,k,4,3,plum);oval(...a,4,4,plum);oval(...k,3,3,plum);
 limb(k,b,2.65,1.9,rg);oval(...b,2,2,rg)
 limb(k,b,1.8,1,near?skin:rose);line(k[0]+dir,k[1]-1,b[0],b[1]-1,near?pale:skin)
 oval(...b,1,1,near?pale:skin);p(b[0]+dir,b[1]+1,rose)
 limb(a,k,3,2,sleeve);oval(...a,3,3,sleeve)
 let u=[R(lerp(a[0],k[0],.78)),R(lerp(a[1],k[1],.78))]
 limb([a[0]+dir*2,a[1]-2],[u[0]+dir,u[1]-1],1,1,light)
 limb(u,k,3,3,near?0xffca81:0xd68a51);line(k[0]-dir*2,k[1],k[0]+dir*2,k[1],0xaf553c)
 if(near&&(['phone','lightOut','sip','wash','brush','dry','eat','wipe'].includes(S.k)||S.nod>.18||S.think>.25||S.attention>.35)){
  limb(k,b,2.5,1.8,rg);oval(...k,2,2,rg);oval(...b,2,2,rg)
  limb(k,b,1.55,1.1,skin);oval(...k,1,1,rose);oval(...b,1,1,pale)
  line(k[0]+dir,k[1]-1,b[0]+dir,b[1]-1,pale)
 }
}
function shirt(a,b,d,back){
 let [x,y]=a,[u,v]=b
 limb(a,b,7,6,plum);oval(x,y,7,5,plum);oval(u,v,6,5,plum);
 limb(a,b,6,5,0xd77a43);oval(x,y,6,4,0xce7042);oval(u,v,5,4,0xec9b52);
 poly(0xf3aa59,x-5*d,y+1,u-4*d,v-1,u+3*d,v-3,u+6*d,v+4,x+4*d,y-3,x-1*d,y-2)
 path(0xffda7e,u+3*d,v-3,u+6*d,v+2,u+5*d,v+6,x+5*d,y-4)
 path(0xbc593a,u-4*d,v+4,x-4*d,y-4,x+d,y-1,x-5*d,y+1)
 path(0xffc96f,x-5*d,y+2,x+2*d,y,x+5*d,y+1)
 box(x-6,y+3,12,2,0xa44b37);box(x-5,y+3,9,1,0xe1864f)
 if(!back){line(u+4*d,v+1,x+4*d,y-2,0xae583d);p(u+d*4,v+4,cream);p(x+4*d,y-5,cream)}
 // 短围巾
 box(u-3,v-7,6,6,shad);box(u-1,v-6,3,5,skin);
 path(0xa3212b,u-d*5,v-2,u,v,u+5*d,v-1,u+3*d,v+2,u-3*d,v-1)
 line(u-4*d,v-3,u+2*d,v,0xf0512b)
 if(!back){path(0xbb2a2b,u+2*d,v+1,u+2*d,v+5,u+4*d,v+7);line(u+3*d,v+2,u+3*d,v+5,0xe84029)}
}
// 每个支撑期只读同一个着地点。摆动脚是唯一可以前进的脚。
function walkFoot(S,j){
 const sh=S.sh,dist=abs(sh.x-sh.from),count=2*max(1,R(dist/28));
 const step=min(S.step*2,count-1e-8),k=floor(step),swing=k%2===j;
 function mark(i){
  if(i<0)return sh.from+sh.d*(i===-2?-4:4)
  if(i>=count-2)return sh.x+sh.d*(i===count-2?-4:4)
  return sh.from+sh.d*R((i+1.5)*dist/count)
 }
 if(!swing)return [mark(k-1),135]
 const p=ramp(step-k,.025,.975);
 return [R(lerp(mark(k-2),mark(k),p)),135-R((sh.carry?3.8:5)*sin(PI*p))]
}
function body(S,t){
 let {x,dir:d,sit,bed,lean,down,step,stride}=S;
 const phase=step*TAU,walk=stride,breath=sin(t*2.8)*.55*(1-walk),bob=R(.93*walk*cos(phase*2)+breath)
 let pelvis=[x,111+R(sit*5+bed*2+walk*.75*cos(phase*2))],chest=[x+d*R(lean*9+walk*2),pelvis[1]-18+R(abs(lean)*3)+bob];
 if(S.lie>0){
  let v=S.lie
  pelvis=[R(lerp(x,35,v)),R(lerp(pelvis[1],104,v))];
  chest=[R(lerp(chest[0],25,v)),R(lerp(chest[1],100,v)-4*sin(v*PI))]
 }
 let hx=chest[0]+d*R(lean*3+down*2+1),hy=chest[1]-11+R(2*down);
 if(S.lie>0){hx=R(lerp(hx,16,S.lie));hy=R(lerp(hy,96,S.lie))+(S.lie>.98&&sin(t*1.49)>.78?1:0)}
 S.face=[hx,hy];S.trail=stride;S.feet=[];
 let limbs=[];
 for(let j=0;j<=1;j++){
 let sign=j?1:-1
 let foot=S.k==='walk'?walkFoot(S,j):[R(x+d*lerp(sign*4,13+sign*3,sit)),R(135-sit*(j?0:1))]
 if(S.k==='turn'){
 const p=j?ramp(S.u,.02,.52):ramp(S.u,.48,.98)
 foot=[x+R(S.sh.d*sign*4*(1-2*p)),135-R(3*sin(p*PI))]
 }
 let a=[pelvis[0]+sign*2*d,pelvis[1]+1],k=joint(a,foot,11.7,11.7,-d);
 k[0]=R(lerp(x+d*(sign*3+1),k[0],walk));
 if(sit>.01){k=[R(lerp(k[0],x+d*(13+sign*2),sit)),R(lerp(k[1],pelvis[1]+2,sit))]}
 if(S.lie>0){
 let v=S.lie;
 foot=[R(lerp(foot[0],58,v)),R(lerp(foot[1],103,v)-sin(PI*v)*5)]
 k=[R(lerp(k[0],49,v)),R(lerp(k[1],103,v)-sin(PI*v)*9)]
 }
 S.feet.push(foot);leg(a,foot,k,d,j);
 const shoulder=[chest[0]+(j?-1:2)*d,chest[1]];
 let hand=[shoulder[0]+d*R(1+sign+walk*(-sign*8*cos(phase)-2)),shoulder[1]+R(19-2*walk)];
 if(S.k==='turn')hand=pt(hand,[x+(j?-9:9),110],sin(PI*S.u));
 let targets=target(S,t,j,hand);limbs.push([shoulder,targets,d,j,S]);
 }
 oval(...pelvis,6,4,0x27334a);
 arm(...limbs[0]);shirt(pelvis,chest,d,S.look==='back');
 head(hx,hy,d,t,S);
 S.hands=limbs.map(l=>l[1]);arm(...limbs[1]);props(S,t,limbs);
}
function pt(a,b,f){return [R(lerp(a[0],b[0],f)),R(lerp(a[1],b[1],f))]}
function eating(S){let q=mod(S.a,3.22);return ramp(q,.42,1.23)*ramp(q,2.7,1.89)*ramp(S.b,0,.55)}
function drinking(S){let q=mod(S.a,4.4);return ramp(q,.65,1.62)*ramp(q,3.65,2.6)}
function target(S,t,j,base){
 const {k,a,b,u,dir:d,x,face:[hx,hy],sh,f,lie}=S;
 let q=sin(a*5+j),sw=cos(a*4.6),goal,amp=f;
 let rest=[x+d*(j?10:15),109+j*3],lap=[x+d*(j?10:14),116]
 base=pt(base,lap,S.sit)
 if(lie)return pt(base,[j?24:32,j?101:99],lie)
 let cargo=[x+R(13*d)+(j?-1:2)*d,103-j];
 if(sh.carry==='cup'||k==='sip'||k==='hold'||k==='takeCup'||k==='putCup'){
   let v=k==='sip'?drinking(S):0
   let m=k==='turn'?cos(u*PI)*sh.d:d
   let cup=pt([x+R(13*m),99],[hx+9*d,hy+7],v)
   if(k==='takeCup'||k==='putCup'){
    let r=k==='takeCup'?u:1-u
    let reach=ramp(r,.33,.98);cup=pt(sillCup,cup,reach);cup[1]-=R(4*sin(PI*reach))
   }
   S.cup=cup
   let h=[cup[0]+R((j?-3:2)*m),cup[1]+j];
   return pt(base,h,k==='takeCup'?ramp(u,0,.33):k==='putCup'?ramp(u,1,.67):1)
  }
 if(sh.carry){
  if(k==='turn'){cargo=[x+R(sh.d*((j?12:15)*cos(u*PI)+(j?-3:3)*sin(u*PI))),103-j]}
  return cargo
 }
 switch(k){
 case 'lightOut':goal=j?[53,87+R(3*ramp(a,.86,1.08)*ramp(a,1.45,1.08))]:[48,118];amp=ramp(a,.02,.91)*ramp(b,.1,.84);break;
 case 'pour':{
  const [fx,fy]=flaskPos(S);
  goal=j?[fx+3,fy-3]:[sillCup[0]+2,88]
  amp=ramp(a,0,.54)*ramp(b,0,.49);break
 }
 case 'stretch':goal=[x+(j?-9:6),87-R(6*ramp(a,1,2))];amp=ramp(a,.1,1.4)*ramp(b,.08,1.12);break;
 case 'wash':{let m=ramp(a,1.1,1.68)*ramp(b,.3,1)*(.5+.5*cos((a-2.2)*3.3));
 goal=pt([185+j,99],[hx+6+j,hy+4+R(q)],m);S.close=m>.53;break}
 case 'brush':goal=j?[hx+7+R(1.5*sin(15*a)),hy+5]:[183,98];break;
 case 'dry':goal=[hx+4+j,hy+R(2*sw)+1];break;
 case 'fridge':{
 let y=R(98+2*q);
 goal=pt(j?[228+R(S.cold*5),y]:[229+R(S.cold*7),95],cargo,ramp(b,j?1.7:1.2,j?.88:.13));amp=ramp(a,0,.66);break}
 case 'prep':{
 let c=S.h<12?0:R((.5+sin(a*10)*.5)*5);
 goal=pt(cargo,j?[204,97-c]:[201,98],ramp(a,0,.51));amp=ramp(b,0,.42);break}
 case 'stir':goal=j?[211+R(3*sw),88+R(1.3*q)]:[203,95];break;
 case 'plate':goal=pt([210-j*2,94+R(q)],[x+13+(j?-1:2),103-j],ramp(u,.22,.82));amp=ramp(a,0,.38);break;
 case 'serve':
 case 'clear':goal=pt(cargo,[98+j*3,102],k==='serve'?ease(u):1-ease(u));amp=k==='serve'?ramp(b,0,.31):ramp(a,0,.25);break;
 case 'rinse':goal=pt(cargo,[183+(j?2:-2)+R(q*2),99+R(sw)],ramp(a,0,.58));amp=ramp(b,0,.51);break;
 case 'eat':goal=j?pt([99+R(q*2),98],[hx-6,hy+5],eating(S)):[97,103];break;
 case 'wipe':goal=j?[hx-5+R(q),hy+5]:[102,104];break;
 case 'write':{
 let row=mod(a,2.45),p=98+R(-2+5*ramp(row,0,1.99)*ramp(row,2.45,2.05)+.74*sin(a*17))
 goal=j?pt([p,102+R(sin(a*13))],[hx-5,hy+6],S.think):[96,104];break
 }
 case 'watch':goal=j?pt(lap,[hx-4,hy+7],S.attention):lap;break;
 case 'read':goal=[j?102:96,96+R(sin(a*1.6))];break;
 case 'doze':goal=j?pt([98,103],[hx-2,hy+5],S.nod):[99,103];break;
 case 'remote':case 'remoteOff':goal=j?[99,101]:rest;break;
 
 case 'phone':goal=j?[hx+3,hy+2]:[x-6,103+R(sin(a)*2)];break;
 case 'signal':goal=j?[x-13,85]:[x-12,90];amp=ramp(a,.6,1.85)*ramp(b,.1,1);break;
 }
 if(!goal)return base
 return pt(base,goal,amp)
}
function bowl(x,y,level){
 box(x-5,y-4,11,2,ink);box(x-4,y-2,9,2,0x275575);box(x-3,y,7,1,ink);box(x-4,y-3,9,1,0xfed8ac);box(x-3,y-2,6,1,0x7fa19b);box(x-2,y-1,3,1,cream)
 if(level>0){box(x-4,y-4,9,1,0xe99c45);box(x-3,y-5,6,1,0xfedc95);if(level>.43){box(x-2,y-6,5,1,0xffe6ad);p(x-1,y-6,0xb54727);p(x+2,y-5,fern)}}
}
function props(S,t,limbs){
 let {x,dir:d,a,b,u,sh,k,f}=S,[hx,hy]=S.face,[m,n]=limbs[1][1];
 let carry=sh.carry;
 if(S.cup){
  cupAt(...S.cup);S.mug=[S.cup[0],S.cup[1]-4];box(m-1,n-1,2,2,skin);p(m,n-1,pale);return
 }
 if(k==='pour'){
  const [fx,fy]=flaskPos(S)
  flask(fx,fy,S.pour)
  if(S.pour>.72){
   let y=fy-4,mx=sillCup[0]
   path(0x98532c,fx+4,y,mx,y+1,mx,84);p(mx,y+2+floor(mod(a*18,3)),0xffd389)
   p(mx-1,84,0xdb9b43)
  }
  if(a>1.65)S.mug=[sillCup[0],83]
  cupAt(...sillCup);if(S.f>.6){box(m-2,n,4,1,skin);p(m-2,n,pale)}
  return
 }
 if(carry==='veg'||k==='fridge'&&b<1.98){
   let cx=carry?(k==='turn'?x+R(sh.d*13*cos(PI*u)):x+d*13):m,cy=carry?102:n;
   ingredient(cx,cy,S.h<12);return;
 }
 if(k==='prep'){
   let r=ramp(u,0,.15)
   let ax=R(lerp(206,201,r)),ay=R(lerp(102,98,r));
   box(197,100,11,1,0xe39b57)
   if(S.h<12)ingredient(ax,ay,true);else{
   box(199,98,6,2,0xfc6f21);for(let j=0;j<floor(5*u);j++){box(204+j,98-j%2,1,2,gold);p(204+j,97-j%2,0xef692a)}
   if(u<.9){box(m-4,n-1,6,2,0x98c3bc);box(m-4,n+1,6,1,cream);box(m+1,n-1,4,2,wood)}
   }
   return
 }
 if(carry||['serve','clear','plate','rinse'].includes(k)){
 let by=104,bx=x+d*13;
 if(k==='turn')bx=x+R(sh.d*13*cos(PI*u));
 if(k==='plate'){bx=206;by=R(lerp(98,104,ramp(u,.32,.88)));if(a<.28)return}
 if(k==='serve'||k==='clear')bx=R(lerp(103,99,k==='serve'?ease(u):1-ease(u)));
 if(k==='rinse'){if(b<.55)return;bx=183+R(sin(5*a));by=104-R(2*ramp(a,0,.57))}
 bowl(bx,by,carry==='empty'||k==='clear'||k==='rinse'?0:1);box(bx-3,by,3,1,skin);
 S.bowl=[bx,by]
 }
 if(f<=.25)return;
 switch(k){
 case 'brush':line(m-2,n,m+5,n,0x96d8c9);box(m-2,n-1,3,1,cream);break;
 case 'dry':case 'wipe':box(m-2,n-2,5,5,0xffeac7);box(m,n+3,3,2,0xabaaa1);break;
 case 'stir':line(m+1,n-4,212+R(cos(a*4.6)*3),96,wood);line(m+1,n-4,m,n,gold);p(m,n,pale);break;
 case 'eat':{let v=eating(S);line(m+3,n-3,m-2,n+R(3-v*3),plum);line(m+5,n-2,m-1,n+R(3-v*3),wood);p(m,n,skin);if(v>.27&&v<.91&&mod(a,3.22)<1.3)box(m-3,n+1,2,2,cream);break}
 case 'write':{
 let offset=R(S.think*5)
 line(m+1-offset,n-5,m-2+R(offset*.5),n+1,ink)
 p(m+1-offset,n-5,0xf65728);p(m,n,pale)
 break
 }
 case 'read':box(m-8,n-7,8,10,0x7e4342);box(m-8,n-7,7,9,0xffd69a);box(m-6,n-5,4,1,wood);box(m-6,n-3,3,1,wood);p(m-2,n,0xdd3c2c);break;
 case 'remote':case 'remoteOff':box(m-3,n-2,6,2,ink);p(m-2,n-2,0xee3525);break;
 
 case 'phone':box(m-1,n-4,4,9,ink);box(m,n-3,2,3,0x557476);p(m+1,n-3,0x9ae2cc);box(m,n+1,3,2,skin);break;
 case 'signal':box(m-4,n-2,7,4,ink);box(m-4,n-2,2,4,S.flash?cream:0xad6250);box(m-1,n,3,1,skin);break;
 }
}

function cupAt(x,y){
 box(x-3,y-3,7,7,ink);box(x-2,y-2,5,5,0x207474);box(x-2,y-3,5,1,0xffdf9e);
 box(x-2,y-2,1,4,0x74bbb1);box(x+3,y-2,2,1,0x338484);box(x+4,y-2,1,4,0x338484);box(x+3,y+1,2,1,0x338484);p(x,y,0xffe28d)
}
function ingredient(x,y,milk){
 if(milk){box(x-2,y-6,5,8,cream);box(x-2,y-2,5,3,0x628e97);box(x-1,y-7,3,2,0x9accc2)}
 else{line(x-3,y,x+3,y-2,0xfa8032);line(x-2,y+1,x+3,y-1,0xe65321);line(x+3,y-2,x+5,y-4,leaf);box(x+3,y-2,4,1,fern)}
}

// 保温壶只有三个方向，每个方向在同一个格网上另画。
function flaskPos(S){
 let lift=ramp(S.a,.54,1.24)*ramp(S.b,.51,1.09);
 return [sillFlask[0]+R(2*lift),sillFlask[1]-R(10*lift)]
}
function flask(x,y,pour=0){
 if(pour<.3){
  box(x-3,y-9,7,10,ink);box(x-2,y-8,5,8,0xbf4234)
  box(x-2,y-7,1,6,0xff9252);box(x-2,y-3,5,1,gold);box(x-3,y-9,7,2,0xe59358)
  box(x-1,y-11,3,2,ink);box(x+3,y-8,2,6,plum);box(x+3,y-7,1,4,0x6a4042);p(x-2,y-9,cream)
 }else{
  let h=pour<.68?3:0;
  poly(ink,x-5,y-6+h,x+3,y-7-h,x+5,y-1-h,x-4,y+h)
  poly(0xc64437,x-4,y-5+h,x+2,y-6-h,x+3,y-2-h,x-4,y-1+h)
  line(x-4,y-5+h,x+1,y-6-h,0xff9051)
  line(x+3,y-7-h,x+4,y-2-h,gold);box(x+4,y-5-h,2,2,ink)
  line(x-4,y-4+h,x-4,y-2+h,gold)
 }
}
