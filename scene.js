/* Real WebGL geometry. Seat counts and table sides follow the supplied scan. */
try {
const scene=new THREE.Scene();scene.background=new THREE.Color('#f6f3ec');
const renderer=new THREE.WebGLRenderer({canvas:$('#garden'),antialias:true,alpha:false});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
const camera=new THREE.PerspectiveCamera(36,innerWidth/innerHeight,.1,150);
scene.add(new THREE.HemisphereLight(0xfffcf4,0xb9ad98,2.2));
const sun=new THREE.DirectionalLight(0xfffaf0,3);sun.position.set(-8,20,-6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:65});sun.shadow.normalBias=.025;sun.shadow.bias=-.0001;sun.shadow.radius=4;scene.add(sun);
const mat=(color,roughness=.85)=>new THREE.MeshStandardMaterial({color,roughness});
const ground=mat('#e2ddcb'),ivory=mat('#f6f3ec'),wood=mat('#b6a48b'),chairMat=mat('#ece3d3'),plant=mat('#b7b9a2'),path=mat('#d1b79d'),selectedMat=mat('#887257');
function cube(w,h,d,x,y,z,material,parent=scene){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh}
// A flat, feathered ground plane replaces the raised slab and enclosing walls.
const groundGeometry=new THREE.PlaneGeometry(28,21,1,1);groundGeometry.rotateX(-Math.PI/2);
const softGround=ground.clone();softGround.transparent=true;softGround.depthWrite=false;
softGround.onBeforeCompile=shader=>{
 shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vGardenPosition;').replace('#include <begin_vertex>','#include <begin_vertex>\nvGardenPosition=position;');
 shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vGardenPosition;').replace('#include <alphatest_fragment>',`#include <alphatest_fragment>
 float edgeX=1.0-smoothstep(11.0,13.95,abs(vGardenPosition.x));
 float edgeZ=1.0-smoothstep(7.6,10.45,abs(vGardenPosition.z));
 diffuseColor.a*=edgeX*edgeZ;`);
};
const groundMesh=new THREE.Mesh(groundGeometry,softGround);groundMesh.position.set(7.2,-.012,5.1);groundMesh.receiveShadow=true;scene.add(groundMesh);
// Arrival is marked without a fixed ground strip; selected routes guide around the hedge.
const hedge=GardenLayout.hedge;
// Airy leaf clusters: restrained detail, irregular silhouettes, muted garden colors.
const leafGeometry=new THREE.SphereGeometry(1,7,5);
const leafMaterials=['#9fa68b','#b2b79e','#bdc1a9'].map(c=>mat(c));
const stemMaterial=mat('#a2967e');
let plantSeed=29;function rand(){plantSeed=(plantSeed*1664525+1013904223)>>>0;return plantSeed/4294967296}
for(const [x,z,radius,height]of [[.8,12.5,.55,.9],[4.1,12.55,.6,1.1],[7.7,12.55,.55,.85],[11.4,12.6,.65,1.05],[14.6,12.25,.45,.85],[15,4.2,.48,1.1]]){
 const cluster=new THREE.Group();cluster.position.set(x,0,z);scene.add(cluster);
 for(let stem=0;stem<5;stem++){
  const angle=stem*2.399,spread=radius*(.2+rand()*.55),sx=Math.cos(angle)*spread,sz=Math.sin(angle)*spread,h=height*(.65+rand()*.35);
  cube(.024,h,.024,sx,h/2,sz,stemMaterial,cluster);
  for(let j=0;j<7;j++){
   const a=j*2.399+angle,level=.23+j*.105;
   const leaf=new THREE.Mesh(leafGeometry,leafMaterials[(j+stem)%3]);
   leaf.scale.set(.12+rand()*.065,.045,.23+rand()*.08);leaf.rotation.set((rand()-.5)*.7,a,(rand()-.5)*.6);
   leaf.position.set(sx+Math.sin(a)*.12,h*Math.min(level,.91),sz+Math.cos(a)*.12);leaf.castShadow=true;cluster.add(leaf);
  }
 }
}
// Trimmed hedge expressed as a continuous row of the same stylized leaves.
const hedgeStem=mat('#a2967e');
for(let i=0;i<18;i++){
 const z=hedge.z-hedge.d/2+.18+i*(hedge.d-.36)/17;
 for(let branch=0;branch<3;branch++){
  const x=hedge.x+(branch-1)*.28,h=1.05+rand()*.16;
  cube(.022,h,.022,x,h/2,z,hedgeStem);
  for(let j=0;j<9;j++){
   const angle=j*2.399+i*.8+branch;
   const leaf=new THREE.Mesh(leafGeometry,leafMaterials[(i+j+branch)%3]);
   leaf.scale.set(.11+rand()*.04,.04,.2+rand()*.035);
   leaf.rotation.set((rand()-.5)*.5,angle,(rand()-.5)*.6);
   leaf.position.set(x+Math.sin(angle)*.1,.24+j*.1,z+Math.cos(angle)*.09);
   leaf.castShadow=true;scene.add(leaf);
  }
 }
}
// A restrained terrain rise; position remains approximate until confirmed.
const hillGeo=new THREE.PlaneGeometry(2.3,1.8,12,10);hillGeo.rotateX(-Math.PI/2);const hp=hillGeo.attributes.position;for(let i=0;i<hp.count;i++){const x=hp.getX(i),z=hp.getZ(i);hp.setY(i,.26*Math.max(0,1-(x*x/1.4+z*z/.9)))}hillGeo.computeVertexNormals();const hill=new THREE.Mesh(hillGeo,ground);hill.position.set(.8,.015,11.8);hill.receiveShadow=true;scene.add(hill);
const tableMeshes=new Map(),chairs=[];
// Order: photo-plan top edge, bottom edge, left end, right end.
const chairLayout={1:[4,4,2,2],2:[4,4,0,1],3:[8,8,2,1],4:[4,4,1,1],5:[8,8,2,2],6:[4,4,2,0],7:[4,4,0,2]};
function makeChair(x,z,angle,table,seat){const group=new THREE.Group();group.position.set(x,0,z);group.rotation.y=angle;scene.add(group);cube(.37,.07,.36,0,.43,0,chairMat,group);cube(.37,.37,.055,0,.66,.16,chairMat,group);for(const lx of [-.135,.135])for(const lz of [-.12,.12])cube(.035,.41,.035,lx,.205,lz,wood,group);group.userData={table,seat,homeX:x,homeZ:z};chairs.push(group)}
for(const t of tables){const group=new THREE.Group();scene.add(group);const top=cube(t.w,.12,t.d,t.x,.76,t.z,ivory,group);for(const dx of [-t.w/2+.17,t.w/2-.17])for(const dz of [-t.d/2+.16,t.d/2-.16])cube(.055,.7,.055,t.x+dx,.35,t.z+dz,wood,group);tableMeshes.set(t.id,top);let seat=0;for(const c of GardenLayout.chairs.filter(c=>c.table===t.id)){makeChair(c.x,c.z,c.angle,c.table,c.seat);seat++}
const b=document.createElement('button');b.className='table-label';b.dataset.table=t.id;b.textContent=t.id;b.setAttribute('aria-label',`Ver mesa ${t.id}, ${seat} lugares`);b.onclick=()=>{const g=guests.find(g=>g.table===t.id);choose({...g,seat:null,name:`Mesa ${t.id} · ${seat} lugares`})};$('#table-labels').append(b)}
scene.userData.chairCount=chairs.length;
const marker=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.045,32),mat('#574c3f'));marker.position.set(GardenLayout.entrance.x,.05,GardenLayout.entrance.z);scene.add(marker);
const entrance=document.createElement('span');entrance.className='entrance-label';entrance.textContent='Entrada';$('#table-labels').append(entrance);
const seatHighlight=mat('#6e806c');
const seatPin=document.createElement('div');seatPin.className='seat-pin glass';seatPin.hidden=true;$('#table-labels').append(seatPin);
const seatRing=new THREE.Mesh(new THREE.RingGeometry(.27,.31,40),new THREE.MeshBasicMaterial({color:0x6e806c,transparent:true,opacity:.7,side:THREE.DoubleSide}));seatRing.rotation.x=-Math.PI/2;seatRing.visible=false;scene.add(seatRing);
const routeGroup=new THREE.Group();scene.add(routeGroup);const routeMaterial=mat('#756048');let previousTable=null,previousSeat=null,previousRouteStart=null;
function updateRoute(id){for(const child of [...routeGroup.children]){child.geometry.dispose();routeGroup.remove(child)}if(!id)return;const t=tables.find(t=>t.id===id);const points=GardenLayout.smoothRoute(id,selected?.seat);for(let i=1;i<points.length;i++){const a=new THREE.Vector3(points[i-1][0],.045,points[i-1][1]),b=new THREE.Vector3(points[i][0],.045,points[i][1]);const length=a.distanceTo(b);if(length<.001)continue;const tube=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,length,8),routeMaterial);tube.position.copy(a).add(b).multiplyScalar(.5);tube.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());tube.userData={start:a,end:b,length};routeGroup.add(tube)}}
let overhead=false;const look=new THREE.Vector3(8.6,0,6),desiredLook=look.clone();camera.position.set(5,20,-18);
let mapZoom=1,panX=0,panZ=0,lastMapAction=0,mapMoved=false;
const pointers=new Map();let pinchDistance=0;
function touchMap(){lastMapAction=performance.now();lastTouch=Date.now();mapMoved=true}
function resetMap(){mapZoom=1;panX=0;panZ=0;overhead=false;mapMoved=false;$('#view-top').setAttribute('aria-pressed','false');$('#view-3d').setAttribute('aria-pressed','true')}
function zoomBy(factor){mapZoom=Math.max(1,Math.min(4,mapZoom*factor));touchMap()}
$('#zoom-in').onclick=()=>zoomBy(1.3);$('#zoom-out').onclick=()=>zoomBy(1/1.3);
$('#view-top').onclick=()=>{overhead=true;touchMap();$('#view-top').setAttribute('aria-pressed','true');$('#view-3d').setAttribute('aria-pressed','false')};$('#view-3d').onclick=()=>{overhead=false;touchMap();$('#view-top').setAttribute('aria-pressed','false');$('#view-3d').setAttribute('aria-pressed','true')};
const canvas=renderer.domElement;
canvas.addEventListener('pointerdown',e=>{pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture(e.pointerId);touchMap();canvas.classList.add('dragging');if(pointers.size===2){const [a,b]=[...pointers.values()];pinchDistance=Math.hypot(a.x-b.x,a.y-b.y)}});
canvas.addEventListener('pointermove',e=>{const before=pointers.get(e.pointerId);if(!before)return;const dx=e.clientX-before.x,dy=e.clientY-before.y;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});touchMap();if(pointers.size===2){const [a,b]=[...pointers.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinchDistance>1)mapZoom=Math.max(1,Math.min(4,mapZoom*d/pinchDistance));pinchDistance=d}else{const unit=2*camera.position.distanceTo(look)*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))/innerHeight;const right=new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld,0),up=new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld,1);const delta=right.multiplyScalar(-dx*unit).add(up.multiplyScalar(dy*unit));panX=Math.max(-9,Math.min(9,panX+delta.x));panZ=Math.max(-8,Math.min(8,panZ+delta.z))}});
function releasePointer(e){pointers.delete(e.pointerId);pinchDistance=0;if(!pointers.size)canvas.classList.remove('dragging');lastMapAction=performance.now()}
canvas.addEventListener('pointerup',releasePointer);canvas.addEventListener('pointercancel',releasePointer);canvas.addEventListener('lostpointercapture',releasePointer);
canvas.addEventListener('wheel',e=>{e.preventDefault();zoomBy(Math.exp(-Math.max(-150,Math.min(150,e.deltaY))*.0025))},{passive:false});
const assignmentLabels=WeddingSeating.records.map(record=>{const chair=chairs.find(c=>c.userData.table===record.table&&c.userData.seat===record.seat);const el=document.createElement('span');el.className='assignment-label';el.textContent=record.name;el.hidden=true;el.setAttribute('aria-hidden','true');$('#table-labels').append(el);return {record,chair,el}});
function resize(){renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}addEventListener('resize',resize);resize();
function screen(x,y,z){const p=new THREE.Vector3(x,y,z).project(camera);return [(p.x*.5+.5)*innerWidth,(-p.y*.5+.5)*innerHeight]}
const clock=new THREE.Clock();function animate(){requestAnimationFrame(animate);if(mapMoved&&pointers.size===0&&performance.now()-lastMapAction>=10000)resetMap();const dt=Math.min(clock.getDelta(),.05),ease=reduced?1:1-Math.exp(-dt*6);const t=selected?tables.find(t=>t.id===selected.table):null;const panelWidth=$('.directory').getBoundingClientRect().width;
const keyboardTop=typing?$('#keyboard').getBoundingClientRect().top:innerHeight-42;
const viewTop=110,viewHeight=Math.max(150,keyboardTop-viewTop-16);
const availableWidth=Math.max(220,innerWidth-panelWidth-60);
const renderHeight=innerHeight;
desiredLook.set(6.8+panX+(t?(t.x-6.8)*.04:0),0,5.2+panZ);look.lerp(desiredLook,ease);
// Fit the model to the usable area, including the keyboard's actual height.
const fit=Math.max(24/(availableWidth/innerHeight),18/(viewHeight/innerHeight));
const distance=fit/(2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2)))*.96;
const direction=overhead?new THREE.Vector3(0,1,-.012):new THREE.Vector3(-.12,.72,-.69).normalize();
const position=desiredLook.clone().addScaledVector(direction,distance/mapZoom);
camera.position.lerp(position,ease);camera.lookAt(look);
const centerX=availableWidth/2+16,centerY=viewTop+viewHeight/2;
camera.setViewOffset(innerWidth,renderHeight,innerWidth/2-centerX,renderHeight/2-centerY,innerWidth,renderHeight);
if(previousTable!==selected?.table||previousSeat!==selected?.seat||previousRouteStart!==routeStart){previousTable=selected?.table;previousSeat=selected?.seat;previousRouteStart=routeStart;updateRoute(previousTable)}for(const table of tables){tableMeshes.get(table.id).material=selected?.table===table.id?selectedMat:ivory;const p=screen(table.x,.85,table.z),b=document.querySelector(`[data-table="${table.id}"]`);b.style.left=p[0]+'px';b.style.top=p[1]+'px';b.classList.toggle('active',selected?.table===table.id)}const ep=screen(GardenLayout.entrance.x,.08,GardenLayout.entrance.z);entrance.style.left=ep[0]+'px';entrance.style.top=ep[1]+'px';routeGroup.visible=!typing;
const elapsed=performance.now()-routeStart,progress=reduced?1:Math.min(1,elapsed/1800),smooth=progress*progress*(3-2*progress);
const total=routeGroup.children.reduce((n,m)=>n+m.userData.length,0);let remaining=total*smooth;
for(const mesh of routeGroup.children){const {start,end,length}=mesh.userData;const fraction=Math.max(0,Math.min(1,remaining/length));mesh.visible=fraction>0;mesh.scale.y=Math.max(.0001,fraction);mesh.position.copy(start).lerp(end,fraction/2);remaining-=length}
const activeChair=selected?.seat?chairs.find(c=>c.userData.table===selected.table&&c.userData.seat===selected.seat):null;
// Slide along the chair's local back direction, preserving its assigned home position.
const chairEase=reduced?1:1-Math.exp(-dt*10);
for(const chair of chairs){const active=chair===activeChair;const pullback=active?.28:0;const {homeX,homeZ}=chair.userData;const targetX=homeX+Math.sin(chair.rotation.y)*pullback,targetZ=homeZ+Math.cos(chair.rotation.y)*pullback;chair.position.x+=(targetX-chair.position.x)*chairEase;chair.position.z+=(targetZ-chair.position.z)*chairEase;chair.children[0].material=active?seatHighlight:chairMat;chair.children[1].material=active?seatHighlight:chairMat}
seatPin.hidden=!activeChair||typing;seatRing.visible=!!activeChair&&!typing;
if(activeChair){const {x,z}=activeChair.position;const p=screen(x,1.08,z);seatPin.style.left=p[0]+'px';seatPin.style.top=p[1]+'px';seatPin.textContent='Tu lugar · '+selected.seat;seatRing.position.set(x,.035,z);const pulse=reduced?1:1+.08*Math.sin(Math.min(elapsed/1000,2)*Math.PI*2);seatRing.scale.setScalar(elapsed<2000?pulse:1)}
const labelRects=[];const panel=$('.directory').getBoundingClientRect();
for(const {record,chair,el}of assignmentLabels){let show=mapZoom>=1.8&&!typing;const p=screen(chair.position.x,.95,chair.position.z);const w=Math.min(112,record.name.length*6.4+16),h=24;const r={x:p[0]-w/2,y:p[1]-28,w,h};if(p[0]<20||p[0]>innerWidth-20||p[1]<110||p[1]>innerHeight-80||(r.x+r.w>panel.left-8&&r.y<panel.bottom&&r.y+h>panel.top)||labelRects.some(a=>r.x<a.x+a.w+3&&r.x+r.w+3>a.x&&r.y<a.y+a.h+3&&r.y+h+3>a.y))show=false;
 el.hidden=!show;if(show){el.style.left=p[0]+'px';el.style.top=p[1]+'px';labelRects.push(r)}}
$('#map-help').textContent=mapZoom>=1.8?'Nombres en sus lugares':'Arrastra para mover · Acerca para ver nombres';
renderer.render(scene,camera)}animate();
} catch(error){$('#webgl-error').hidden=false;console.error('3D initialization failed:',error)}
