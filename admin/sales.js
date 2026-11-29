function rSa(){
  const orders=gd('orders'),delivered=orders.filter(order=>order.status==='delivered');
  const sales=delivered.reduce((sum,order)=>sum+(Number(order.total)||0),0);
  document.getElementById('st1').textContent='Rs.'+sales.toLocaleString();
  document.getElementById('st2').textContent=String(delivered.length);
  document.getElementById('st3').textContent=String(orders.filter(isOrderFromToday).length);

  const days=Array.from({length:7},(_,index)=>{
    const date=new Date();
    date.setHours(0,0,0,0);
    date.setDate(date.getDate()-(6-index));
    const total=delivered.reduce((sum,order)=>{
      const deliveredAt=new Date(order.deliveredAt||order.createdAt||'');
      return !Number.isNaN(deliveredAt.getTime())&&deliveredAt.toDateString()===date.toDateString()
        ?sum+(Number(order.total)||0):sum;
    },0);
    return{date,total};
  });
  const maxSales=Math.max(1,...days.map(day=>day.total));
  const chart=document.getElementById('sales-chart');
  chart.innerHTML=days.map(day=>{
    const height=day.total?Math.max(6,Math.round(day.total/maxSales*100)):0;
    const label=day.date.toLocaleDateString(undefined,{weekday:'short'});
    return `<div class="flex min-w-0 flex-col items-center gap-2" title="${label}: Rs.${day.total.toLocaleString()}"><div class="flex h-36 w-full items-end rounded-lg bg-b-50 p-1"><div class="w-full rounded-md bg-red-500" style="height:${height}%"></div></div><span class="text-[10px] font-bold text-b-500">${label}</span><span class="text-[9px] text-b-400">Rs.${day.total.toLocaleString()}</span></div>`;
  }).join('');
  chart.setAttribute('aria-label',`Delivered sales for the last seven days: ${days.map(day=>`${day.date.toLocaleDateString()}: Rs.${day.total}`).join(', ')}`);
}

function getTrackedOrderProfit(order){
  const items=Array.isArray(order.items)?order.items:[];
  if(!items.length||items.some(item=>item.unitCost==null||!Number.isFinite(Number(item.unitCost))))return null;
  const itemRevenue=items.reduce((sum,item)=>sum+(Number(item.price)||0)*(Number(item.qty)||0),0);
  const itemCost=items.reduce((sum,item)=>sum+Number(item.unitCost)*(Number(item.qty)||0),0);
  const revenue=Number.isFinite(Number(order.subtotal))?Number(order.subtotal):itemRevenue;
  return revenue-(Number(order.discount)||0)-itemCost;
}

function renderDashboardSalesChart(orders){
  const delivered=orders.filter(order=>order.status==='delivered');
  const days=Array.from({length:7},(_,index)=>{
    const date=new Date();
    date.setHours(0,0,0,0);
    date.setDate(date.getDate()-(6-index));
    const dayOrders=delivered.filter(order=>{
      const deliveredAt=new Date(order.deliveredAt||order.createdAt||'');
      return !Number.isNaN(deliveredAt.getTime())&&deliveredAt.toDateString()===date.toDateString();
    });
    const sales=dayOrders.reduce((sum,order)=>sum+(Number(order.total)||0),0);
    const trackedOrders=dayOrders.map(order=>getTrackedOrderProfit(order)).filter(profit=>profit!==null);
    const profit=trackedOrders.reduce((sum,value)=>sum+value,0);
    return{date,sales,profit,trackedCount:trackedOrders.length,orderCount:dayOrders.length};
  });
  const maxValue=Math.max(1,...days.flatMap(day=>[day.sales,day.profit]));
  const chart=document.getElementById('dashboard-sales-chart');
  chart.innerHTML=days.map(day=>{
    const salesHeight=day.sales?Math.max(4,Math.round(day.sales/maxValue*100)):0;
    const profitHeight=day.profit>0?Math.max(4,Math.round(day.profit/maxValue*100)):0;
    const label=day.date.toLocaleDateString(undefined,{weekday:'short'});
    const profitLabel=day.orderCount===0?'—':day.trackedCount===0?'No cost':`Rs.${Math.round(day.profit).toLocaleString()}${day.trackedCount<day.orderCount?'*':''}`;
    return `<div class="flex min-w-0 flex-col items-center gap-2" title="${label}: Sales Rs.${day.sales.toLocaleString()}, estimated profit ${profitLabel}"><div class="flex h-36 w-full items-end justify-center gap-1 rounded-lg bg-b-50 p-1"><div class="w-2/5 rounded-md bg-red-500" style="height:${salesHeight}%"></div><div class="w-2/5 rounded-md bg-green-500" style="height:${profitHeight}%"></div></div><span class="text-[10px] font-bold text-b-500">${label}</span><span class="text-center text-[9px] leading-3 text-b-400">Rs.${day.sales.toLocaleString()}<br/>${profitLabel}</span></div>`;
  }).join('');
  const partialDays=days.filter(day=>day.trackedCount>0&&day.trackedCount<day.orderCount).length;
  chart.setAttribute('aria-label',`Last seven days. ${days.map(day=>`${day.date.toLocaleDateString()}: sales Rs.${day.sales}, estimated profit ${day.orderCount===0?'no orders':day.trackedCount===0?'cost not set':`Rs.${Math.round(day.profit)}${day.trackedCount<day.orderCount?' partial':''}`}`).join('; ')}${partialDays?' Some profit values exclude orders without cost data.':''}`);
}

// ──── ADMIN: INVENTORY ────
