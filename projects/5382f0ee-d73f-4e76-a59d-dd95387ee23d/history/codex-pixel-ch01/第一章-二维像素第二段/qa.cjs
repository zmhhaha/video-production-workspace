const fs=require('fs'),{createCanvas}=require('../第一章-二维像素首段/node_modules/@napi-rs/canvas');
let src=['room.js','boy.js','action.js'].map(p=>fs.readFileSync(p,'utf8')).join('\n').split('export async function mount')[0]
const paint=new Function(src+'\nreturn paintStory')();
let scene=createCanvas(320,180),sheet=createCanvas(1280,6*180),d=sheet.getContext('2d')
const times=[.21,.65,1.12,1.72,2.3,2.84,3.25,3.58,4.28,4.86,5.35,5.88,6.29,6.63,6.91,7.11,7.56,7.88,8.46,9.0,9.59,10.63,11.95,12.87]
times.forEach((t,i)=>{paint(scene.getContext('2d'),t);d.drawImage(scene,i%4*320,Math.floor(i/4)*180)})
fs.writeFileSync('qa.png',sheet.toBuffer('image/png'));
