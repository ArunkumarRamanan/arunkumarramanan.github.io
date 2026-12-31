const figure = document.querySelector('figure');
const choices = document.createElement('div');
choices.className = 'choices';
const result = document.createElement('p');
result.setAttribute('role','status');
figure.querySelector('figcaption').append(choices,result);
const rows = [...document.querySelectorAll('details')];
rows.forEach((row,index)=>{
 const button = document.createElement('button');
 button.textContent = row.querySelector('summary').textContent;
 button.addEventListener('click',()=>{
   [...choices.children].forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
   result.textContent = row.querySelector('p').textContent;
   figure.querySelectorAll('g').forEach((group,i)=>{
     group.setAttribute('stroke',i===index?'#ff512e':'#b599ad');
     group.setAttribute('stroke-width',i===index?'4':'1.5');
   });
 });
 choices.append(button);
 row.hidden=true;
});
choices.firstChild.click();
choices.addEventListener('keydown', event => {
 if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
 event.preventDefault();
 const buttons = [...choices.children];
 const step = event.key === 'ArrowRight' ? 1 : -1;
 const target = buttons[(buttons.indexOf(event.target)+step+buttons.length)%buttons.length];
 target.focus();
 target.click();
});