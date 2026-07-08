let c=+localStorage.getItem('cart')||0;const s=document.getElementById('count');s.textContent=c;function add(){c++;localStorage.setItem('cart',c);s.textContent=c;alert('Added to cart');}
