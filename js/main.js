// Product database (custom images)
const PRODUCTS = {
  index: [], // featured items can go here later

  topware: [
    { id: "top-1", name: "Casual Linen Shirt", desc: "Breathable linen shirt for everyday comfort.", price: 1200, img: "https://assets.ajio.com/medias/sys_master/root/20230524/If21/646e250d42f9e729d7aaa165/-473Wx593H-410361504-sik-MODEL.jpg" },
    { id: "top-2", name: "Knitted Sweater", desc: "Warm cozy sweater in cream tone.", price: 1800, img: "https://street9.com/cdn/shop/products/SWT00008673_1.jpg?v=1751976527" },
    { id: "top-3", name: "Cotton Polo", desc: "Classic polo with soft cotton fabric.", price: 900, img: "https://img.tatacliq.com/images/i16//437Wx649H/MP000000021220041_437Wx649H_202402171715111.jpeg" },
    { id: "top-4", name: "Checked Flannel Shirt", desc: "Casual flannel in warm earthy shades.", price: 1500, img: "https://m.media-amazon.com/images/I/81o7sOZ+2aL._UY1100_.jpg" },
    { id: "top-5", name: "Oversized Hoodie", desc: "Soft fleece hoodie in muted brown.", price: 2200, img: "https://nobero.com/cdn/shop/files/Go_through_front.jpg?v=1732862026" },
    { id: "top-6", name: "Crewneck T-Shirt", desc: "Everyday cotton T-shirt in beige.", price: 700, img: "https://assets.myntassets.com/w_412,q_30,dpr_3,fl_progressive,f_webp/assets/images/30313117/2024/7/22/f6a4cdd8-d6b1-4ad2-9f74-7594c4ddb7a81721644493724HELLCATWomenPrintedExtendedSleevesCutOutsT-shirt1.jpg" },
    { id: "top-7", name: "Silk Blouse", desc: "Elegant silk blouse for casual evenings.", price: 2600, img: "https://i.pinimg.com/originals/8a/3a/b7/8a3ab78a271bd79ebf0de8e2cb445967.jpg" },
    { id: "top-8", name: "Denim Jacket", desc: "Classic denim outerwear.", price: 3000, img: "https://png.pngtree.com/png-clipart/20250111/original/pngtree-classic-blue-denim-jacket-trendy-outerwear-design-png-image_19856357.png" },
    { id: "top-9", name: "Thermal Top", desc: "Lightweight yet warm for layering.", price: 1300, img: "https://m.media-amazon.com/images/I/617sreOXMNL._UY1100_.jpg" },
    { id: "top-10", name: "Cardigan", desc: "Soft knitted cardigan with button front.", price: 2000, img: "https://cdn11.bigcommerce.com/s-scgdirr/products/24645/images/82845/B465_-_Atlantic__34041.1632396704.560.850.jpg?c=2" },
    { id: "top-11", name: "Lightweight Knit Sweater", desc: "Soft knit sweater that keeps you cozy without the bulk.", price: 1800, img:"https://charmingcharlie.com/cdn/shop/files/22099496_5ee275ee-d31f-42ac-b691-5c8ebf3ad477.jpg?v=1728929047&width=533"},
    { id: "top-12", name: "Textured Henley Shirt", desc: "Breathable henley with a relaxed fit and subtle detailing..", price: 1000, img:"https://www.dennislingo.com/cdn/shop/files/DLMTSS24029_WN_1.jpg?v=1713525939"}
  ],

  bottomware: [
    { id: "bottom-1", name: "Slim Fit Jeans", desc: "Soft denim with a comfortable stretch.", price: 2200, img: "https://levi.in/cdn/shop/files/001UF0007_1_Front.jpg?v=1726145441" },
    { id: "bottom-2", name: "Cotton Chinos", desc: "Lightweight chinos in cream color.", price: 1800, img: "https://hamercop.com/cdn/shop/products/6017-3612_0ec4704f-94d1-4709-b078-473cd6ae92cf_800x.jpg?v=1678968103" },
    { id: "bottom-3", name: "Linen Trousers", desc: "Relaxed-fit linen pants.", price: 2400, img: "https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/30063126/2024/6/28/7acc3d10-9dc7-44ee-9aea-a725d1499abb1719561316991TheRoadsterLifestyleCoLinenRelaxed-FitRegularTrousers1.jpg" },
    { id: "bottom-4", name: "Casual Shorts", desc: "Knee-length cotton shorts.", price: 1000, img: "https://images-na.ssl-images-amazon.com/images/I/51TaTNKAi6L._SL500_._AC_SL500_.jpg" },
    { id: "bottom-5", name: "Cargo Pants", desc: "Functional cargo style with pockets.", price: 2100, img: "https://m.media-amazon.com/images/I/71HjBty9k7L._UY350_.jpg" },
    { id: "bottom-6", name: "Sweatpants", desc: "Cozy fleece joggers.", price: 1500, img: "https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/2025/MARCH/24/8anVwYDB_5a4d3f335b9a47c0adeefc3e11d25792.jpg" },
    { id: "bottom-7", name: "Wide-Leg Pants", desc: "Trendy loose fit for comfort.", price: 2300, img: "https://www.lindsaysilberman.com/wp-content/uploads/2023/05/Tezza-1193-1-1140x1425.jpg" },
    { id: "bottom-8", name: "Pencil Skirt", desc: "Chic skirt in muted brown.", price: 1700, img: "https://www.berrylush.com/cdn/shop/files/1_82af1d6c-abe2-462f-beed-ba4ae5434e9a.jpg?v=1752842032&width=1445" },
    { id: "bottom-9", name: "Denim Skirt", desc: "Classic A-line denim skirt.", price: 1600, img: "https://showoffff.in/cdn/shop/files/LT-SS-10953_Blue_1.jpg?v=1749021597" },
    { id: "bottom-10", name: "Leggings", desc: "Stretchy leggings for daily wear.", price: 900, img: "https://thedancebible.com/cdn/shop/products/Printed_Legging_6_4.jpg?v=1678198171" },
    { id: "bottom-11", name: "Stretch Slim Trousers", desc: "Tailored trousers with added stretch for all-day comfort.", price: 1200, img:"https://cdn17.nnnow.com/web-images/large/styles/QUYQYAD4G4R/1721656484583/1.jpg"},
    { id: "bottom-12", name: "Tapered Jogger Pants", desc: "Modern joggers with a streamlined fit and all-day ease.", price: 1100, img:"https://di2ponv0v5otw.cloudfront.net/posts/2024/04/19/6622a8b369ef1a24f789abff/m_6622a943d399ff2ec4d94f8a.jpeg"}
  ],

  electronics: [
    { id: "el-1", name: "Wireless Headphones", desc: "Noise cancelling, long battery life.", price: 3500, img: "https://m.media-amazon.com/images/I/51FNnHjzhQL._UF1000,1000_QL80_.jpg" },
    { id: "el-2", name: "Smartwatch", desc: "Track health & stay connected.", price: 4500, img: "https://temptindia.com/cdn/shop/files/Artboard1_3adff1c4-550f-4c4d-ab5d-674c74b8e68a.png?v=1727173896" },
    { id: "el-3", name: "Bluetooth Speaker", desc: "Compact, powerful sound.", price: 2800, img: "https://avstore.in/cdn/shop/files/2.AVStore-JBL-PartyBox-110-160W-Portable-Wireless-Speaker-Front-Left-Angled-View.jpg?v=1682411625&width=2000" },
    { id: "el-4", name: "Tablet", desc: "10-inch display, lightweight.", price: 12000, img: "https://m.media-amazon.com/images/I/61qwQehNiHL._UF1000,1000_QL80_.jpg" },
    { id: "el-5", name: "Laptop Sleeve", desc: "Protective sleeve in soft fabric.", price: 800, img: "https://craftandglory.in/cdn/shop/products/DSC04077-01_35916649-2ed3-4ec2-8615-4b722a50aed2.jpg?v=1660736076&width=1946" },
    { id: "el-6", name: "Wireless Mouse", desc: "Ergonomic and portable.", price: 1200, img: "https://m.media-amazon.com/images/I/51vMo-pHZ5L.jpg" },
    { id: "el-7", name: "Portable Charger", desc: "10000mAh fast charging.", price: 1500, img: "https://media.wired.com/photos/6504b2a1afe02332db973557/4:3/w_960,c_limit/Ugreen_Power_Bank-SOURCE-Ugreen-Gear.jpg" },
    { id: "el-8", name: "DSLR Camera", desc: "Capture stunning shots.", price: 38000, img: "https://5.imimg.com/data5/BK/IR/MY-13169908/nikon-dslr-camera.jpg" },
    { id: "el-9", name: "E-Reader", desc: "Carry thousands of books.", price: 7500, img: "https://platform.theverge.com/wp-content/uploads/sites/2/2025/04/Amazon-Kindle-2024-Products-Table-Image.jpg?quality=90&strip=all&crop=0%2C0%2C100%2C100&w=2400" },
    { id: "el-10", name: "Bluetooth Earbuds", desc: "Lightweight with charging case.", price: 2200, img: "https://www.boat-lifestyle.com/cdn/shop/files/ACCGNFV3VGRBUHTQ_0_1024x.jpg?v=1727670252" },
    { id: "el-11", name: "Wired Headphone", desc: "Durable headphones with rich sound and plug-and-play ease.", price:500, img:"https://blaupunktaudio.in/cdn/shop/files/em06-wired-earphone-black-blaupunkt-india-1.png?v=1710492832"},
    { id: "el-12", name: "Laptop", desc: "Powerful and portable computer built for productivity anywhere.", price: 70000, img:"https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/dell-plus/db16255/media-gallery/non-touch/laptop-dell-plus-db16255nt-ice-bl-fpr-gallery-5.psd?fmt=png-alpha&pscan=auto&scl=1&hei=804&wid=979&qlt=100,1&resMode=sharp2&size=979,804&chrss=full"}
  ],

  accessories: [
    { id: "acc-1", name: "Leather Wallet", desc: "Minimalist brown leather wallet.", price: 1200, img: "https://urbanforest.co.in/cdn/shop/files/A7402041.jpg?v=1733571068" },
    { id: "acc-2", name: "Wool Scarf", desc: "Soft scarf in beige tone.", price: 900, img: "https://www.kilmora.in/wp-content/uploads/2024/01/CX84-II-1b-scaled.jpg" },
    { id: "acc-3", name: "Canvas Tote Bag", desc: "Eco-friendly shopping bag.", price: 700, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZPoMdgs8Wzo7NdSQYNkFBvm49icEFROqbdQ&s" },
    { id: "acc-4", name: "Sunglasses", desc: "UV protected casual shades.", price: 1500, img: "https://eyejack.in/cdn/shop/files/17001pcl745-1.jpg?v=1745665949" },
    { id: "acc-5", name: "Wrist Watch", desc: "Classic analog design.", price: 3500, img: "https://m.media-amazon.com/images/I/61XttZQcf2L.jpg" },
    { id: "acc-6", name: "Wool Beanie", desc: "Cozy beanie in muted brown.", price: 800, img: "https://i0.wp.com/hillyarns.in/wp-content/uploads/2023/08/1000012044.jpg?fit=3056%2C3056&ssl=1" },
    { id: "acc-7", name: "Belt", desc: "Durable leather belt.", price: 1100, img: "https://teakwoodleathers.com/cdn/shop/files/T_BT_W_27_GLBL_1080x.jpg?v=1750933548" },
    { id: "acc-8", name: "Bracelet", desc: "Minimal metal bracelet.", price: 950, img: "https://asthetika.in/cdn/shop/files/AC24-139_22ff98fd-faa0-4210-97cb-ea427aa77392_1200x1200.jpg?v=1729749701" },
    { id: "acc-9", name: "Backpack", desc: "Casual backpack in warm tone.", price: 2600, img: "https://m.media-amazon.com/images/I/71jPt4ZRG+L._UY1000_.jpg" },
    { id: "acc-10", name: "Cap", desc: "Cotton baseball cap.", price: 600, img: "https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/22290530/2024/11/29/6dadad7a-2300-4dd7-8949-01709ae49f2b1732886999716-CULT-Brand-Logo-Printed-Adjustable-Baseball-Sports-Cap-47717-1.jpg" },
    { id: "acc-11", name: "Keychain", desc: "Compact keychain for everyday convenience and style.", price: 300, img:"https://images-cdn.ubuy.co.in/65705b558311aa30913a64e7-kuromi-keychain-ornaments-cute-cartoon.jpg"},
    { id: "acc-12", name: "Duffel Bag", desc: "Versatile travel bag designed for weekends and workouts.", price: 2600, img:"https://rukminim2.flixcart.com/image/480/640/xif0q/duffel-bag/x/p/i/-original-imahfz23gqvuccwg.jpeg?q=90"}
  ],

  itenaries: [
    { id: "itn-1", name: "Weekend Getaway", desc: "Quick escape packed with relaxation and local experiences.", price: 5500, img: "https://images.financialexpressdigital.com/2020/06/weekend-getaways.jpg" },
    { id: "itn-2", name: "Adventure Trek ", desc: "Thrilling outdoor journey through scenic trails and peaks.", price: 6000, img: "https://wildcraft.com/media/mageplaza/blog/post/t/h/the_most_beautiful_hiking_trails_in_india.png" },
    { id: "itn-3", name: "City Explorer", desc: "Immersive urban trip filled with culture, food, and sights..", price: 4000, img: "https://media.timeout.com/images/106210129/750/562/image.jpg" },
    { id: "itn-4", name: "Beach Retreat", desc: "Laid-back coastal escape with sun, sand, and serenity.", price: 7000, img: "https://www.bharatvarshayatra.com/wp-content/uploads/2023/12/10-Must-Visit-Beaches-in-India.jpg" }
  ],

  index: [
  { id: "f1", name: "Featured Hoodie", desc: "Cozy fleece hoodie.", price: 2200, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjvXjDdIO43vtGREy-hmgwmuwhyARLhyoqAA&s" },
  { id: "f2", name: "Featured Backpack", desc: "Stylish everyday backpack.", price: 2600, img: "https://assets.ajio.com/medias/sys_master/root/20220520/zPF2/6286e4cdaeb26921afae11c1/-473Wx593H-469200722-black-MODEL.jpg" }
],

};


function generateProducts(prefix, n){
  const arr = [];
  for(let i=1;i<=n;i++){
    arr.push({
      id: `${prefix}-${i}`,
      name: `${prefix} Item ${i}`,
      desc: `Comfortable ${prefix.toLowerCase()} item.`,
      price: (Math.round((500 + Math.random()*4500)/10)*10), // rupees
      img: `https://picsum.photos/seed/${encodeURIComponent(prefix+'-'+i)}/400/400`
    });
  }
  return arr;
}
function generateItineraries(n){
  const arr = [];
  for(let i=1;i<=n;i++) arr.push({id:`itn-${i}`, name:`Cozy Getaway ${i}`, desc:`3-day curated trip with cozy stays.`, price:5000+i*500, img:`https://picsum.photos/seed/itn-${i}/400/400`});
  return arr;
}


function getAllProductsList(){
  // flatten all category arrays into a single list with category field
  const cats = ['topware','bottomware','electronics','footwear','accessories'];
  let out = [];
  cats.forEach(c=>{
    const arr = PRODUCTS[c] || [];
    arr.forEach(p=> out.push(Object.assign({}, p, {category: c})));
  });
  // include any items in PRODUCTS.index as well
  if(Array.isArray(PRODUCTS.index)) PRODUCTS.index.forEach(p=> out.push(Object.assign({}, p, {category: 'featured'})));
  return out;
}

function renderProductsPreview(page){
  const grid = document.getElementById('product-grid');
  if(!grid) return;
  // get controls
  const search = (document.getElementById('search-input') && document.getElementById('search-input').value.toLowerCase()) || '';
  const category = (document.getElementById('category-select') && document.getElementById('category-select').value) || 'all';
  const sort = (document.getElementById('sort-select') && document.getElementById('sort-select').value) || 'default';

  let list = getAllProductsList();

  // Apply category filter
  if(category && category !== 'all'){
    list = list.filter(p=> p.category === category);
  }

  // Apply search filter
  if(search){
    list = list.filter(p=> p.name.toLowerCase().includes(search));
  }

  // Apply sort
  if(sort === 'low'){
    list.sort((a,b)=> a.price - b.price);
  } else if(sort === 'high'){
    list.sort((a,b)=> b.price - a.price);
  }

  // If no filters are active and there are many items, keep top 12 for featured view
  if(!search && (category==='all' || !category) && sort==='default'){
    list = list.slice(0,12);
  }

  grid.innerHTML = list.map(p=>productCardHTML(p)).join('') || '<div class="col-12 text-muted">No products match your search.</div>';
  attachProductEvents();
}

// Wire up controls to re-render live
document.addEventListener('DOMContentLoaded', ()=>{
  const s = document.getElementById('search-input');
  const c = document.getElementById('category-select');
  const so = document.getElementById('sort-select');
  if(s) s.addEventListener('input', ()=> renderProductsPreview('index'));
  if(c) c.addEventListener('change', ()=> renderProductsPreview('index'));
  if(so) so.addEventListener('change', ()=> renderProductsPreview('index'));
});

function renderProductsForPage(page){
  const grid = document.getElementById('product-grid-'+page);
  const list = PRODUCTS[page] || [];
  if(!grid) return;
  grid.innerHTML = list.map(p=>productCardHTML(p)).join('');
  attachProductEvents();
}

function productCardHTML(p){
  return `
    <div class="col-6 col-md-4 col-lg-3 mb-4">
      <div class="card product-card p-3 h-100">
        <div class="prod-img-wrap mb-3"><img src="${p.img}" class="product-img"></div>
        <h6>${p.name}</h6><p class="text-muted small">${p.desc}</p>
        <div class="d-flex justify-content-between align-items-center mt-auto">
          <div><div class="fw-bold text-warm">₹${p.price}</div></div>
          <div>
            <button class="btn btn-sm btn-warm add-cart" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-img="${p.img}">Add</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function attachProductEvents(){
  document.querySelectorAll('.add-cart').forEach(b=>{
    b.addEventListener('click', ()=>{
      const user = localStorage.getItem('cozy_user');
      if(!user){ alert('Please login/signup first.'); window.location='login.html'; return; }
      const id=b.dataset.id; const name=b.dataset.name; const price=parseFloat(b.dataset.price); const img=b.dataset.img;
      addToCart({id,name,price,img},1);
    });
  });
}

function getCart(){ return JSON.parse(localStorage.getItem('cozy_cart')||'[]'); }
function saveCart(c){ localStorage.setItem('cozy_cart', JSON.stringify(c)); updateCartCount(); }
function addToCart(item, qty=1){
  const cart=getCart(); const existing=cart.find(x=>x.id===item.id);
  if(existing){ existing.qty+=qty; } else{ cart.push({...item,qty}); }
  saveCart(cart);
  alert(item.name+" added to cart");
}

function removeFromCart(id) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== id);
  saveCart(cart);
  renderCart(); // refresh the cart view
}

function checkout(total) {
  const taxRate = 0.18; // 18% GST
  const tax = total * taxRate;
  const grandTotal = total + tax;

  // Simple billing summary
  const billHTML = `
    <div class="checkout-summary" style="background:#fffbea; border-radius:12px; padding:20px; box-shadow:0 0 10px rgba(0,0,0,0.1);">
      <h4 class="mb-3">Final Billing Summary</h4>
      <p>Subtotal: ₹${total}</p>
      <p>GST (18%): ₹${tax.toFixed(2)}</p>
      <hr>
      <h5>Grand Total: ₹${grandTotal.toFixed(2)}</h5>
      <button id="confirm-checkout" class="btn btn-primary mt-3">Confirm Purchase</button>
    </div>
  `;

  const cont = document.getElementById('cart-container');
  cont.innerHTML = billHTML;

  // Confirm button clears cart
  document.getElementById('confirm-checkout').addEventListener('click', () => {
    alert('✅ Purchase successful! Thank you for shopping.');
    localStorage.removeItem('cart');
    renderCart();
  });
}

function updateCartCount(){ const c=getCart().reduce((s,i)=>s+i.qty,0); document.querySelectorAll('#cart-count').forEach(el=>{if(el) el.textContent=c;}); }
function renderCart() {
  updateCartCount();
  const cont = document.getElementById('cart-container');
  const cart = getCart();
  if (!cont) return;

  if (cart.length === 0) {
    cont.innerHTML = '<div class="alert alert-info">Your cart is empty.</div>';
    return;
  }

  let html = '<table class="table"><thead><tr><th>Product</th><th>Price</th><th>Qty</th><th>Subtotal</th><th>Action</th></tr></thead><tbody>';
  let total = 0;

  cart.forEach((it, idx) => {
    const sub = it.price * it.qty;
    total += sub;
    html += `
      <tr>
        <td>${it.name}</td>
        <td>₹${it.price}</td>
        <td>${it.qty}</td>
        <td>₹${sub}</td>
        <td><button class="btn btn-sm btn-danger remove-item" data-id="${it.id}">Remove</button></td>
      </tr>`;
  });

  html += `
  </tbody></table>
  <div class="text-end fs-5 mb-3">Total: <strong>₹${total}</strong></div>
  <div class="text-end">
    <button id="checkout-btn" class="btn btn-success">Proceed to Checkout</button>
  </div>`;
cont.innerHTML = html;

// Attach remove buttons
document.querySelectorAll('.remove-item').forEach(btn => {
  btn.addEventListener('click', () => {
    removeFromCart(btn.dataset.id);
  });
});

// Checkout button event
const checkoutBtn = document.getElementById('checkout-btn');
if (checkoutBtn) {
  checkoutBtn.addEventListener('click', () => {
    checkout(total);
  });
}
}



function validatePassword(pw){
  if(pw.length<8) return {ok:false,message:'Password must be at least 8 chars'};
  if(!/[A-Z]/.test(pw)) return {ok:false,message:'Include uppercase letter'};
  if(!/[a-z]/.test(pw)) return {ok:false,message:'Include lowercase letter'};
  if(!/[0-9]/.test(pw)) return {ok:false,message:'Include number'};
  if(!/[!@#\$%\^&\*(),.?":{}|<>]/.test(pw)) return {ok:false,message:'Include special char'};
  return {ok:true};
}
window.validatePassword=validatePassword;
document.addEventListener('DOMContentLoaded',()=>updateCartCount());


// Toggle auth links (login/logout)
document.addEventListener('DOMContentLoaded', ()=>{
  const authLinks = document.getElementById('auth-links');
  if(!authLinks) return;
  const user = localStorage.getItem('cozy_user');
  if(user){
    authLinks.innerHTML = '<button class="btn btn-outline-warm" id="logout-btn">Logout</button>';
    document.getElementById('logout-btn').addEventListener('click', ()=>{
      localStorage.removeItem('cozy_user');
      localStorage.removeItem('cozy_cart');
      window.location='index.html';
    });
  }
});


// Mock checkout and order saving
function checkout(){
  const cart = getCart();
  if(cart.length===0){ alert("Your cart is empty."); return; }
  const total = cart.reduce((s,it)=>s+it.price*it.qty,0);
  let orders = JSON.parse(localStorage.getItem('cozy_orders')||'[]');
  orders.push({items:cart, total:total, date:new Date().toISOString()});
  localStorage.setItem('cozy_orders', JSON.stringify(orders));
  localStorage.removeItem('cozy_cart');
  updateCartCount();
  alert("Order placed successfully!");
  window.location='account.html';
}




















