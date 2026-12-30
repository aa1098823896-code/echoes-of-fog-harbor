function develop(i){
 if(developed[i])return developed[i]
 let q=sitFor(i)
 studioLight(i,q.film,q.d)
 q.paper=frame.slice()
 backHair(q)
 jacket(q)
 planes(q)
 const thin=['稀','秃','疏'].includes(q.style)
 if(thin)frontHair(q)
 bridge(q)
 eyes(q)
 mouth(q)
 if(!thin)frontHair(q)
 spectacles(q)
 headwear(q)
 signature(q)
 return developed[i]=frame.slice()
}
// 现场仅共用人物设定与颜色，不能读取或缩放肖像的像素。
const clothNotes=[]
develop.notes=i=>{
 if(!clothNotes[i]){
  const {P,F,L,O,A,B,...details}=sitFor(i)
  clothNotes[i]=Object.freeze(details)
 }
 return clothNotes[i]
}
return develop
