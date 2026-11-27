(async()=>{
 const all=await Nova.getProducts();
 const $=sel=>document.querySelector(sel);
 const search=$('#filter-search'),category=$('#filter-category'),price=$('#filter-price'),sort=$('#filter-sort');
 const params=new URLSearchParams(location.search);
 const categories=[...new Set(all.map(p=>p.categoria))].sort((a,b)=>a.localeCompare(b,'es'));
 category.innerHTML+=[...categories].map(c=>`<option value="${Nova.safeText(c)}">${Nova.safeText(c)}</option>`).join('');
 if(categories.includes(params.get('categoria')))category.value=params.get('categoria');
 function render(){const term=search.value.trim().toLocaleLowerCase('es');const max=Number(price.value||Infinity);let result=all.filter(p=>(!term||`${p.nombre} ${p.descripcion} ${p.categoria}`.toLocaleLowerCase('es').includes(term))&&(!category.value||p.categoria===category.value)&&p.precio<=max);
 if(sort.value==='price-asc')result.sort((a,b)=>a.precio-b.precio);if(sort.value==='price-desc')result.sort((a,b)=>b.precio-a.precio);if(sort.value==='name')result.sort((a,b)=>a.nombre.localeCompare(b.nombre,'es'));
 $('#results-count').textContent=`${result.length} producto${result.length===1?'':'s'} encontrado${result.length===1?'':'s'}`;
 $('#catalog-products').innerHTML=result.map(Nova.productCard).join('');$('#catalog-empty').hidden=result.length!==0;
 }
 [search,category,price,sort].forEach(el=>el.addEventListener('input',render));
 $('#clear-filters').addEventListener('click',()=>{search.value='';category.value='';price.value='';sort.value='default';render()});render();
})();
