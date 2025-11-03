// Simple toggle for mobile navigation
document.addEventListener('DOMContentLoaded', function(){
  const btn = document.getElementById('menuBtn');
  const navList = document.querySelector('.nav-list');
  if(!btn) return;
  btn.addEventListener('click', function(){
    if(navList.style.display === 'flex') navList.style.display = 'none';
    else navList.style.display = 'flex';
  });
});