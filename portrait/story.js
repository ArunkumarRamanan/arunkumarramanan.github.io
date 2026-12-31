const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),sea=document.body.classList.contains('essays');
function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight,wide=w>900;
 canvas.width=w*2;canvas.height=h*2;ctx.scale(2,2);
 let seed=sea?70:29;const rand=()=> (seed=seed*16807%2147483647)/2147483647;
 const sun=w*(wide?.785:.67),y=h*.37,r=Math.min(w*.124,h*.225);
 for(let i=0;i<240;i++){ctx.fillStyle='rgba(198,223,255,'+rand()+')';ctx.fillRect(w*(wide?.55+.45*rand():rand()),rand()*h,1.4,1.4)}
 ctx.fillStyle='#ccfc57';ctx.beginPath();ctx.arc(sun,y,r,0,7);ctx.fill();
 ctx.strokeStyle='#ccfc5755';for(let i=1;i<4;i++){ctx.beginPath();ctx.arc(sun,y,r+i*10,0,7);ctx.stroke()}
 const colors=['#597fa9','#396794','#265180','#173962','#10294e','#09152e'];
 colors.forEach((color,i)=>{
 let rough=0;ctx.beginPath();ctx.moveTo(0,h);
 for(let x=0;x<=w;x+=2){const t=x/w;rough=rough*.95+rand()*3-1.5;
 let ridge=.5+i*.088+.09*Math.sin(t*10+i*2)+.035*Math.cos(t*24+i)+rough/h;
 if(wide)ridge=Math.max(ridge,1.02-Math.max(0,t-.35)*1.95);
 ctx.lineTo(x,h*ridge)}ctx.lineTo(w,h);ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='#91c4da77';ctx.stroke();
 });
 if(sea){ctx.fillStyle='#133359';ctx.fillRect(0,.73*h,w,h);for(let i=0;i<900;i++){let x=rand()*w,d=rand();ctx.fillStyle=Math.abs(x-sun)<r*rand()?'#ccfc57aa':'#528eb788';ctx.fillRect(x,h*(.73+.27*d),rand()*32,rand()*2)}}
 else{for(let i=0;i<340;i++){const x=w*rand(),s=(.04+.22*rand())*h*(wide?Math.abs(x/w-.55)*2:1);ctx.fillStyle='#09152e';ctx.beginPath();ctx.moveTo(x,h-s);ctx.lineTo(x-s*.18,h);ctx.lineTo(x+s*.18,h);ctx.fill()}}
}
new ResizeObserver(draw).observe(canvas);draw();