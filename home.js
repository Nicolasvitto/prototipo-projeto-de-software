// pequeninos handlers da Home
document.getElementById('searchForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  const q = e.currentTarget.querySelector('input[type="search"]').value.trim();
  alert(q ? `Você pesquisou: ${q}` : 'Digite algo para pesquisar :)');
});

function goPro(){
  alert('CTA: ver profissionais (defina o destino depois)');
  return false;
}
function goStores(){
  alert('CTA: encontrar lojas (defina o destino depois)');
  return false;
}
