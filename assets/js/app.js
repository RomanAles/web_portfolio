(function(){
	const projectsGrid = document.getElementById('projectsGrid');
	const searchInput = document.getElementById('searchInput');
	const tagFilters = document.getElementById('tagFilters');
	const emptyState = document.getElementById('emptyState');
	const clearFiltersBtn = document.getElementById('clearFilters');
	const themeToggle = document.getElementById('themeToggle');

	let allProjects = [];
	let activeTags = new Set();

	function getProjectSlug(project, index) {
		return project.slug || project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `project-${index}`;
	}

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

	function createTagPill(tag){
		const el = document.createElement('button');
		el.className = 'tag';
		el.type = 'button';
		el.textContent = tag;
		el.addEventListener('click', () =>{
			if(activeTags.has(tag)) activeTags.delete(tag); else activeTags.add(tag);
			updateTagUI();
			render();
		});
		return el;
	}
	function updateTagUI(){
		[...tagFilters.children].forEach(child =>{
			if(child.classList.contains('tag')){
				child.classList.toggle('active', activeTags.has(child.textContent));
			}
		});
	}

	function normalize(text){
		return (text || '').toLowerCase();
	}

	function projectMatches(project, query, tags){
		const q = normalize(query);
		const matchesQuery = !q || [project.title, project.description, ...(project.tags||[]), project.stack].filter(Boolean).join(' ').toLowerCase().includes(q);
		const matchesTags = tags.size === 0 || (project.tags||[]).some(t => tags.has(t));
		return matchesQuery && matchesTags;
	}

	function cardTemplate(project, index){
		const slug = getProjectSlug(project, index);
		const wrapper = document.createElement('a');
		wrapper.className = 'card';
		wrapper.href = `project.html?id=${index}`;
		wrapper.innerHTML = `
			<div class="card-media">
				<img src="${project.image || 'assets/img/placeholder.svg'}" alt="${project.title} screenshot">
			</div>
			<div class="card-body">
				<h3 class="card-title">${project.title}</h3>
				<p class="card-desc">${project.description || ''}</p>
				<div class="chipset">${(project.tags||[]).map(t=>`<span class="chip">${t}</span>`).join('')}</div>
				<div class="card-actions">
					<span class="btn">View Project →</span>
				</div>
			</div>
		`;
		return wrapper;
	}

	function render(){
		const q = searchInput.value || '';
		const filtered = allProjects.filter(p => projectMatches(p, q, activeTags));
		projectsGrid.innerHTML = '';
		filtered.forEach((p, i) => {
			const originalIndex = allProjects.indexOf(p);
			projectsGrid.appendChild(cardTemplate(p, originalIndex));
		});
		emptyState.hidden = filtered.length > 0;
	}

	function collectAllTags(projects){
		const set = new Set();
		projects.forEach(p => (p.tags||[]).forEach(t => set.add(t)));
		return [...set].sort((a,b)=>a.localeCompare(b));
	}

	async function loadProjects(){
		try{
			const res = await fetch('assets/data/projects.json', {cache:'no-store'});
			if(!res.ok) throw new Error('Failed to load projects');
			const data = await res.json();
			allProjects = data.projects || [];
			// Tags UI
			tagFilters.innerHTML = '';
			collectAllTags(allProjects).forEach(tag => tagFilters.appendChild(createTagPill(tag)));
			render();
		}catch(err){
			projectsGrid.innerHTML = '<p style="color:#ef4444">Unable to load projects.</p>';
			console.error(err);
		}
	}

	// Events
	if(searchInput) searchInput.addEventListener('input', ()=> render());
	if(clearFiltersBtn) clearFiltersBtn.addEventListener('click', ()=>{
		activeTags.clear();
		searchInput.value = '';
		updateTagUI();
		render();
	});
	if(themeToggle) themeToggle.addEventListener('click', toggleTheme);

	// Init
	if(themeToggle) setTheme(getStoredTheme());
	if(projectsGrid) loadProjects();
})();


