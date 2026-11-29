function initS(){
  const demoIds = {
    products: new Set(Array.from({length: 19}, (_, index) => `P${index + 1}`)),
    orders: new Set(['O001', 'O002', 'O003']),
    inv: new Set(['I1', 'I2', 'I3', 'I4', 'I5']),
    wk: new Set(['W1', 'W2', 'W3']),
    dlA: new Set(['D1', 'D2', 'D3'])
  };
  for (const [key, ids] of Object.entries(demoIds)) {
    const records = gd(key);
    const cleanRecords = records.filter(record => !ids.has(record.id));
    if (cleanRecords.length !== records.length) sd(key, cleanRecords);
  }
}
function isOrderFromToday(order){
  if(!order.createdAt)return false;
  const createdAt=new Date(order.createdAt);
  return !Number.isNaN(createdAt.getTime())&&createdAt.toDateString()===new Date().toDateString();
}
function migrateRenamedImages(){
  const products=gd('products');
  let changed=false;
  products.forEach((product)=>{
    if(typeof product.image !== 'string' || !/^images\/.+\.jpg$/i.test(product.image))return;
    if(product.image.includes('burger-chicken-eiliv-aceron'))return;
    if(product.image.includes('-200kb.jpg'))return;
    product.image=product.image.replace(/\.jpg$/i,'-200kb.jpg');
    changed=true;
  });
  if(changed)sd('products',products);
}
function seedFoodProducts(){
  migrateRenamedImages();
  if(localStorage.getItem('iff_sample_menu_seeded'))return;
  const products=gd('products');
  const productImages=new Set(products.map(product=>product.image));
  FOOD_IMAGES.forEach((image,index)=>{
    if(productImages.has(image.src))return;
    products.push({
      id:`PHOTO-${String(index+1).padStart(2,'0')}`,
      name:image.name,
      category:image.category,
      price:image.price,
      salePrice:0,
      discount:image.discount,
      offer:image.discount?`${image.discount}% OFF`:'',
      image:image.src,
      description:image.description
    });
  });
  sd('products',products);
  localStorage.setItem('iff_sample_menu_seeded','true');
}
initS();
seedFoodProducts();
renderMenu();
