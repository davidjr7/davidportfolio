
//Dark Mode Toggle Script
function toggleDarkMode() {
    const body = document.body;
    const themeBtn = document.getElementById('themeBtn');
    const themeText = document.getElementById('themeText');
    const moonIcon = themeBtn.querySelector('i');
    
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        themeText.textContent = 'Light Mode';
        moonIcon.className = 'fa fa-sun-o';
        themeBtn.style.background = '#f0f0f0';
        themeBtn.style.color = '#333';
    } else {
        themeText.textContent = 'Dark Mode';
        moonIcon.className = 'fa fa-moon-o';
        themeBtn.style.background = '#333';
        themeBtn.style.color = '#fff';
    }
}