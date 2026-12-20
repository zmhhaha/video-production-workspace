const fs=require('fs'),{createCanvas}=require('../第一章-二维像素首段/node_modules/@napi-rs/canvas');
let src=['room.js','boy.js','action.js'].map(p=>fs.readFileSync(p,'utf8')).join('\n').split('export async function mount')[0]
const paint=new Function(src+'\nreturn paintStory')();
let scene=createCanvas(320,180),sheet=createCanvas(1280,6*180),d=sheet.getContext('2d')
const times=[.0,.25,1,1.6,2.18,2.89,3.42,4.03,4.96,5.36,6.45,7.35,7.88,8.98,9.58,10.36,10.92,11.18,11.41,11.67,11.84,12.5,13.18,13.83]
times.forEach((t,i)=>{paint(scene.getContext('2d'),t);d.drawImage(scene,i%4*320,Math.floor(i/4)*180)})
fs.writeFileSync('qa.png',sheet.toBuffer('image/png'));
