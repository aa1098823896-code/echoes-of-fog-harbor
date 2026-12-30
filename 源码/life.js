// 演出时间以秒计，日历用分段锚点压缩。所有段落均可从任意位置重建。
const shots=[],marks=[],anchors=[];
let cursor=0,px=43,facing=1;
function chapter(name,h){marks.push({name,t:cursor,h});clockAt(h)}
function clockAt(h){anchors.push([cursor,h])}
function act(key,duration,info={}){
 shots.push({t:cursor,duration,key,from:px,x:px,d:facing,...info})
 cursor+=duration
}
function turn(d,carry=''){if(facing!=d){act('turn',.48,{next:d,carry});facing=d}}
function walk(x,carry=''){
 if(px===x)return
 let d=Math.sign(x-px);turn(d,carry)
 let duration=abs(x-px)/33+.42;
 act('walk',duration,{x,carry});px=x
}
function seat(action,duration){act(action,duration,{seated:1})}
function meal(supper=false){
 walk(193,'veg');turn(1,'veg');act('prep',supper?8:3);act('stir',supper?11:6);act('plate',2);act('turn',.61,{next:-1,carry:'full'});facing=-1;
 walk(116,'full');act('serve',1.6);act('sit',1.3);seat('eat',13);seat('wipe',2.6);
 act('rise',1.2);act('clear',1.3);act('turn',.61,{next:1,carry:'empty'});facing=1;walk(169,'empty');act('rinse',4.8);act('dry',2.2)
}
chapter('潮声',0);act('sleep',11);
chapter('起床',6.25);act('wake',3.7);act('stretch',4.5);act('stand',1.2)
walk(169);act('wash',6.8);act('brush',5.5);act('dry',2.6)
chapter('早餐',7.4);walk(214);act('fridge',4.3);meal()
chapter('写信',9.1);walk(116);act('sit',1.25);seat('write',17);seat('read',7);seat('write',8);
chapter('阵雨',12.3);act('rise',1.2);walk(140);turn(-1);act('gaze',7);act('phone',11);act('gaze',3)
chapter('午后',15.35);walk(116);act('sit',1.2);seat('read',8);seat('doze',10);act('rise',1.3)
chapter('暮色',17.3);act('pour',4.2);act('takeCup',1.36);walk(141,'cup');turn(-1,'cup');act('sip',8.5);act('hold',3);walk(116,'cup');act('putCup',1.36);
chapter('晚饭',18);walk(214);act('fridge',4.6);meal(true)
chapter('电视',20.16);walk(116);act('sit',1.2);seat('remote',2);seat('watch',14);seat('remoteOff',1.5)
chapter('夜班',22.42);seat('read',5);act('rise',1.1);walk(144);turn(-1);act('signal',14);act('gaze',3)
chapter('熄灯',23.25);walk(43);turn(1);act('perch',1.1);act('lightOut',2.2);act('settle',4.1);act('sleep',6);clockAt(24)
const duration=cursor;
const lightsOff=shots.find(s=>s.key==='lightOut').t+1.08;
function hourAt(t){
 let k=anchors.findIndex(e=>e[0]>t);if(k<0)return 24;
 let [a,h]=anchors[k-1],[b,g]=anchors[k]
 return lerp(h,g,(t-a)/(b-a))
}
function locate(t){return shots.find(e=>e.t+e.duration>t)||shots.at(-1)}
function state(t){
 if(t<0||t>=duration)t=mod(t,duration)
 const sh=locate(t),k=sh.key,a=t-sh.t,b=sh.duration-a,u=a/sh.duration,h=hourAt(t);
 let x=sh.x,dir=sh.d,step=0,stride=0,look='',sit=sh.seated||0,lean=0,down=0,bed=0,lie=0,close=false,speak=false;
 let f=ramp(a,0,.64)*ramp(b,0,.64),s=sin(a*2.67);
 const phase=(a0,a1,b0,b1)=>ramp(a,a0,a1)*ramp(a,b1,b0);
 const think=k==='write'&&sh.duration>10?phase(5.1,6.05,7.67,8.55):0;
 const attention=k==='watch'?phase(4.12,5.51,9.3,11.23):0;
 const nod=k==='doze'?phase(.17,2.79,8.1,8.92):0;
 const has=(...ls)=>ls.includes(k);
 if(k==='turn'){
 dir=u<.5?dir:sh.next;if(u>.17&&u<.84)look='front';
 }
 if(k==='walk'){
 let dist=abs(x-sh.from),travel=(a<.42?a*a/.84:b<.42?sh.duration-.42-b*b/.84:a-.21)*33;
 travel=max(0,min(dist,travel));x=sh.from+dir*R(travel);// 步数为偶数，最后两次落足直接进入停步姿势。
 step=travel/dist*max(1,R(dist/28));stride=ramp(a,0,.36)*ramp(b,0,.36);
 lean=.071*stride
 }
 if(has('wake','sleep','settle','stretch','stand','perch','lightOut')){
 bed=k==='stand'?1-ease(u):k==='perch'?ease(u):1;
 sit=bed;lie=k==='sleep'?1:k==='wake'?1-ramp(u,.12,.92):k==='settle'?ramp(u,.04,.91):0;
 close=lie>.64||k==='stretch'&&f>.5
 if(k==='stretch')lean=-.27*f
 }
 if(k==='sit'||k==='rise'){sit=ease(k==='sit'?u:1-u);lean=.4*sin(PI*u)}
 if(has('wash','rinse','brush','dry','fridge','stir','plate','serve','clear')){
 lean=f*({wash:.8,rinse:.56,brush:.36,dry:.22,fridge:.38,stir:.21,plate:.29,serve:.67,clear:.67}[k]+s*.055);down=f*.83
 }
 if(has('read','write','eat','wipe','doze','watch','remote','remoteOff')){
 
 lean=f*(k==='write'?.37+s*.055:k==='eat'?.3+.07*s:k==='watch'?-.16:.22)
 down=f*(k==='write'?.86:k==='watch'?.08:.52);
 close=k==='doze'&&((a>2.19&&a<8.36)||(a>1.24&&a<1.53))
 if(k==='write'){
  lean-=.4*think;down*=1-think;look=think>.89?'back':''
 }
 if(k==='doze'){
   lean=f*.16+nod*(.58+.08*sin(a*3.1));down=.12*f+.87*nod
   if(a>8.15){lean-=.16*phase(8.27,8.93,9.09,9.91);look=a>8.89&&a<9.55?'front':''}
 }
 if(k==='watch'){lean+=.48*attention;down+=.24*attention}
 }
 if(has('takeCup','putCup','prep')){down=f*.5;lean=.3*f}
 if(k==='pour'){lean=.32*f;down=.41*f}
 if(k==='lightOut'){lean=-.15*f;down=-.33*f}
 if(k==='sip'){let v=drinking({a});lean=-.14*v;close=v>.94&&mod(a,4.4)<2.38}
 if(k==='phone'){speak=s>-.3;look=(a>4&&a<5.8)?'front':'';lean=.07*s*f;down=(.4+.38*s)*f}
 if(k==='gaze'||k==='signal'||k==='hold'){look=f>.6?'back':'';lean=-.11*f}
 if(k==='signal'&&a>.19&&a<.88)look='front';
 let cold=k==='fridge'?ramp(a,.47,1.29)*ramp(b,.16,1.35):0;
 let tap=k==='wash'&&a>.6&&b>.65||k==='rinse'&&a>1&&b>.55;
 let fire=k==='stir'||k==='plate'&&a<.7;
 let tv=k==='watch'||k==='remote'&&a>.88||k==='remoteOff'&&a<.81;
 let lamp=h>18.36&&t<lightsOff,kit=h>=17.97&&h<20.2;
 let flash=k==='signal'&&[2.4,3.15,3.9,9,10.5].some((v,i)=>a>v&&a<v+(i>=3?.94:.32))
 let echo=k==='signal'&&[5.8,6.6,7.4,12,12.72].some(v=>a>v&&a<v+.35)
 const pour=k==='pour'?ramp(a,.92,1.54)*ramp(b,.85,1.51):0;
 return {t,h,k,a,b,u,f,pour,think,attention,nod,sh,x,dir,look,sit,lean,bed,lie,down,close,speak,step,stride,cold,tap,fire,tv,lamp,kit,flash,echo}
}
