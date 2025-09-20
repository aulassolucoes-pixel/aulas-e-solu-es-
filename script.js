document.addEventListener('DOMContentLoaded', ()=>{
  document.querySelectorAll('[data-year]').forEach(el=>el.textContent = new Date().getFullYear());
});
function copyText(text){
  navigator.clipboard.writeText(text).then(()=>alert('Copiado: '+text)).catch(()=>prompt('Copie:', text));
}