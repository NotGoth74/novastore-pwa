Nova.getProducts().then(products=>{document.querySelector('#featured-products').innerHTML=products.filter(p=>p.etiqueta).slice(0,4).map(Nova.productCard).join('')});
