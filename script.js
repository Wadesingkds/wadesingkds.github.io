// LINKS
fetch("links.json")
.then(res => res.json())
.then(data => {
  let el = document.getElementById("links");

  data.forEach(l => {
    el.innerHTML += `
      <a href="${l.url}" class="btn" target="_blank" rel="noopener">
        <div class="btn-left">
          <i class="${l.icon}"></i>
          ${l.title}
        </div>
        <i class="fas fa-arrow-right"></i>
      </a>
    `;
  });
});

// GALLERY
const gallery = [
  {img:"assets/img/1.webp", link:"https://instagram.com/didik_prasetiadi", alt:"AI Art Portrait"},
  {img:"assets/img/2.webp", link:"https://instagram.com/didik_prasetiadi", alt:"Photography"},
  {img:"assets/img/3.webp", link:"https://instagram.com/didik_prasetiadi", alt:"Creative Work"},
  {img:"assets/img/4.webp", link:"https://instagram.com/didik_prasetiadi", alt:"Lifestyle"}
];

let g = document.getElementById("gallery");

gallery.forEach((item, index) => {
  g.innerHTML += `
    <div class="item">
      <img 
        src="${item.img}" 
        alt="${item.alt}"
        loading="lazy"
        decoding="async"
        onerror="this.style.display='none'"
      >
      <a 
        href="${item.link}" 
        target="_blank"
        aria-label="View ${item.alt}"
        title="View on Instagram"
        rel="noopener">
        <i class="fas fa-arrow-up-right-from-square"></i>
      </a>
    </div>
  `;
});

// SCROLL REVEAL ANIMATION
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -30px 0px'
});

document.querySelectorAll(".reveal").forEach(el => {
  observer.observe(el);
});

// Also trigger cards that use .card class
document.querySelectorAll(".card").forEach(el => {
  observer.observe(el);
});
