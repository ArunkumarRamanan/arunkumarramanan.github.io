document.querySelectorAll('.scene').forEach(el=>{
 const mode=el.dataset.mode,ctx=el.querySelector('canvas').getContext('2d'),buttons=[...el.querySelectorAll('button')],out=el.querySelector('[role=status]'),pending=new Set();
 function render(i){
 let text='',layers=[28,28,36][i],width=[1024,2048,2560][i];
 if(mode==='model')text=`${layers} layers · ${width.toLocaleString('en-US')} hidden\n${['1.50','4.06','8.82'][i]} GB of weights`;
 if(mode==='search')text=['How deep is R1-4B?\nModel notes · R1-4B has 36 layers.','How wide is R1-2B?\nModel notes · R1-2B has a hidden width of 2,048.','When did Arunkumar join DeepBrainz Labs?\nCareer notes · July 2023, as Founding Research Scientist.'][i];
 if(mode==='edit')text='Current skill · Write a brief.'+[' Include a source list.\nAccepted.','\nDeclined. No change.','\nAwaiting a decision.'][i];
 if(mode==='queue'){
 if(i===2)pending.clear();else pending.add(i);
 text=['A · Add a summary','B · Save a chart'].map((x,j)=>x+(pending.has(j)?' — approved':' — pending')).join('\n');}
 out.textContent=text;
 buttons.forEach((b,j)=>{if(mode==='search'||mode==='model')b.setAttribute('aria-pressed',i===j);else b.disabled=j<2&&(mode==='queue'?pending.has(j):i!==2)});
 ctx.clearRect(0,0,1200,420);
 for(let k=0;k<(mode==='model'?layers:96);k++){
 const t=k/95,g=Math.floor(k/32),active=mode==='queue'?pending.has(k%2):g===i;
 ctx.strokeStyle=active?'#fff':'#949fff';ctx.lineWidth=active?3:1.6;ctx.beginPath();
 if(mode==='model'){let x=100+k*26,y=width/16;ctx.moveTo(x,210-y);ctx.lineTo(x+110,250-y);ctx.lineTo(x+110,210+y);ctx.lineTo(x,170+y);ctx.closePath()}
 else {let y=20+380*t,z=mode==='search'?210+(g-i)*84:mode==='queue'?110+200*(k%2):[90,330,210][i];ctx.moveTo(0,y);ctx.bezierCurveTo(500,y,520,420-y,800,z+35*Math.sin(t*6));ctx.quadraticCurveTo(990,z,1200,z)}ctx.stroke()}
 }
 buttons.forEach((b,i)=>b.onclick=()=>render(i));render(['queue','edit'].includes(mode)?2:0)
})