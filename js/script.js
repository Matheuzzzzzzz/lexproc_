document.addEventListener('DOMContentLoaded', () => {

    // --- Lógica de Tema Escuro/Claro ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        if (themeToggle) { themeToggle.checked = true; }
    } else if (savedTheme === 'light') {
         body.classList.remove('dark-theme');
         if (themeToggle) { themeToggle.checked = false; }
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('change', () => {
            if (themeToggle.checked) {
                body.classList.add('dark-theme');
                localStorage.setItem('theme', 'dark');
            } else {
                body.classList.remove('dark-theme');
                localStorage.setItem('theme', 'light');
            }
        });
    }
});