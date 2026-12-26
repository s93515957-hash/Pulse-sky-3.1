export type Pt={a:number;o:number;t:number;acc:number;g:number};
export type Track={pts:Pt[];dist:number;moving:number;splits:number[];seg:number;lastT:number;anchorT:number};
export const empty=():Track=>({pts:[],dist:0,moving:0,splits:[],seg:0,lastT:0,anchorT:0});
export const MAX={run:12,walk:4,cycle:25,hike:4};
export function metres(p:Pt,q:Pt){
  const r=Math.PI/180,h=Math.sin((q.a-p.a)*r/2)**2+Math.cos(p.a*r)*Math.cos(q.a*r)*Math.sin((q.o-p.o)*r/2)**2;
  return 12742000*Math.asin(Math.sqrt(h));
}
export function add(k:Track,p:Pt,max:number):Track{
  if(p.acc>30||(k.lastT&&p.t<=k.lastT))return k;
  const prev=k.pts[k.pts.length-1];
  if(!prev||!k.lastT||p.t-k.lastT>15000){
    const seg=k.seg+1;
    return {...k,seg,lastT:p.t,anchorT:p.t,pts:[...k.pts,{...p,g:seg}]};
  }
  const d=metres(prev,p),dt=(p.t-k.anchorT)/1000;
  if(d<Math.max(3,p.acc/2))return {...k,lastT:p.t,anchorT:dt>10?p.t:k.anchorT};
  if(d/dt>max)return k;
  const dist=k.dist+d,moving=k.moving+dt,splits=[...k.splits];
  while(dist>=(splits.length+1)*1000)splits.push(moving);
  return {...k,dist,moving,splits,lastT:p.t,anchorT:p.t,pts:[...k.pts,{...p,g:k.seg}]};
}
export function currentPace(k:Track,now:number){
  const w=k.pts.filter(p=>p.g===k.seg&&now-p.t<=30000);
  let d=0;for(let i=1;i<w.length;i++)d+=metres(w[i-1],w[i]);
  return d<20?0:(w[w.length-1].t-w[0].t)/1000/d*1000;
}
export const clock=(s:number)=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
