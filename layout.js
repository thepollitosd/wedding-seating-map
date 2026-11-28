/* Diagram units are approximate; these clearances describe the prototype model. */
(function(root){
const tables=[{id:1,x:2.7,z:2.8,w:2.7,d:1.35},{id:2,x:7,z:2.8,w:2.7,d:1.35},{id:3,x:5.4,z:6.4,w:5.3,d:1.35},{id:4,x:1.5,z:10.4,w:2.7,d:1.35},{id:5,x:7.5,z:10.4,w:5.3,d:1.35},{id:6,x:13.5,z:10.4,w:2.4,d:1.35},{id:7,x:15.9,z:10.4,w:2.4,d:1.35}];
const sides={1:[4,4,2,2],2:[4,4,0,1],3:[8,8,2,1],4:[4,4,1,1],5:[8,8,2,2],6:[4,4,2,0],7:[4,4,0,2]},entrance={x:2.7,z:-2.2},lawnEntry={x:4.8,z:1.2},hedge={x:2.7,z:0,w:4.8,d:1},arrivalPath=[[2.7,-2.2],[6,-2.2],[6,1.2],[4.8,1.2]];
const chairs=[];for(const t of tables){let seat=0;sides[t.id].forEach((n,side)=>{for(let i=0;i<n;i++){const a=(i+.5)/n-.5;const nx=[0,0,-1,1][side],nz=[-1,1,0,0][side];chairs.push({table:t.id,seat:++seat,x:t.x+(side<2?a*(t.w-.2):nx*(t.w/2+.34)),z:t.z+(side<2?nz*(t.d/2+.34):a*(t.d-.2)),angle:[Math.PI,0,-Math.PI/2,Math.PI/2][side],nx,nz})}})}
const obstacles=[hedge,...tables.map(t=>({x:t.x,z:t.z,w:t.w,d:t.d})),...chairs.map(c=>({x:c.x,z:c.z,w:.37,d:.37}))];
function blocked(x,z,padding=.26){return obstacles.some(o=>Math.abs(x-o.x)<o.w/2+padding&&Math.abs(z-o.z)<o.d/2+padding)}
function route(table,seat){const t=tables.find(t=>t.id===table);if(!t)return[];const c=chairs.find(c=>c.table===table&&c.seat===seat);const target=c?{x:c.x+c.nx*.65,z:c.z+c.nz*.65}:{x:t.x,z:t.z-t.d/2-1.3};
 const step=.15,min=-3,maxX=19,maxZ=14,nx=Math.round((maxX-min)/step)+1,nz=Math.round((maxZ-min)/step)+1;
 const pos=(x,z)=>[min+x*step,min+z*step],index=(x,z)=>z*nx+x;
 function closest(p){const cx=Math.round((p.x-min)/step),cz=Math.round((p.z-min)/step);let best=null,d=Infinity;for(let dz=-4;dz<=4;dz++)for(let dx=-4;dx<=4;dx++){const x=cx+dx,z=cz+dz;if(x<0||z<0||x>=nx||z>=nz)continue;const [px,pz]=pos(x,z),dist=(px-p.x)**2+(pz-p.z)**2;if(dist<d&&!blocked(px,pz)){best=[x,z];d=dist}}return best}
 const start=closest(lawnEntry),goal=closest(target);if(!start||!goal)return[];
 const queue=[start],came=new Map(),seen=new Set([index(...start)]);let head=0,found=false;
 while(head<queue.length){const [x,z]=queue[head++];if(x===goal[0]&&z===goal[1]){found=true;break}for(const [dx,dz]of [[1,0],[0,1],[-1,0],[0,-1]]){const xx=x+dx,zz=z+dz,k=index(xx,zz);if(xx<0||zz<0||xx>=nx||zz>=nz||seen.has(k))continue;const [px,pz]=pos(xx,zz);if(blocked(px,pz))continue;seen.add(k);came.set(k,[x,z]);queue.push([xx,zz])}}
 if(!found)return[];let cell=goal,points=[];while(cell){points.push(pos(...cell));cell=came.get(index(...cell))}points.reverse();points=[...arrivalPath,...points];
 // Simplify only straight runs, retaining obstacle-safe grid corridors.
 return points.filter((p,i)=>i===0||i===points.length-1||Math.abs((p[0]-points[i-1][0])*(points[i+1][1]-p[1])-(p[1]-points[i-1][1])*(points[i+1][0]-p[0]))>1e-8);
}
// Exact segment/expanded-rectangle intersection, used for every smoothing chord.
function clearSegment(a,b,padding=.26){return !obstacles.some(o=>{
 let lo=0,hi=1;
 for(const [axis,size]of [[0,'w'],[1,'d']]){
  const center=axis===0?o.x:o.z,min=center-o[size]/2-padding,max=center+o[size]/2+padding,d=b[axis]-a[axis];
  if(Math.abs(d)<1e-10){if(a[axis]<=min||a[axis]>=max)return false;continue}
  let t0=(min-a[axis])/d,t1=(max-a[axis])/d;if(t0>t1)[t0,t1]=[t1,t0];lo=Math.max(lo,t0);hi=Math.min(hi,t1);if(lo>=hi)return false;
 }return lo<hi;
})}
function smoothRoute(table,seat){const raw=route(table,seat);if(raw.length<3)return raw;
 // Remove grid stair steps only when the shortcut preserves furniture clearance.
 const points=[raw[0]];let i=0;while(i<raw.length-1){let next=i+1;for(let j=raw.length-1;j>i+1;j--)if(clearSegment(raw[i],raw[j],.29)){next=j;break}points.push(raw[next]);i=next}
 const result=[points[0]];const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
 for(let k=1;k<points.length-1;k++){
  const a=points[k-1],b=points[k],c=points[k+1],l1=Math.hypot(b[0]-a[0],b[1]-a[1]),l2=Math.hypot(c[0]-b[0],c[1]-b[1]);let radius=Math.min(.75,l1*.42,l2*.42),curve=null;
  // Quadratic Bézier fillets shrink locally rather than overshooting furniture.
  while(radius>.003){const start=mix(b,a,radius/l1),end=mix(b,c,radius/l2),samples=[];const steps=Math.max(12,Math.ceil(radius*2/.025));for(let n=0;n<=steps;n++){const t=n/steps;samples.push(mix(mix(start,b,t),mix(b,end,t),t))}
   const candidate=[result[result.length-1],...samples];if(candidate.slice(1).every((p,n)=>clearSegment(candidate[n],p))){curve=samples;break}radius*=.5;
  }
  if(curve)result.push(...curve);else result.push(b);
 }
 result.push(points[points.length-1]);return result;
}
const api={tables,chairs,sides,entrance,lawnEntry,hedge,arrivalPath,obstacles,blocked,route,clearSegment,smoothRoute};if(typeof module!=='undefined')module.exports=api;else root.GardenLayout=api;
})(typeof window!=='undefined'?window:globalThis);
