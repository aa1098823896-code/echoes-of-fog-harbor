let register=0
let proofKey='',drySheet=null
function negative(d,m){
 let key=d+'-'+floor(m)
 if(proofKey===key)return
 seed=19860903;windowTo();board=frame
 canvasLight(d,floor(m))
 skyAndBank()
 streetPlan()
 docks()
 wardFronts()
 register=seed
 lightWash()
 proofKey=key;drySheet=frame.slice()
}
function view(d,m,t){
 negative(d,m)
 board=frame;frame.set(drySheet);seed=10983
 life(t);return frame
}
return {pins,view,register:()=>register}

