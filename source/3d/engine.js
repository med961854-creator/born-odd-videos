// Born Odd Stories 3D kit: own toon characters, outlines, faces, scenery. Everything here is drawn from code.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export {THREE};
const g=new THREE.DataTexture(new Uint8Array([95,95,175,255]),4,1,THREE.RedFormat);g.minFilter=g.magFilter=THREE.NearestFilter;g.needsUpdate=true;
const cache={};
export const toon=(c,o={})=>{const k=c+JSON.stringify(o);return cache[k]??=new THREE.MeshToonMaterial({color:c,gradientMap:g,...o})};
export const flat=(c,o={})=>new THREE.MeshBasicMaterial({color:c,...o});
const ink=w=>{const m=new THREE.MeshBasicMaterial({color:0x1a1026,side:THREE.BackSide});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>',`vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);vec3 on=normalize(normalMatrix*normal);mvPosition.xyz+=on*${w.toFixed(4)}*clamp(-mvPosition.z,1.5,14.);gl_Position=projectionMatrix*mvPosition;`)};m.customProgramCacheKey=()=>'ink'+w;return m};
const INK=ink(.0042);
export function mesh(geo,mat,{line=true,cast=true,receive=true}={}){const m=new THREE.Mesh(geo,typeof mat==='number'?toon(mat):mat);m.castShadow=cast;m.receiveShadow=receive;
 if(line){let q=geo.clone();q.deleteAttribute('uv');q.deleteAttribute('normal');q=mergeVertices(q,1e-4);q.computeVertexNormals();const o=new THREE.Mesh(q,INK);m.add(o)}return m}
export const box=(w,h,d,c,r=.08,o)=>mesh(new RoundedBoxGeometry(w,h,d,4,Math.min(r,w/2.01,h/2.01,d/2.01)),c,o);
export const ball=(r,c,o)=>mesh(new THREE.SphereGeometry(r,24,18),c,o);
export const cone=(r,h,c,n=6,o)=>mesh(new THREE.ConeGeometry(r,h,n),c,o);
export const cyl=(a,b,h,c,n=20,o)=>mesh(new THREE.CylinderGeometry(a,b,h,n),c,o);
export const rock=(r,c,s=1,o)=>{const q=new THREE.IcosahedronGeometry(r,1),p=q.attributes.position;for(let i=0;i<p.count;i++){const k=1+.16*Math.sin(p.getX(i)*9.1+s*3)*Math.cos(p.getY(i)*7.3+s)+.1*Math.sin(p.getZ(i)*8+s*5);p.setXYZ(i,p.getX(i)*k,p.getY(i)*k,p.getZ(i)*k)}q.computeVertexNormals();return mesh(q,toon(c,{}),o)};
export const at=(o,x,y,z,rx=0,ry=0,rz=0)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,rz);return o};
// a curved, pointed lock of hair
export function lock(len,wid,bend,c){const n=7,cv=new THREE.CatmullRomCurve3([...Array(n)].map((_,i)=>{const t=i/(n-1);return new THREE.Vector3(0,-len*t,bend*t*t)}));const q=new THREE.TubeGeometry(cv,14,1,8,false),p=q.attributes.position,ring=9;
 for(let i=0;i<=14;i++){const t=i/14,ctr=cv.getPoint(t),w=wid*(t<.25?.65+1.4*t:Math.pow(1-(t-.25)/.75,.75));for(let j=0;j<ring;j++){const k=i*ring+j;p.setXYZ(k,ctr.x+(p.getX(k)-ctr.x)*w,ctr.y+(p.getY(k)-ctr.y)*w,ctr.z+(p.getZ(k)-ctr.z)*w*.55)}}q.computeVertexNormals();return mesh(q,c)}
