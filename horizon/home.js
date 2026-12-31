(()=>{
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),button=document.querySelector('.scene button');
canvas.width=canvas.height=1400;ctx.translate(700,700);
let running=!matchMedia('(prefers-reduced-motion: reduce)').matches,t=0,last=0,id;
function paint(now){
 if(now-last>45||!last){last=now;ctx.clearRect(-700,-700,1400,1400);
 for(let i=0;i<185;i++){
 const u=i/185,a=u*3.14+t;
 ctx.strokeStyle=`rgba(56,68,220,${.55+.42*Math.cos(u*34+t)})`;ctx.lineWidth=2;
 ctx.beginPath();ctx.ellipse(56*Math.sin(a),30*Math.cos(a*2),610+45*Math.sin(6*u+t),290+144*Math.cos(7*u-t),a,0,Math.PI*2);ctx.stroke()
 }t+=.004}
 if(running)id=requestAnimationFrame(paint)
}
function update(){cancelAnimationFrame(id);button.textContent=running?'Pause motion':'Play motion';paint(0)}
button.onclick=()=>{running=!running;update()};update();
})();