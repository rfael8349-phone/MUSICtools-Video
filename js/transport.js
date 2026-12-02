// Standalone notification helper required by the original Video Studio module.
export function toast(message){
 const el=document.getElementById('toast');
 if(!el)return;
 el.textContent=message;
 el.classList.remove('hidden');
 clearTimeout(toast._timer);
 toast._timer=setTimeout(()=>el.classList.add('hidden'),2400);
}
