if(insetPlaces.length!==ROOM.length||insetPlaces.filter(Boolean).length!==48)throw Error('未齐的小窗画稿')
function phonePreview(c){
 const old=board
 const img=new Uint32Array(N)
 board=img;wallPhone(c);board=old
 return {pixels:img,kind:housings[c][0]}
}
function propPreview(sprite,x,y){drawThing({sprite,x,y},1,0,0);return frame}
function castStudy(c,angle=2,t=7.3,pose='still',extra=null){
 const i=stillProfile(c),prev=board,stamp=new Uint32Array(N)
 const a={x:113,y:124,t,i,dir:angle<0?-1:1,turn:angle===0,post:pose,step:0,blend:1,sit:0,lookAngle:angle,person:c,...extra}
 board=stamp
 try{human(a);return {pixels:stamp,...a.joints,angle:a.facing}}finally{board=prev}
}
return {glanceOf,castStudy,proofStudy:floorThings.study,habitBars,liveLine,phonePreview,callPost,recollect,pledgeObject,profiles,familyMember,drawCamera,remnants,propPreview,stagePlan,preview,probe,dayCast,propsFor,face:i=>passport(i),stillProfile,suits,heights}
