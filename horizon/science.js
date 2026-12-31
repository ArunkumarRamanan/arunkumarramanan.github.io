(()=>{
const root=document.querySelector('.sci'), c=root.querySelector('canvas').getContext('2d'),out=root.querySelector('output'),slider=root.querySelector('input'),buttons=[...root.querySelectorAll('button')];
c.scale(2,2);
const ink='#141625',blue='#3844dc';
function line(points,color){c.strokeStyle=color;c.beginPath();points.forEach(([x,y])=>c.lineTo(x,y));c.stroke()}
function draw(i){
 c.clearRect(0,0,600,360);
 if(slider){
 const b=+slider.value;
 for(let x=20;x<=580;x+=20)line([[x,35],[x,315]],'#14162515');
 for(const [mean,weight,color] of [[300,b,ink],[400,100-b,blue]]){
 for(let j=0;j<weight;j++){
 let pts=[];
 for(let x=10;x<590;x+=2)pts.push([x,315-(j+1)*2.75*Math.exp(-.5*((x-mean)/78.03)**2)]);
 line(pts,color);
 }}
 c.setLineDash([5,5]);line([[300,20],[300,325]],ink);c.setLineDash([]);c.font='22px sans-serif';c.fillStyle=ink;c.fillText('B · 50%',175,345);c.fillStyle=blue;c.fillText('A · 90%',395,345);
 out.textContent=`${b}% B · ${100-b}% A — ${(90-.4*b).toFixed(1)}% recognised overall`;
 }else{
 const [n,w,p]=[[28,1024,751632384],[28,2048,2031739904],[36,2560,4411424256]][i];
 buttons.forEach((el,j)=>el.setAttribute('aria-pressed',i===j));
 for(let k=0;k<n;k++){
 const y=302-k*6,x=265+k*2,a=w/12;
 line([[x-a,y],[x,y-49],[x+a,y],[x,y+49],[x-a,y]],blue);c.fillStyle='#faf8f349';c.fill();
 for(let j=-9;j<=9;j++)line([[x+j*a/10,y+49*(1-Math.abs(j)/10)],[x+j*a/10,y-49*(1-Math.abs(j)/10)]],'#3844dc66');
 }
 out.textContent=`${n} layers · ${w.toLocaleString('en-US')} hidden width · ${p.toLocaleString('en-US')} parameters · ${(2*p/2**30).toFixed(2)} GiB in BF16`;
 }}
 buttons.forEach((el,i)=>el.onclick=()=>draw(i));if(slider)slider.oninput=draw;draw(1);
})();