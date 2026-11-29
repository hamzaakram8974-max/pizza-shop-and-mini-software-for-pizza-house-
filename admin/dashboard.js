function loadA(){rD();rPr();rO();rI();rW();rDl();rSa();renderCustomers();renderFeedback()}

// ──── ADMIN: PRODUCTS (NEW!) ────
function rD(){
  const orders=gd('orders'),products=gd('products'),inventory=gd('inv');
  document.getElementById('sp').textContent=orders.filter(order=>order.status==='pending').length;
  document.getElementById('sa').textContent=orders.filter(order=>order.status==='approved').length;
  document.getElementById('ss').textContent='Rs.'+orders.filter(order=>order.status==='delivered').reduce((sum,order)=>sum+(Number(order.total)||0),0).toLocaleString();
  document.getElementById('spr').textContent=products.length;
  document.getElementById('pb').textContent=orders.filter(order=>order.status==='pending').length;
  document.getElementById('sc').textContent=orders.filter(isOrderFromToday).length;
  const lowStock=inventory.filter(item=>Number(item.qty)<=10);
  document.getElementById('low-stock-count').textContent=String(lowStock.length);
  const list=document.getElementById('low-stock-list');
  list.replaceChildren();
  if(!lowStock.length){
    const empty=document.createElement('p');
    empty.className='rounded-xl bg-b-50 p-4 text-sm text-b-400';
    empty.textContent='No low-stock items.';
    list.append(empty);
  }else{
    lowStock.forEach(item=>{
      const row=document.createElement('div');
      row.className='flex items-center justify-between gap-3 rounded-xl bg-amber-50 p-3';
      const name=document.createElement('span');
      name.className='min-w-0 truncate text-sm font-bold text-b-700';
      name.textContent=item.name||'Inventory item';
      const quantity=document.createElement('span');
      quantity.className='shrink-0 rounded-lg bg-white px-2 py-1 text-xs font-black text-amber-700';
      quantity.textContent=`${Number(item.qty)||0} ${item.unit||''}`;
      row.append(name,quantity);
      list.append(row);
    });
  }
  renderDashboardSalesChart(orders);
}

function renderCustomers(){
  const orders=gd('orders');
  const customers=new Map();
  orders.forEach(order=>{
    const customer=order.customer||{};
    const name=String(customer.name||'').trim();
    const phone=String(customer.phone||'').trim();
    const address=String(customer.address||'').trim();
    const payment=String(customer.payment||'').trim();
    if(!name&&!phone&&!address)return;
    const phoneKey=phone.replace(/\D/g,'');
    const key=phoneKey||`${name.toLocaleLowerCase()}|${address.toLocaleLowerCase()}`;
    const record=customers.get(key)||{name,phone,address,payment,orders:[],latestAt:''};
    record.orders.push(order);
    if(!record.latestAt||new Date(order.createdAt||0)>new Date(record.latestAt)){
      record.name=name||record.name;
      record.phone=phone||record.phone;
      record.address=address||record.address;
      record.payment=payment||record.payment;
      record.latestAt=order.createdAt||'';
    }
    customers.set(key,record);
  });
  const list=document.getElementById('admin-customer-list');
  const count=document.getElementById('customer-count');
  if(count)count.textContent=String(customers.size);
  if(!list)return;
  list.replaceChildren();
  if(!customers.size){
    const empty=document.createElement('p');
    empty.className='col-span-full rounded-2xl border border-b-200/50 bg-white p-8 text-center text-sm text-b-400';
    empty.textContent='No customer details yet. Customer records appear when checkout requests are saved.';
    list.append(empty);
    return;
  }
  [...customers.values()].sort((a,b)=>new Date(b.latestAt||0)-new Date(a.latestAt||0)).forEach(customer=>{
    const deliveredSpend=customer.orders.filter(order=>order.status==='delivered')
      .reduce((sum,order)=>sum+(Number(order.total)||0),0);
    const card=document.createElement('article');
    card.className='rounded-2xl border border-b-200/50 bg-white p-5';
    const heading=document.createElement('div');
    heading.className='mb-3 flex items-center gap-3';
    const avatar=document.createElement('span');
    avatar.className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 font-black text-red-600';
    avatar.textContent=(customer.name||'?').charAt(0).toUpperCase();
    const name=document.createElement('h4');
    name.className='min-w-0 truncate font-black';
    name.textContent=customer.name||'Customer';
    heading.append(avatar,name);
    const details=document.createElement('div');
    details.className='space-y-2 text-sm text-b-600';
    const phone=document.createElement('p');
    phone.textContent=customer.phone||'No phone provided';
    const address=document.createElement('p');
    address.className='break-words text-xs text-b-500';
    address.textContent=customer.address||'No address provided';
    const payment=document.createElement('p');
    payment.className='text-xs text-b-500';
    payment.textContent=customer.payment?`Preferred payment: ${customer.payment}`:'Payment method not recorded';
    const summary=document.createElement('p');
    summary.className='border-t border-b-100 pt-3 text-xs font-bold text-b-500';
    summary.textContent=`${customer.orders.length} order${customer.orders.length===1?'':'s'} · Delivered spend Rs.${deliveredSpend.toLocaleString()}`;
    details.append(phone,address,payment,summary);
    card.append(heading,details);
    list.append(card);
  });
}

// ──── ADMIN: ORDERS ────
