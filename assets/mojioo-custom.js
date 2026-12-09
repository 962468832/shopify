
document.addEventListener('DOMContentLoaded', function(){
  var slide = document.querySelector('.slideshow__slide');
  if (slide) {
    slide.style.cursor = 'pointer';
    slide.addEventListener('click', function(e){
      if (e.target.closest('a,button')) return;
      window.location.href = '/collections/new-arrivals';
    });
  }
});
