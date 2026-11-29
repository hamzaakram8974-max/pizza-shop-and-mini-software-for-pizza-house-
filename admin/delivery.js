function rDl(){const areas=gd('dlA'),orders=gd('orders'),activeOrders=orders.filter(order=>order.status==='approved'),activeContainer=document.getElementById('adl');activeContainer.innerHTML=activeOrders.length?activeOrders.map(order=>`<div class="flex items-center justify-between p-4"><div><span class="text-sm font-bold">${escapeHTML(order.id)}</span> — ${escapeHTML(order.customer?.name||'')}<br/><span class="text-xs text-b-400">${escapeHTML(order.customer?.address||'')}</span></div><button onclick="dO(${inlineArg(order.id)})" aria-label="Mark ${escapeHTML(order.id)} delivered" class="rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-bold text-white">📦</button></div>`).join(''):'<div class="p-5 text-center text-sm text-b-400">None</div>';const areasContainer=document.getElementById('dla');areasContainer.innerHTML=areas.map(area=>{const active=Boolean(area.active);return`<div class="flex items-center justify-between p-4"><div><span class="text-sm font-bold">${escapeHTML(area.name||'')}</span><span class="${active?'bap2':'bar'} ml-1 rounded-full px-2 py-0.5 text-[10px] font-bold">${active?'On':'Off'}</span><div class="text-xs text-b-400">Rs.${Number(area.fee)||0} · ${escapeHTML(area.time||'')} · ${Number(area.range)||0} km</div></div><div class="flex gap-2"><button onclick="tD(${inlineArg(area.id)})" aria-label="Toggle ${escapeHTML(area.name||'')} availability" class="rounded-xl bg-b-50 px-3 py-1.5 text-xs font-bold text-b-600">${active?'🔴':'🟢'}</button><button onclick="dDa(${inlineArg(area.id)})" aria-label="Delete ${escapeHTML(area.name||'')}" class="rounded-xl bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600">🗑️</button></div></div>`}).join('')}
function aDl(){const n=document.getElementById('d-n').value.trim(),f=+document.getElementById('d-f').value||0,t=document.getElementById('d-t').value.trim()||'15-20min',r=+document.getElementById('d-r').value||1;if(!n)return;const a=gd('dlA');a.push({id:'DA'+Date.now(),name:n,fee:f,time:t,range:r,active:true});sd('dlA',a);rDl();document.getElementById('dm').classList.add('hidden');showToast(n+' added 🚚')}
function tD(id){const a=gd('dlA'),x=a.find(i=>i.id===id);if(x){x.active=!x.active;sd('dlA',a);rDl()}}
function dDa(id){if(!confirm('Del?'))return;let a=gd('dlA');a=a.filter(i=>i.id!==id);sd('dlA',a);rDl();showToast('Deleted')}
function adminToggleSidebar(forceOpen){
  const sidebar=document.getElementById("admin-sidebar");
  const overlay=document.getElementById("admin-sidebar-overlay");
  const toggle=document.getElementById("admin-menu-toggle");
  const isOpen=sidebar.classList.contains("admin-sidebar-open");
  const shouldOpen=typeof forceOpen==="boolean"?forceOpen:!isOpen;
  sidebar.classList.toggle("admin-sidebar-open",shouldOpen);
  overlay.classList.toggle("hidden",!shouldOpen);
  toggle.setAttribute("aria-expanded",String(shouldOpen));
  toggle.setAttribute("aria-label",shouldOpen?"Close admin menu":"Open admin menu");
}

document.addEventListener("keydown",event=>{
  if(event.key==="Escape")adminToggleSidebar(false);
});
