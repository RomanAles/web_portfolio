(function(){
	const themeToggle = document.getElementById('themeToggle');
	if(!themeToggle) return;

	function getStoredTheme(){
		try{ return localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'); }catch{return 'dark'}
	}
	function setTheme(theme){
		document.documentElement.setAttribute('data-theme', theme);
		try{ localStorage.setItem('theme', theme); }catch{}
		themeToggle.textContent = theme === 'light' ? '🌞' : '🌙';
	}

	function toggleTheme(){
		const next = (document.documentElement.getAttribute('data-theme') === 'light') ? 'dark' : 'light';
		setTheme(next);
	}

	themeToggle.addEventListener('click', toggleTheme);
	setTheme(getStoredTheme());
})();

