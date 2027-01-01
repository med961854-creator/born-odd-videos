import {THREE,toon,flat,mesh,box,ball,cone,cyl,rock,at,lock,person} from './engine.js';
const add=(H,...a)=>H.add(...a);
export const bob=(c,long)=>H=>{const cap=mesh(new THREE.SphereGeometry(.66,32,20,0,7,0,Math.PI*.5),c);cap.scale.y=.86;add(H,at(cap,0,.16,-.06,-.42),at(box(1.16,.86,.5,c,.24),0,-.06,-.34));
 [[-.42,.56,.36,-.3,.5,.5,.16],[-.2,.66,.4,-.34,.3,.42,.16],[.04,.68,.42,-.34,-.1,.34,.15],[.24,.66,.4,-.34,-.5,.44,.16],[.44,.56,.34,-.3,-.7,.5,.15]].forEach(a=>add(H,at(lock(a[5],a[6],-.02,c),a[0],a[1],a[2],a[3],0,a[4]*.9)));
 for(const k of[-1,1])add(H,at(lock(long?1.5:.96,.17,.1,c),k*.56,.36,.22,0,0,k*.05),at(lock(long?1.6:.94,.22,.1,c),k*.58,.34,-.08,0,0,k*.2));
 if(long){add(H,at(box(1.0,1.5,.34,c,.16),0,-.55,-.42));for(const x of[-.35,0,.35])add(H,at(lock(.9,.24,-.1,c),x,-1,-.42))}
 else add(H,at(lock(.5,.12,.3,c),.05,.66,-.05,2.5,0,.3),at(lock(.36,.1,.2,c),-.1,.66,-.1,2.7,0,-.5))};
export const short=(c,hat)=>H=>{const cap=mesh(new THREE.SphereGeometry(.65,28,18,0,7,0,Math.PI*.5),c);cap.scale.y=.8;add(H,at(cap,0,.18,-.06,-.32),at(box(1.14,.6,.5,c,.2),0,.06,-.34));if(hat)add(H,at(cyl(.85,.85,.09,hat),0,.5,0,-.12),at(mesh(new THREE.SphereGeometry(.56,24,14,0,7,0,1.6),hat),0,.52,0,-.12))};
export const crown=c=>H=>{add(H,at(mesh(new THREE.SphereGeometry(.64,26,18,0,7,0,Math.PI*.5),c),0,.1,-.05),at(box(1.16,1.1,.44,c,.2),0,-.18,-.36),at(box(.9,.44,.3,c,.15),0,-.6,.34),at(cone(.3,.6,c,8),0,-.98,.3,Math.PI),at(cyl(.6,.56,.24,0xffc53a,24),0,.5,0));
 for(let i=0;i<7;i++){const a=i/7*6.283;add(H,at(cone(.12,.36,0xffc53a,4),Math.sin(a)*.55,.74,Math.cos(a)*.55))}add(H,at(ball(.09,0x35e0ff),0,.52,.6))};
export const doc=H=>{for(const k of[-1,1])add(H,at(ball(.3,0xf1eef5),k*.5,.12,-.15));add(H,at(box(.62,.16,.14,0xf1eef5,.07),0,-.26,.5));for(const k of[-1,1])add(H,at(mesh(new THREE.TorusGeometry(.17,.022,8,26),0x33263f,{line:false}),k*.226,.03,.54))};
export function cast(){
 const girl=person({skin:0xf5b58c,coat:0xffc42e,trim:0xffffff,scarf:0x1fa6a0,boots:0xd8404a,hairFn:bob(0xa8401f),face:{freckles:true,bolt:true,brow:'#7a2c16'}});girl.scale.setScalar(.78);
 const mum=person({skin:0xf5b58c,coat:0x1f8f8c,trim:0xffe27a,scarf:0xffc42e,boots:0x5a2f22,hairFn:bob(0xa8401f,1),face:{freckles:true,bolt:true,brow:'#7a2c16'}});
 const king=person({skin:0xd99a78,coat:0x6a1f3c,trim:0xffc53a,bulk:1.5,boots:0x241626,hairFn:crown(0xe8e4ee),face:{iris:['#7a2a10','#ffb03a'],brow:'#cfc8dc',blush:false}});king.scale.setScalar(1.28);
 const cape=mesh(new THREE.CylinderGeometry(.62,1.05,1.75,20,1,true,Math.PI*.62,Math.PI*.76),toon(0xb3262f,{side:THREE.DoubleSide}));at(cape,0,.95,-.12);king.body.add(cape,at(mesh(new THREE.TorusGeometry(.5,.16,10,26),0xfff4e0),0,1.64,0,Math.PI/2));
 const doctor=person({skin:0xe7b08f,coat:0xdfe7ee,scarf:0x4b6a94,hairFn:doc,face:{iris:['#3a4b66','#8fb0d8'],brow:'#d8d3e0',blush:false}});
 const folk=[[0x8a5a3c,0x3f78b5,short(0x2a1b18,0xc98a3a)],[0xf1c09a,0xc2454f,bob(0xe0b04a)],[0xc98a62,0x5d8f4f,short(0x1d1620)],[0x6f4630,0xd98a35,bob(0x1d1620)],[0xf5c6a2,0x7d5aa8,short(0xb8642c,0x4b6a94)]].map(([skin,coat,hairFn])=>person({skin,coat,hairFn,face:{iris:['#4a2c1a','#b07a45'],brow:'#2a1b18'}}));
 return{girl,mum,king,doctor,folk}}
