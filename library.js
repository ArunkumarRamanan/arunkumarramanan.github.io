const tools=document.querySelector('.tools');
if(tools){
 const items=[...document.querySelectorAll('article')];
 const q=tools.querySelector('input'), [category,period]=tools.querySelectorAll('select');
 function filter(){
  const words=q.value.toLowerCase().trim().split(/\s+/);
  let count=0;
  for(const item of items){
   item.hidden=!!((category.value && item.dataset.group!==category.value)||(period.value&&!item.querySelector("small").dataset.era.includes(period.value))||!words.every(w=>[...item.querySelectorAll('small,h2,p')].map(el=>el.textContent).join(' ').toLowerCase().includes(w)));
   if(!item.hidden) count++;
  }
  tools.querySelector('output').textContent=count?`${count} of ${items.length} entries`:'No entries match these filters.';
 }
 tools.oninput=filter;
 tools.querySelector('button').onclick=()=>{q.value=category.value=period.value='';filter();q.focus()};
 tools.hidden=false;filter();
}