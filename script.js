const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');

navToggle.addEventListener('click', () =>{
const isOpen = siteNav.classList.toggle('is-open');
navToggle.setAttribute('aria-expanded', isOpen);
});