// face painted on a canvas: mood changes eyes, brows and mouth
export function paint(x,f,m,t=0){x.clearRect(0,0,512,512);const {mood='calm',look=[0,0],mouth=null,blink=0}=m,R=f.iris,ex=118;
 x.lineCap=x.lineJoin='round';const ink='#24122e';
 for(const s of[-1,1]){const cx=256+s*ex,cy=232;x.save();x.translate(cx,cy);
  const shut=blink>.6||(m.wink&&s>0)||mood==='shut'||mood==='happy';
  if(shut){x.strokeStyle=ink;x.lineWidth=15;x.beginPath();mood==='happy'?x.arc(0,28,50,Math.PI*1.12,Math.PI*1.88):x.arc(0,-22,52,Math.PI*.14,Math.PI*.86);x.stroke()}
  else{const big=mood==='shock'?1.16:1,h=(mood==='angry'?62:74)*big,w=54*big;
   x.beginPath();x.ellipse(0,0,w,h,0,0,7);x.fillStyle='#fff';x.fill();x.save();x.clip();
   const k=mood==='shock'?.62:1,ix=look[0]*18-s*4,iy=look[1]*16+6;const gr=x.createLinearGradient(0,iy-58*k,0,iy+58*k);gr.addColorStop(0,R[0]);gr.addColorStop(1,R[1]);
   x.fillStyle=gr;x.beginPath();x.ellipse(ix,iy,41*k,57*k,0,0,7);x.fill();x.lineWidth=6;x.strokeStyle=ink;x.stroke();x.fillStyle=ink;x.beginPath();x.ellipse(ix,iy-2,17*k,25*k,0,0,7);x.fill();
   if(f.bolt||m.glow){x.fillStyle='#fff7b0';x.beginPath();[[4,-30],[-13,6],[-1,4],[-7,32],[14,-6],[2,-4]].forEach(([a,b],i)=>i?x.lineTo(ix+a*k,iy+b*k):x.moveTo(ix+a*k,iy+b*k));x.fill()}
   x.fillStyle='#fff';x.beginPath();x.ellipse(ix-14*k,iy-25*k,11*k,14*k,0,0,7);x.fill();x.beginPath();x.arc(ix+15*k,iy+24*k,6,0,7);x.fill();
   if(mood==='angry'){x.fillStyle=f.skin;x.beginPath();x.moveTo(-80,-110);x.lineTo(80,-110);x.lineTo(80,s>0?-64:-22);x.lineTo(-80,s>0?-22:-64);x.fill()}
   if(mood==='sad'){x.fillStyle=f.skin;x.beginPath();x.moveTo(-80,-110);x.lineTo(80,-110);x.lineTo(80,s>0?-26:-64);x.lineTo(-80,s>0?-64:-26);x.fill()}x.restore();
   x.strokeStyle=ink;x.lineWidth=14;x.beginPath();
   if(mood==='angry'){x.moveTo(-54,s>0?-26:-54);x.lineTo(54,s>0?-54:-26)}else if(mood==='sad'){x.moveTo(-52,s>0?-54:-30);x.lineTo(52,s>0?-30:-54)}else x.ellipse(0,0,w,h,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
   x.lineWidth=11;x.beginPath();x.moveTo(s*50,mood==='angry'?-50:-28);x.lineTo(s*70,mood==='angry'?-62:-44);x.stroke()}
  x.strokeStyle=f.brow;x.lineWidth=18;x.beginPath();const b={angry:[-62,-98],sad:[-112,-84],shock:[-124,-130],calm:[-98,-102],happy:[-96,-108],shut:[-84,-88]}[mood]||[-102,-106];x.moveTo(-s*42,b[0]);x.lineTo(s*46,b[1]);x.stroke();x.restore();
  if(m.tears){x.fillStyle='#9fe3ff';x.strokeStyle='#4aa6df';x.lineWidth=4;const L=90+14*Math.sin(t*9+s);x.beginPath();x.roundRect(cx-14,292,28,L,14);x.fill();x.stroke()}
  if(f.blush!==false){x.fillStyle='rgba(255,90,90,.28)';x.beginPath();x.ellipse(256+s*178,338,34,18,0,0,7);x.fill()}}
 if(f.freckles){x.fillStyle='rgba(150,70,40,.55)';for(const s of[-1,1])for(const[a,b]of[[62,318],[82,330],[100,314]]){x.beginPath();x.arc(256+s*a,b,5,0,7);x.fill()}}
 x.strokeStyle='rgba(90,40,40,.7)';x.lineWidth=7;x.beginPath();x.moveTo(250,318);x.lineTo(264,328);x.stroke();
 const M=mouth??{angry:'grit',shock:'o',sad:'wob',happy:'grin'}[mood]??'line';x.strokeStyle=ink;x.lineWidth=11;x.beginPath();const y=396;
 if(M==='line'){x.moveTo(228,y);x.lineTo(284,y);x.stroke()}else if(M==='smile'){x.arc(256,y-26,42,.35,Math.PI-.35);x.stroke()}
 else if(M==='wob'){x.moveTo(216,y+6);x.quadraticCurveTo(236,y-16,256,y+2);x.quadraticCurveTo(276,y+18,296,y+2);x.stroke()}
 else if(M==='grit'){x.fillStyle='#fff';x.roundRect(202,y-22,108,44,14);x.fill();x.stroke();x.lineWidth=6;x.beginPath();for(const a of[229,256,283]){x.moveTo(a,y-20);x.lineTo(a,y+20)}x.moveTo(204,y);x.lineTo(308,y);x.stroke()}
 else if(M==='grin'){x.fillStyle='#7c1b32';x.moveTo(206,y-18);x.quadraticCurveTo(256,y-6,306,y-18);x.quadraticCurveTo(300,y+46,256,y+46);x.quadraticCurveTo(212,y+46,206,y-18);x.fill();x.stroke()}
 else{const o=typeof M==='number'?M:1;x.fillStyle='#7c1b32';x.ellipse(256,y+4,24+10*o,8+36*o,0,0,7);x.fill();x.stroke();if(o>.4){x.fillStyle='#ff7c86';x.beginPath();x.ellipse(256,y+4+24*o,16+4*o,10*o,0,0,7);x.fill()}}}
export function person(o){const P=new THREE.Group(),H=new THREE.Group(),body=new THREE.Group(),arms=[],legs=[];const css='#'+new THREE.Color(o.skin).getHexString();
 const s=o.bulk??1;
 // tapered coat body, round hands, boots
 const coat=mesh(new THREE.LatheGeometry([[0,0],[.5*s,0],[.52*s,.06],[.45*s,.5],[.36*s,.92],[.26*s,1.05],[0,1.08]].map(a=>new THREE.Vector2(...a)),28),o.coat);coat.scale.z=.78;at(coat,0,.62,0);body.add(coat);
 for(const k of[-1,1]){const L=new THREE.Group();L.add(at(cyl(.15,.14,.5,o.pants??0x2c2f52),0,-.25,0),at(box(.32,.24,.46,o.boots??0x5a2f22,.1),0,-.56,.06));at(L,k*.21*s,.7,0);body.add(L);legs.push(L);
  const A=new THREE.Group(),F=new THREE.Group();A.add(at(mesh(new THREE.CapsuleGeometry(.155*Math.sqrt(s),.26,6,16),o.coat),0,-.2,0));F.add(at(cyl(.14,.19,.34,o.coat),0,-.18,0),at(ball(.155,o.skin),0,-.42,0));at(F,0,-.38,0);A.add(F);A.fore=F;at(A,k*.42*s,1.52,0,0,0,k*.25);body.add(A);arms.push(A)}
 if(o.trim)body.add(at(box(.1,.86,.05,o.trim,.02),0,1.08,.345*s,-.17));if(o.scarf){body.add(at(mesh(new THREE.TorusGeometry(.27,.115,12,26),o.scarf),0,1.68,0,Math.PI/2))}
 const head=box(1.06,.98,.94,o.skin,.3);H.add(head);const cv=document.createElement('canvas');cv.width=cv.height=512;const ctx=cv.getContext('2d'),tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;
 const fm=new THREE.Mesh(new THREE.PlaneGeometry(.98,.98),new THREE.MeshToonMaterial({map:tx,transparent:true,gradientMap:g,polygonOffset:true,polygonOffsetFactor:-2}));at(fm,0,-.02,.474);H.add(fm);
 for(const k of[-1,1])H.add(at(ball(.12,o.skin),k*.54,-.06,0));
 const nose=null;at(H,0,2.2,0);body.add(H);P.add(body);if(o.hairFn)o.hairFn(H);
 const f={iris:['#0c6f78','#46e0d0'],brow:'#3a1a14',skin:css,...o.face};
 P.face=(m,t)=>{paint(ctx,f,m,t);tx.needsUpdate=true};P.head=H;P.body=body;P.arms=arms;P.legs=legs;P.face({});return P}
export function cloud(c,n=6,s=1){const G=new THREE.Group();for(let i=0;i<n;i++)G.add(at(ball((.6+.5*Math.abs(Math.sin(i*2.3+s)))*1,c,{line:false,cast:false,receive:false}),(i-n/2)*.8,.35*Math.sin(i*1.7+s),.3*Math.cos(i*3)));return G}
export function bolt(pts,w=.06,c=0xfff3a0){const G=new THREE.Group();for(let i=1;i<pts.length;i++){const a=new THREE.Vector3(...pts[i-1]),b=new THREE.Vector3(...pts[i]),m=new THREE.Mesh(new THREE.CylinderGeometry(w*(1-i/pts.length*.5),w*(1-(i-1)/pts.length*.5),a.distanceTo(b)*1.04,5),flat(c));m.position.copy(a).lerp(b,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());G.add(m)}return G}
export function sky(top,mid,low){const q=new THREE.SphereGeometry(70,32,24),m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{a:{value:new THREE.Color(top)},b:{value:new THREE.Color(mid)},c:{value:new THREE.Color(low)}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform vec3 a,b,c;void main(){float h=p.y;vec3 k=mix(c,b,smoothstep(-.08,.22,h));k=mix(k,a,smoothstep(.2,.75,h));gl_FragColor=vec4(k,1.);\n#include <colorspace_fragment>\n}'});return new THREE.Mesh(q,m)}
export function lights(S,sun,sunC,amb,ambC,rim,rimC){const d=new THREE.DirectionalLight(sunC,2.6);d.position.set(...sun);d.castShadow=true;d.shadow.mapSize.set(2048,2048);Object.assign(d.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:50});d.shadow.bias=-.0006;d.shadow.normalBias=.03;d.shadow.radius=2;const r=new THREE.DirectionalLight(rimC,1.5);r.position.set(...rim);S.add(d,r,new THREE.HemisphereLight(amb,ambC,1.5));return d}
