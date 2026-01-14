import './style.css'
document.getElementById('register').addEventListener('submit',(e)=>{
  e.preventDefault();
  document.getElementById('register').reset();
  document.getElementById('success').classList.remove('d-none')
})
