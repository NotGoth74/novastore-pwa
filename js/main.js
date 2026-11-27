(()=>{
 'use strict';
 const KEY='nova-carrito';
 const $=selector=>document.querySelector(selector);
 const toMoney=n=>new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0}).format(n);
 const safeText=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 let productsPromise;
 function getProducts(){if(!productsPromise){productsPromise=fetch('data/productos.json').then(r=>{if(!r.ok)throw Error('Error al cargar productos');return r.json()}).catch(()=>window.PRODUCTOS_RESPALDO||[])}return productsPromise}
 function getCart(){try{const cart=JSON.parse(localStorage.getItem(KEY)||'{}');return cart&&typeof cart==='object'&&!Array.isArray(cart)?cart:{}}catch{return {}}}
 function saveCart(cart){try{localStorage.setItem(KEY,JSON.stringify(cart))}catch{}updateCount();document.dispatchEvent(new CustomEvent('nova:cart-change'))}
 function updateCount(){const total=Object.values(getCart()).reduce((sum,n)=>sum+Number(n||0),0);const count=$('#cart-count');if(count){count.textContent=total;count.hidden=!total}}
 function addItem(id,qty=1){const c=getCart();c[id]=Math.min(99,Math.max(0,(Number(c[id])||0)+Number(qty)));saveCart(c);toast('Producto añadido al carrito ✓')}
 function setQty(id,qty){const c=getCart();const n=Math.max(0,Math.min(99,Math.floor(Number(qty)||0)));if(n===0)delete c[id];else c[id]=n;saveCart(c)}
 function toast(msg){const t=$('#toast');if(!t)return;t.textContent=msg;t.hidden=false;clearTimeout(window.__toastTimer);window.__toastTimer=setTimeout(()=>t.hidden=true,2700)}
 function productCard(p){return `<article class="product-card"><a href="producto.html?id=${encodeURIComponent(p.id)}" class="product-image" aria-label="Ver ${safeText(p.nombre)}"><img src="${safeText(p.imagen)}" alt="${safeText(p.nombre)}" loading="lazy">${p.etiqueta?`<span class="tag">${safeText(p.etiqueta)}</span>`:''}</a><div class="product-content"><div class="category">${safeText(p.categoria)}</div><h3><a href="producto.html?id=${encodeURIComponent(p.id)}">${safeText(p.nombre)}</a></h3><div class="price">${toMoney(p.precio)}</div><div class="product-actions"><a href="producto.html?id=${encodeURIComponent(p.id)}" class="btn btn-outline">Detalles</a><button class="btn btn-primary add-to-cart" data-product-id="${safeText(p.id)}" type="button">+ Agregar</button></div></div></article>`}
 document.addEventListener('click',e=>{const btn=e.target.closest('.add-to-cart');if(btn)addItem(btn.dataset.productId)});
 const themeBtn=$('#theme-toggle');
 function syncTheme(){if(themeBtn){const isDark=document.documentElement.dataset.theme==='dark';themeBtn.textContent=isDark?'☀':'☾';themeBtn.setAttribute('aria-label',isDark?'Cambiar a modo claro':'Cambiar a modo oscuro')}}
 if(themeBtn)themeBtn.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem('nova-tema',next)}catch{}syncTheme()});
 syncTheme();updateCount();
 const menuBtn=$('#menu-toggle');if(menuBtn)menuBtn.addEventListener('click',()=>{const nav=$('#main-nav');const open=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(open))});
 window.Nova={getProducts,getCart,saveCart,addItem,setQty,toast,productCard,toMoney,safeText};
})();
