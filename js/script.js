const hamburger = document.getElementById('hamburger-btn');
const navbar = document.getElementById('navbar-links')

hamburger.addEventListener('click', function() {
   if (hamburger.textContent == '☰') {
     navbar.style.display = "flex";
     hamburger.textContent = '✕';
     navbar.style.transition = 'all 0.2s ease'
   } else if (hamburger.textContent ==  '✕'){
     navbar.style.display = "none";
     hamburger.textContent = '☰';
     navbar.style.transition = 'all 0.2s ease'

   }
})

// cube
document.addEventListener('DOMContentLoaded', function() {
  let cube = document.querySelector('.cube');
  let grids = document.querySelectorAll('.grid')

  grids.forEach(grid => {
    for(let i=0; i<100;i++) {
      let span = document.createElement
      ('span');
      grid.appendChild(span);
    }
  })
  // Random light cube
  function addRandomActiveClass() {
    grids.forEach(grid => {
      let spans = grid.querySelectorAll
      ('span');
      let randomIndex = Math.floor(Math.random() * spans.length);
      spans[randomIndex].classList.add('active');


      let removeTime = Math.floor(Math.random() * 1000) + 500;
      setTimeout(() =>{
        spans[randomIndex].classList.remove('active');
      }, removeTime)
    });
  }

  function randomInterval() {
    let interval = Math.floor(Math.random() * 200) + 100;
    addRandomActiveClass();
    setTimeout(randomInterval, interval)
  }
  randomInterval();

  document.addEventListener('mousemove', (e) => {
    let x = e.clientX / window.innerWidth - 50;
    let y = e.clientY / window.innerHeight - 50; 
    cube.style.transform = `rotateX(${-y * 360}deg) rotateY(${x * 360}deg)`;
  });
});
// typing
// const special = document.getElementById('special')
// special.textContent = "ocid"
// special.style.content = "ocid"