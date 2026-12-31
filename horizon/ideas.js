(() => {
 const field=document.querySelector('#lookup'), rows=[...document.querySelectorAll('#archive a')];
 field.oninput=()=>{
 const words=field.value.trim().toLowerCase().split(/\s+/);
 let n=0;
 for(const row of rows){row.hidden=!words.every(w=>row.textContent.toLowerCase().includes(w));if(!row.hidden)n++;}
 document.querySelector('#archive [role=status]').textContent=n?`${n} article${n===1?'':'s'}`:'No matches. Try another topic or year.';
 };field.oninput();
})();