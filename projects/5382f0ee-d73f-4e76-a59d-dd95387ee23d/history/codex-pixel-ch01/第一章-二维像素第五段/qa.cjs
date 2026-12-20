const fs=require('fs'),{createCanvas}=require('../第一章-二维像素首段/node_modules/@napi-rs/canvas');
let src=['room.js','boy.js','action.js'].map(p=>fs.readFileSync(p,'utf8')).join('\n').split('export async function mount')[0]
const paint=new Function(src+'\nreturn paintStory')();
let scene=createCanvas(320,180),sheet=createCanvas(1280,6*180),d=sheet.getContext('2d')
const times=[0, 0.48, 0.82, 1.07, 1.33, 1.58, 2.06, 2.53, 3.14, 3.67, 4.6, 5.13, 5.64, 6.12, 6.87, 7.25, 7.7, 8.28, 9.25, 9.79, 10.22, 10.74, 11.04, 11.39];
times.forEach((t,i)=>{paint(scene.getContext('2d'),t);d.drawImage(scene,i%4*320,Math.floor(i/4)*180)})
fs.writeFileSync('qa.png',sheet.toBuffer('image/png'));
