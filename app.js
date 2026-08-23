const itemsEl=document.getElementById('items'),form=document.getElementById('itemForm'),title=document.getElementById('title'),subject=document.getElementById('subject'),date=document.getElementById('date'),clearBtn=document.getElementById('clearBtn'),installBtn=document.getElementById('installBtn'),statusEl=document.getElementById('status');
date.value=new Date().toISOString().slice(0,10);
let items=JSON.parse(localStorage.getItem('studymate-items')||'[]');
function save(){localStorage.setItem('studymate-items',JSON.stringify(items))}
function render(){
 itemsEl.innerHTML='';
 if(!items.length)itemsEl.innerHTML='<li class="item"><div class="details"><div class="title">No study items yet</div><div class="meta">Add your first assignment above.</div></div></li>';
 items.forEach((x,i)=>{
  const li=document.createElement('li');li.className='item'+(x.done?' done':'');
  li.innerHTML='<button class="check" aria-label="Complete"></button><div class="details"><div class="title"></div><div class="meta"></div></div><button class="delete">✕</button>';
  li.querySelector('.title').textContent=x.title;
  li.querySelector('.meta').textContent=`${x.subject} • Due ${x.date}`;
  li.querySelector('.check').onclick=()=>{items[i].done=!items[i].done;save();render()};
  li.querySelector('.delete').onclick=()=>{items.splice(i,1);save();render()};
  itemsEl.appendChild(li);
 });
 document.getElementById('assignmentCount').textContent=items.length;
 document.getElementById('completedCount').textContent=items.filter(x=>x.done).length;
 document.getElementById('subjectCount').textContent=new Set(items.map(x=>x.subject)).size;
}
form.onsubmit=e=>{e.preventDefault();items.unshift({title:title.value.trim(),subject:subject.value,date:date.value,done:false});save();render();form.reset();date.value=new Date().toISOString().slice(0,10);title.focus()};
clearBtn.onclick=()=>{items=items.filter(x=>!x.done);save();render()};
let deferredPrompt;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;installBtn.hidden=false;statusEl.textContent='Install available'});
installBtn.onclick=async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;installBtn.hidden=true};
addEventListener('appinstalled',()=>{installBtn.hidden=true;statusEl.textContent='Installed'});
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').then(()=>statusEl.textContent='Offline ready'));
render();
