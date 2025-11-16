// Minimal JavaScript to make the page interactive
(function () {
  const toggleBtn = document.getElementById('toggleThemeBtn');
  const changeTitleBtn = document.getElementById('changeTitleBtn');
  const titleInput = document.getElementById('titleInput');
  const pageTitle = document.getElementById('pageTitle');
  const showInfoBtn = document.getElementById('showInfoBtn');
  const infoBox = document.getElementById('infoBox');
  const mainImage = document.getElementById('mainImage');

  // Toggle dark/light theme
  toggleBtn.addEventListener('click', function () {
    document.body.classList.toggle('dark');
    const pressed = this.getAttribute('aria-pressed') === 'true';
    this.setAttribute('aria-pressed', String(!pressed));
    this.textContent = document.body.classList.contains('dark') ? 'Toggle Light' : 'Toggle Dark';
  });

  // Change page title from input
  changeTitleBtn.addEventListener('click', function () {
    const text = titleInput.value.trim();
    if (text.length === 0) {
      alert('Please type a title into the input field first.');
      return;
    }
    pageTitle.textContent = text;
    titleInput.value = '';
  });

  // Show/hide info box
  showInfoBtn.addEventListener('click', function () {
    const showing = infoBox.style.display !== 'none';
    infoBox.style.display = showing ? 'none' : 'block';
    this.textContent = showing ? 'Show Info' : 'Hide Info';
  });

  // Image click to toggle bigger size (simple interactive effect)
  let enlarged = false;
  mainImage.addEventListener('click', function () {
    enlarged = !enlarged;
    if (enlarged) {
      this.style.transform = 'scale(1.15)';
      this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
    } else {
      this.style.transform = '';
      this.style.boxShadow = '';
    }
  });

})();