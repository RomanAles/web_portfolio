(async function(){
	const urlParams = new URLSearchParams(window.location.search);
	const projectId = parseInt(urlParams.get('id'));

	if(isNaN(projectId)){
		document.getElementById('articleContent').innerHTML = '<div class="error"><h2>Project Not Found</h2><p>The requested project could not be found.</p><a href="index.html" class="btn">Back to Projects</a></div>';
		return;
	}

	try{
		const res = await fetch('assets/data/projects.json');
		if(!res.ok) throw new Error('Failed to load projects');
		const data = await res.json();
		const projects = data.projects || [];
		
		if(projectId < 0 || projectId >= projects.length){
			document.getElementById('articleContent').innerHTML = '<div class="error"><h2>Project Not Found</h2><p>The requested project could not be found.</p><a href="index.html" class="btn">Back to Projects</a></div>';
			return;
		}

		const project = projects[projectId];
		
		document.getElementById('articleTitle').textContent = project.title;
		document.getElementById('articleDescription').textContent = project.description || '';
		document.getElementById('articleImage').src = project.image || 'assets/img/placeholder.svg';
		document.getElementById('articleImage').alt = project.title + ' screenshot';
		
		if(project.stack){
			document.getElementById('articleStack').textContent = project.stack;
		}
		
		const tagsContainer = document.getElementById('articleTags');
		tagsContainer.innerHTML = '';
		(project.tags || []).forEach(tag => {
			const span = document.createElement('span');
			span.className = 'chip';
			span.textContent = tag;
			tagsContainer.appendChild(span);
		});
		
		if(project.content){
			const body = document.getElementById('articleBody');
			const lines = project.content.split('\n');
			let html = '';
			let inList = false;
			
			lines.forEach(line => {
				if(line.startsWith('## ')){
					if(inList){ html += '</ul>'; inList = false; }
					html += `<h2>${line.substring(3)}</h2>`;
				} else if(line.startsWith('### ')){
					if(inList){ html += '</ul>'; inList = false; }
					html += `<h3>${line.substring(4)}</h3>`;
				} else if(line.startsWith('- **')){
					if(!inList){ html += '<ul>'; inList = true; }
					const match = line.match(/- \*\*(.+?)\*\*: (.+)/);
					if(match){
						html += `<li><strong>${match[1]}</strong>: ${match[2]}</li>`;
					} else {
						html += `<li>${line.substring(2)}</li>`;
					}
				} else if(line.startsWith('- ')){
					if(!inList){ html += '<ul>'; inList = true; }
					html += `<li>${line.substring(2)}</li>`;
				} else if(line.trim() === ''){
					if(inList){ html += '</ul>'; inList = false; }
					html += '<p></p>';
				} else {
					if(inList){ html += '</ul>'; inList = false; }
					html += `<p>${line}</p>`;
				}
			});
			if(inList){ html += '</ul>'; }
			body.innerHTML = html;
		} else {
			document.getElementById('articleBody').innerHTML = '<p>No detailed content available for this project.</p>';
		}
		
		const demoBtn = document.getElementById('articleDemo');
		const repoBtn = document.getElementById('articleRepo');
		
		if(project.demo){
			demoBtn.href = project.demo;
			demoBtn.style.display = 'inline-flex';
		} else {
			demoBtn.style.display = 'none';
		}
		
		if(project.repo){
			repoBtn.href = project.repo;
			repoBtn.style.display = 'inline-flex';
		} else {
			repoBtn.style.display = 'none';
		}
		
		document.title = `${project.title} | Project Showcase`;
		
	} catch(err){
		document.getElementById('articleContent').innerHTML = '<div class="error"><h2>Error Loading Project</h2><p>Unable to load project details. Please try again later.</p><a href="index.html" class="btn">Back to Projects</a></div>';
		console.error(err);
	}
})();

