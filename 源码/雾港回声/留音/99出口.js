function draw(i,t){
 const save=clip,k=seed
 try{
  windowTo(0,0,480,172)
  box(0,0,480,172,K)
  seed=971*(i+1)
  paintings[i](t)
 }finally{clip=save;seed=k}
}
return {draw,count:()=>paintings.filter(Boolean).length}
