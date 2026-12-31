const threads=document.querySelectorAll('#journey details');
for(const thread of threads) thread.addEventListener('toggle',()=>{
 if(thread.open) for(const other of threads) if(other!==thread) other.open=false;
});