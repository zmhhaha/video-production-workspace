const fs=require('fs'),{createCanvas}=require('@napi-rs/canvas');
let src=['room.js','boy.js','action.js'].map(p=>fs.readFileSync(p,'utf8')).join('\n').split('export async function mount')[0]
const paint=new Function(src+'\nreturn paintStory')();
let scene=createCanvas(320,180),sheet=createCanvas(1280,5*180),d=sheet.getContext('2d')
const times=[0,.7,1.5,2.55,3.2,3.5,4.4,4.85,5.07,5.29,5.65,6.3,6.8,7.12,7.6,7.89,8.55,9.5,10.45,11.26]
times.forEach((t,i)=>{paint(scene.getContext('2d'),t);d.drawImage(scene,i%4*320,Math.floor(i/4)*180)})
fs.writeFileSync('qa.png',sheet.toBuffer('image/png'));
