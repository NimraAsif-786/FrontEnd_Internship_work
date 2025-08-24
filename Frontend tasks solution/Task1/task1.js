document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.container');
  const barsIcon = document.querySelector('.lines');
  const crossIcon = document.getElementById('cross');


 

    // Toggle sidebar on bars icon click
  barsIcon.addEventListener('click', () => {
    container.classList.toggle('sidebar-closed');
  });

  // Close sidebar on cross icon click
  crossIcon.addEventListener('click', () => {
    container.classList.add('sidebar-closed');
   
 
  });
});



