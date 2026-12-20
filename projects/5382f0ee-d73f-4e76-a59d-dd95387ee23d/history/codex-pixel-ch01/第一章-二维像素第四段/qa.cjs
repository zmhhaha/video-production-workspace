const fs=require('fs'),{createCanvas}=require('../第一章-二维像素首段/node_modules/@napi-rs/canvas');
let src=['room.js','boy.js','action.js'].map(p=>fs.readFileSync(p,'utf8')).join('\n').split('export async function mount')[0]
const paint=new Function(src+'\nreturn paintStory')();
let scene=createCanvas(320,180),sheet=createCanvas(1280,6*180),d=sheet.getContext('2d')
const times=[0, 0.6, 1.14, 1.62, 1.98, 2.42, 2.88, 3.34, 3.72, 4.16, 4.62, 5.14, 5.7, 6.14, 6.38, 6.79, 7.1, 7.69, 8.16, 8.75, 9.22, 9.64, 9.87, 10.27];
times.forEach((t,i)=>{paint(scene.getContext('2d'),t);d.drawImage(scene,i%4*320,Math.floor(i/4)*180)})
fs.writeFileSync('qa.png',sheet.toBuffer('image/png'));
