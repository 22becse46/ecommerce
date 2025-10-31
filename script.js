window.addEventListener('scroll', () => {
  const btn = document.getElementById('scrollTop');
  if(!btn) return;
  btn.style.display = window.scrollY > 200 ? 'block' : 'none';
});
function scrollTopFunc(){ window.scrollTo({top:0,behavior:'smooth'}); }
function addToCartAlert(){ alert('Item added to cart! (Demo)'); }
