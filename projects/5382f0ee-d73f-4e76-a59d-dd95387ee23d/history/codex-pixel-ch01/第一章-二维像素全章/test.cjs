const fs=require('fs'),{createCanvas}=require('../第一章-二维像素首段/node_modules/@napi-rs/canvas');
const n=+process.argv[2],row=JSON.parse(fs.readFileSync('scenes.json','utf8'))[n-1];
const src=fs.readFileSync('part'+String(n).padStart(2,'0')+'.mjs','utf8').split('export async function mount')[0];
const paint=new Function(src+'\nreturn paintStory')();
const times=process.argv.length>3?process.argv.slice(3).map(Number):Array.from({length:24},(_,i)=>Math.round(i*(row.end-row.start-1)/23)/24);
let scene=createCanvas(320,180),sheet=createCanvas(1280,Math.ceil(times.length/4)*180),d=sheet.getContext('2d');
times.forEach((t,i)=>{paint(scene.getContext('2d'),t);d.drawImage(scene,i%4*320,Math.floor(i/4)*180)});
fs.writeFileSync('qa'+n+'.png',sheet.toBuffer('image/png'));
