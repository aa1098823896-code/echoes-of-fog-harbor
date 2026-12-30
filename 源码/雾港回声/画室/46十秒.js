// 取现有路线里的停留，不改证据时间、脚步或通话。以游戏分钟为单位，一班可有数次。
// 主镜头、两个小窗和名片背面的旧带共用时间表。来客、遮帘和代班仍由 probe 处理。
const tenSecondCache=new Map()
const quietStations=[0,1,2,0, 2,0,3,0, 0,2,0,0, 2,1,0,0, 1,1,0,0, 2,0,2,2, 2,2,0,0, 1,2,1,2, 1,1,1,2, 2,1,2,2, 1,1,1,1, 2,2,1,1]
// 这些位置前有玻璃橱、锅或送纸架。每个镜头采用真实路线里能看见手的停点。
const stageScreens={8:[111],10:[115],15:[138],17:[112,143],32:[109,153,167],34:[91,102,144],37:[79,115],40:[111,134],41:[157,73],42:[102,147,129],43:[175],45:[83,117,123],46:[142,89,107],47:[101,164]}
const lateHour=[0,0,0,0, 860,930,1060,880, 424,711,831,1184, 657,984,793,807, 565,625,949,1093, 1001,1216,953,991, 906,770,720,735, 477,657,972,1168, 1263,672,1052,926, 815,540,885,943, 701,749,907,844, 891,1020,1113,1172]
function habitBars(c,d){
 const key=c*100+d
 if(tenSecondCache.has(key))return tenSecondCache.get(key)
 let list=[]
 if(c<4){
  const bands=[[1056],[1058,1323],[446,521,1036,1119,1344],[539,964,1125,1169]][c]
  for(let m of bands){
   const get=u=>actorsHere(c,d,u).find(a=>a.i===c)
   const a=get(m),b=get(m+10)
   if(m>=startAt(d)&&m+10<endAt(d)&&a&&b&&!a.walk&&!b.walk&&a.x===b.x&&a.post===b.post&&!['carry','talk','call'].includes(a.post))list.push({a:m,x:a.x,dir:a.dir})
  }
 }else{
  const aim=sets[c].stations[quietStations[c]][0],path=workPath(c,d),events=FACTS.filter(z=>z.day===d&&z.cam===c)
  const candidates=path.filter(v=>(!stageScreens[c]||stageScreens[c].includes(v.x))&&!events.some(f=>v.a<f.end&&v.a+11>f.start)&&v.b-v.a>=13&&v.a>=startAt(d)&&v.a+11<endAt(d)&&v.pose!=='call'&&v.pose!=='seat'&&v.pose!=='type')
  const score=(v,t)=>Math.abs(v.a-t)+(v.x===aim?0:93)
  for(let t of [lateHour[c],502,761,1022,1216,1377]){
   const v=candidates.filter(v=>list.every(q=>Math.abs(q.a-v.a)>120)).sort((a,b)=>score(a,t)-score(b,t))[0]
   if(v&&Math.abs(v.a-t)<194)list.push({a:v.a,x:v.x,dir:v.dir})
  }
  list.sort((a,b)=>a.a-b.a)
 }
 tenSecondCache.set(key,list)
 return list
}
function naturalCast(c,d,m){
 const cast=c<4?actorsHere(c,d,m):residentsAt(c,d,m)
 if(!cast.length||c===0)return cast
 if(c<4){const resident=cast.find(q=>q.i===c);if(resident)headOnOldRoute(c,d,resident)}
 const slot=habitBars(c,d).find(q=>m>=q.a-(c<4?.48:0)&&m<q.a+10.65)
 if(!slot)return cast
 const a=cast.find(q=>q.i===(c<4?c:c+2)),u=m-slot.a
 if(!a||a.walk||a.wire||a.localLine||a.x!==slot.x||a.dir!==slot.dir)return cast
 if(u>=10||u<0){a.blend*=u<0?ramp(u,0,-.48):ramp(u,10,10.65);return cast}
 a.habit=watchHands(c,u)
 a.post='habit';a.turn=false;a.sit=[18,40,47].includes(c)?sat(a.habit.crouch/11):0;a.blend=min(ramp(u,0,.54),ramp(u,10,9.5))
 return cast
}
function watchHands(c,u){
 const phase=(a,b)=>ramp(u,a,b)
 const on=(a,b,t=.6)=>phase(a,a+t)*phase(b,b-t)
 const f=on(.25,9.7,.9),s=sin(u*3.6),j=cos(u*2.4),z=on(2,8.4)
 let near=[13,10],far=[12,13],lean=1,bow=0,crouch=0,look=false,eyes=false
 // 每个动作的两手相对肩线落点。近手最后画，另一只先托住物件。
 switch(c){
  case 1:near=[11,8-14*z];far=[14,7-6*z];lean=2;look=true;break
  case 2:near=[13+4*s,7];far=[14,8];look=true;break
  case 3:near=[19,15-8*z];far=[13,9-8*z];look=u<4||u>7;bow=2*on(6,8);break
  case 4:near=[15,14-20*z+j];far=[11,8+4*s];lean=4*(1-z);look=!z;break
  case 5:{
   let t=on(3.4,8.3,.84)
   near=[15-18*t,10-20*t+2*s];far=[13,8+3*j];lean=2-4*t;bow=3*t;eyes=t>.65;break
  }
  case 6:near=[14-14*z,8-17*z];far=[14,9+4*s];bow=2*z;eyes=z>.7;break
  case 7:near=[12+5*sin(u*2.5),10-6*z+j];far=[14,12-7*z];lean=4;look=true;break
  case 8:near=[13,13+5*z];far=[3,16];lean=3+5*z;bow=8*z;crouch=8*z;look=true;break
  case 9:{
   let k=on(2.3,4.9)||on(5.4,8,.8)
   near=[15-6*k,7-12*k];far=[13,12-6*z];lean=2;look=k<.25;eyes=k>.8;break
  }
  case 10:near=[13+3*z,11+6*z];far=[13,13+4*z];lean=3+6*z;crouch=10*z;bow=6*z;look=true;break
  case 11:near=[13+4*j,6+3*sin(u*5)];far=[12,13];lean=4;look=true;break
  case 12:near=[11+2*z,11-9*z];far=[12,10-5*z];look=true;bow=2*on(4,6);break
  case 13:near=[14-22*z,9-18*z];far=[10+4*s,9];bow=3*z;eyes=z>.7;break
  case 14:near=[14,1-8*on(2,4)+4*on(4,5.8)-6*on(6,7.5)];far=[14,8];look=true;bow=on(5,8)*3;break
  case 15:{let h=on(2,8,1.9);near=[4+9*h,2+2*h];far=[5+7*h,5+2*h];lean=-1+6*h;bow=3*h;look=true;break}
  case 16:near=[12+3*s*(1-phase(4,5)),10-9*on(4,9,1)];far=[13,9-3*z];look=u<5;lean=3-4*phase(4,5);break
  case 17:near=[14-3*z,9-14*z+j];far=[13,11-13*z];look=u<3;eyes=z>.8;bow=3*z;break
  case 18:{
   let w=on(1,8,2),l=on(4.5,8.6,.9)
   near=[13+5*l,12-19*l];far=[12,12-13*l];crouch=12*w;lean=6*w-5*l;bow=4*w-5*l;look=u<5;break
  }
  case 19:near=[14+3*j,8+2*s];far=[12,12];look=true;bow=2*z;break
  case 20:near=[14+3*s,15+4*z];far=[2,13];lean=4+2*z;look=true;bow=5*z;break
  case 21:{
   let b=on(3,8,1.58)
   near=[12-2*b,12-6*abs(s)*(1-b)];far=[13,12];lean=b*10;bow=12*b;crouch=3*b;eyes=b>.75;look=b>.3;break
  }
  case 22:near=[16,-4*z+3*s];far=[13,3-7*z+4*j];look=true;bow=3*s;break
  case 23:near=[17+4*j,9+4*s];far=[14,12];look=true;lean=3;break
  case 24:near=[11,14-15*z];far=[12,13-9*z];look=u<4||u>7;bow=2*j;break
  case 25:near=[12+3*s,4+5*on(4,6)-10*on(1.6,3.4)];far=[13,10];lean=3;look=u>3;break
  case 26:near=[14+6*cos(u*2),8+6*sin(u*2)];far=[13,11];look=true;lean=3+s;break
  case 27:near=[13+3*s,5-7*z];far=[11,7];look=true;bow=2*j;break
  case 28:near=[12+4*sin(u*1.9),5+4*j];far=[12,11];look=true;lean=4;break
  case 29:near=[14+2*s,11-11*z+j];far=[13,12-10*z+j];eyes=z>.8;bow=3*z;break
  case 30:near=[13-12*z,9-18*z];far=[12,5+j];bow=2*z+1;look=u>7;break
  case 31:near=[15,8-7*z];far=[12,11-7*z];look=true;lean=3;bow=1+sin(u*2);break
  case 32:near=[11,8-12*on(2,6.5)];far=[10,13];lean=3-5*phase(6,7);eyes=u>6;bow=3*on(6,9);break
  case 33:near=[12+6*z,4-9*z];far=[8,13];look=u>8;break
  case 34:near=[15,10-10*z];far=[9-1*z,10-20*on(5.6,8.3)];lean=-3*on(5.4,8.7);break
  case 35:near=[11-12*on(2,4),8-18*on(2,4)+s];far=[12,10];look=u>4;bow=4*on(2,4);eyes=u>2&&u<4;break
  case 36:near=[15,8-15*z+s];far=[14,11];lean=2;eyes=z>.9;bow=1.5*j;break
  case 37:near=[14-8*z,11-11*z];far=[14,7-3*z];lean=3;look=true;break
  case 38:near=[17+3*s,10-8*z+3*j];far=[14,10];look=u<2;lean=2;break
  case 39:near=[14,12-8*z];far=[13,11-8*z];bow=2*j;look=true;break
  case 40:{
   let b=on(1.7,8.2,1.3)
   near=[11,14-3*b];far=[12,8];crouch=10*b;lean=2*b;bow=4*b;look=u<2;break
  }
  case 41:{
   let b=on(4,8.4,.92)
   near=[15+3*s-8*b,8-13*b+2*j];far=[13,12];lean=3+b;bow=b*(4+2*sin(11*u));eyes=b>.8;look=true;break
  }
  case 42:{
   let b=on(1,4.2,.64),h=on(5.1,8.8,.7)
   near=[8,18-32*b-24*h];far=[4,19];lean=-1;bow=on(7,8)*2;break
  }
  case 43:near=[13+5*s,5+4*j];far=[12,12];look=u<5;break
  case 44:near=[12-10*z,7-25*z];far=[12,12-16*z];lean=3*z;bow=3*z;eyes=z>.85;break
  case 45:near=[13,10-12*z];far=[12,11-8*z];lean=3*on(3,6);bow=3*on(3,6);eyes=u>4&&u<6;break
  case 46:{
   let h=on(2,8,.95),v=on(3,7,.88)
   near=[10+h*6,7-13*v];far=[12,13];lean=h*3;look=true;break
  }
  case 47:{
   let k=on(1,4.5,1),l=on(5.5,9,1)
   near=[12-10*k,11-20*k];far=[10-6*l,10-18*l];crouch=7*(k+l);lean=5*k-4*l;bow=2*k;break
  }
 }
 const rest=on(.76,9.3),k=on(.7,9.4,.4)
 const go=([x,y])=>[R(lerp(5,x,f)),R(lerp(18,y,f))]
 return {u,c,near:go(near),far:go(far),lean:R(lean*f),bow:R(bow*f),crouch:R(crouch*f),look,eyes,k,f,rest,s,j,z}
}
function habitWrist(a,sign,cx,cy,sx,sy){
 const [h,v]=sign>0?a.habit.near:a.habit.far
 return [sx+2*a.dir,sy+10,cx+h*a.dir,cy+v]
}
