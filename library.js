const tools=document.querySelector('.tools');
if(tools){
 const items=[...document.querySelectorAll('article')];
 const q=tools.querySelector('input'), category=tools.querySelector('select');
 function filter(){
  const words=q.value.toLowerCase().trim().split(/\s+/);
  let count=0;
  for(const item of items){
   item.hidden=!!((category.value && item.dataset.group!==category.value)||!words.every(w=>item.textContent.toLowerCase().includes(w)));
   if(!item.hidden) count++;
  }
  tools.querySelector('output').textContent=count?`${count} of ${items.length} entries`:'No matches. Try another term or clear filters.';
 }
 tools.oninput=filter;
 tools.querySelector('button').onclick=()=>{q.value=category.value='';filter();q.focus()};
 tools.hidden=false;filter();
}