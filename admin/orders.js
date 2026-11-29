let cF='all';function fO(f){cF=f;document.querySelectorAll('.ob').forEach(b=>{b.className=b.dataset.f===f?'ob bg-b-900 text-white text-xs font-bold px-4 py-2 rounded-xl':'ob bg-white border border-b-200 text-b-600 text-xs font-bold px-4 py-2 rounded-xl'});rO()}
function rO(){
  const orders=gd('orders'),filtered=cF==='all'?orders:orders.filter(order=>order.status===cF),container=document.getElementById('ol');
  document.getElementById('pb').textContent=orders.filter(order=>order.status==='pending').length;
  if(!filtered.length){container.innerHTML='<div class="rounded-2xl border border-b-200/50 bg-white p-8 text-center text-b-400">No orders</div>';return}
  const statusClasses={pending:'bp',approved:'bp2',rejected:'bar',delivered:'bap'};
  container.innerHTML=[...filtered].reverse().map(order=>{
    const id=escapeHTML(order.id),status=String(order.status),statusClass=statusClasses[status]||'bar';
    const customer=order.customer||{},items=Array.isArray(order.items)?order.items:[];
    const itemText=items.map(item=>`${escapeHTML(item.name||'Item')} x${Number(item.qty)||0}`).join(', ');
    return `<div class="rounded-2xl border border-b-200/50 bg-white p-5"><div class="mb-3 flex flex-wrap items-start justify-between gap-2"><div><span class="text-sm font-black">${id}</span> <span class="${statusClass} rounded-full px-2 py-0.5 uppercase">${escapeHTML(status)}</span> <span class="${order.paid?'bap2':'bar2'} rounded-full px-2 py-0.5 uppercase">${order.paid?'Paid':'Unpaid'}</span></div><span class="text-lg font-black text-red-600">Rs.${Number(order.total)||0}</span></div><div class="mb-3 text-xs"><strong>${escapeHTML(customer.name||'')}</strong> · ${escapeHTML(customer.phone||'')} · ${escapeHTML(customer.address||'')}<br/>${itemText} · ${escapeHTML(order.payment||'')}</div><div class="flex flex-wrap gap-2">${status==='pending'?`<button onclick="aO(${inlineArg(order.id)})" class="rounded-xl bg-green-600 px-4 py-2 text-xs font-bold text-white">✅ Approve</button><button onclick="rO2(${inlineArg(order.id)})" class="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white">❌ Out of Stock</button>`:''}${status==='approved'?`<button onclick="dO(${inlineArg(order.id)})" class="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white">📦 Delivered</button>`:''}${!order.paid?`<button onclick="pO(${inlineArg(order.id)})" class="rounded-xl bg-green-600 px-4 py-2 text-xs font-bold text-white">💰 Paid</button>`:''}<button onclick="xO(${inlineArg(order.id)})" class="rounded-xl bg-b-100 px-4 py-2 text-xs font-bold text-b-600">🗑️</button></div></div>`;
  }).join('');
}
function aO(id){const o=gd('orders'),x=o.find(i=>i.id===id);if(x){x.status='approved';sd('orders',o);loadA();showSt('confirmed','✅ Order Confirmed!',`${id} approved`,'Order approved. Payment status remains unchanged until marked paid.');setTimeout(()=>showToast(id+' ✅'),1500)}}
function rO2(id){const o=gd('orders'),x=o.find(i=>i.id===id);if(x){x.status='rejected';sd('orders',o);loadA();showSt('outofstock','❌ Cancelled',`${id} — OUT OF STOCK`,'Customer will be notified');setTimeout(()=>showToast(id+' rejected'),1500)}}
function dO(id){const o=gd('orders'),x=o.find(i=>i.id===id);if(x){x.status='delivered';x.deliveredAt=new Date().toISOString();sd('orders',o);loadA();showToast(id+' delivered 📦')}}
function pO(id){const o=gd('orders'),x=o.find(i=>i.id===id);if(x){x.paid=true;sd('orders',o);loadA();showToast('Paid 💰')}}
function xO(id){if(!confirm('Delete?'))return;let o=gd('orders');o=o.filter(i=>i.id!==id);sd('orders',o);loadA();showToast('Deleted')}

// ──── ADMIN: SALES ────
