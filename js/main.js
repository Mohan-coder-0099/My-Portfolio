// Theme toggle removed

// Mobile nav
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
navToggle?.addEventListener('click', () => {
	const expanded = navToggle.getAttribute('aria-expanded') === 'true';
	navToggle.setAttribute('aria-expanded', (!expanded).toString());
	navMenu?.classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach(a => a.addEventListener('click', () => {
	navMenu?.classList.remove('open');
	navToggle?.setAttribute('aria-expanded', 'false');
}));

// Typewriter Animation
function typewriterEffect(element, text, speed = 100) {
	let i = 0;
	element.innerHTML = '';
	const timer = setInterval(() => {
		if (i < text.length) {
			element.innerHTML += text.charAt(i);
			i++;
		} else {
			clearInterval(timer);
		}
	}, speed);
}

// Initialize typewriter on hero name
const heroName = document.querySelector('.hero .accent');
if (heroName) {
	setTimeout(() => {
		const name = heroName.textContent;
		heroName.textContent = '';
		heroName.classList.add('typewriter');
		typewriterEffect(heroName, name, 150);
	}, 500);
}

// Initialize typewriter on roles
const rolesElement = document.querySelector('.typewriter-roles');
if (rolesElement) {
	setTimeout(() => {
		const roles = rolesElement.textContent;
		rolesElement.textContent = '';
		typewriterEffect(rolesElement, roles, 80);
	}, 2000);
}

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.section, .card, .project-card, .skills li');
const revealObserver = new IntersectionObserver(entries => {
	entries.forEach(entry => {
		if (entry.isIntersecting) {
			entry.target.classList.add('reveal', 'active');
		}
	});
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => {
	el.classList.add('reveal');
	revealObserver.observe(el);
});

// Skill Tags Animation
const skillTags = document.querySelectorAll('.skill-tag');
const skillTagObserver = new IntersectionObserver(entries => {
	entries.forEach((entry, index) => {
		if (entry.isIntersecting) {
			setTimeout(() => {
				entry.target.style.opacity = '1';
				entry.target.style.transform = 'translateY(0)';
			}, index * 100);
			skillTagObserver.unobserve(entry.target);
		}
	});
}, { threshold: 0.3 });

skillTags.forEach(tag => {
	tag.style.opacity = '0';
	tag.style.transform = 'translateY(20px)';
	tag.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
	skillTagObserver.observe(tag);
});

// Smooth scroll and active link
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const observer = new IntersectionObserver(entries => {
	entries.forEach(entry => {
		const id = entry.target.getAttribute('id');
		if (!id) return;
		const link = document.querySelector(`.nav-link[href="#${id}"]`);
		if (!link) return;
		if (entry.isIntersecting) {
			navLinks.forEach(l => l.classList.remove('active'));
			link.classList.add('active');
		}
	});
},{ rootMargin: '-40% 0px -50% 0px', threshold: 0.1 });
sections.forEach(s => observer.observe(s));

document.getElementById('year').textContent = new Date().getFullYear().toString();


// Projects data
const projects = [
	{ 
		id: 1, 
		title: 'Speech Text Reader', 
		image: 'images/speech-text-reader.jpg', 
		url: '#', 
		desc: 'The Speech Text Reader App converts written text into natural, clear, and lifelike speech, making content easily accessible and convenient to listen to. Designed for students, professionals, and visually impaired users, it enhances productivity and accessibility by turning reading into an effortless listening experience.' 
	}
];

function renderProjects(){
	const grid = document.getElementById('project-grid');
	if (!grid) return;
	grid.innerHTML = projects.map(p => `
		<article class="project-card card loading">
			<img src="${p.image}" alt="${p.title}" class="project-thumb" loading="lazy" />
			<h3>${p.title}</h3>
			<p class="muted">${p.desc}</p>
			<div class="project-meta">
				<a href="${p.url}" class="btn btn-ghost">Open</a>
			</div>
		</article>
	`).join('');
	
	// Trigger loading animation after a short delay
	setTimeout(() => {
		document.querySelectorAll('.project-card.loading').forEach(card => {
			card.classList.add('loaded');
		});
	}, 100);
}
renderProjects();

// Contact form validation
const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
form?.addEventListener('submit', (e) => {
	e.preventDefault();
	const data = new FormData(form);
	const name = (data.get('name')||'').toString().trim();
	const email = (data.get('email')||'').toString().trim();
	const message = (data.get('message')||'').toString().trim();
	if (!name || !email || !message) {
		formStatus.textContent = 'Please fill out all fields.';
		return;
	}
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
		formStatus.textContent = 'Please enter a valid email.';
		return;
	}
	formStatus.textContent = 'Thanks! Your message is ready to send.';
	form.reset();
});

// Enhanced Three.js animated background with particles
let renderer, scene, camera, mesh, particles, clock;
const canvas = document.getElementById('bg-canvas');

function initThree(){
	const width = window.innerWidth;
	const height = window.innerHeight;
	renderer = new THREE.WebGLRenderer({ canvas, antialias:true, alpha:true, powerPreference:'high-performance' });
	renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
	renderer.setSize(width, height);
	renderer.setClearColor(0x000000, 0);

	scene = new THREE.Scene();
	camera = new THREE.PerspectiveCamera(55, width/height, 0.1, 100);
	camera.position.set(0, 0, 6);

	clock = new THREE.Clock();

	// Main animated grid
	const gridW = 80, gridH = 50;
	const geometry = new THREE.PlaneGeometry(16, 10, gridW, gridH);
	const material = new THREE.ShaderMaterial({
		transparent: true,
		uniforms: {
			uTime: { value: 0 },
			uAccent: { value: new THREE.Color('#56ccf2') },
			uAccent2: { value: new THREE.Color('#a78bfa') },
		},
		vertexShader: `
			uniform float uTime;
			varying vec2 vUv;
			void main(){
				vUv = uv;
				vec3 pos = position;
				float n = sin(pos.x*0.8 + uTime*0.8) * cos(pos.y*1.2 - uTime*0.6);
				pos.z += n*0.35;
				gl_Position = projectionMatrix * modelViewMatrix * vec4(pos,1.0);
			}
		`,
		fragmentShader: `
			precision highp float;
			varying vec2 vUv;
			uniform vec3 uAccent; uniform vec3 uAccent2;
			void main(){
				float grid = step(.95, fract(vUv.x*20.0)) + step(.95, fract(vUv.y*12.0));
				float glow = smoothstep(0.0, 1.0, vUv.y) * .5 + .2;
				vec3 color = mix(uAccent2, uAccent, vUv.x);
				color *= glow;
				float alpha = .22 + glow*.25 + grid*.1;
				gl_FragColor = vec4(color, alpha);
			}
		`
	});
	mesh = new THREE.Mesh(geometry, material);
	mesh.rotation.x = -0.6;
	scene.add(mesh);

	// Floating particles
	const particleCount = 150;
	const particleGeometry = new THREE.BufferGeometry();
	const positions = new Float32Array(particleCount * 3);
	const colors = new Float32Array(particleCount * 3);
	
	for (let i = 0; i < particleCount; i++) {
		const i3 = i * 3;
		positions[i3] = (Math.random() - 0.5) * 20;
		positions[i3 + 1] = (Math.random() - 0.5) * 20;
		positions[i3 + 2] = (Math.random() - 0.5) * 10;
		
		const color = new THREE.Color().setHSL(Math.random() * 0.1 + 0.5, 0.7, 0.6);
		colors[i3] = color.r;
		colors[i3 + 1] = color.g;
		colors[i3 + 2] = color.b;
	}
	
	particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
	particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
	
	const particleMaterial = new THREE.PointsMaterial({
		size: 0.1,
		vertexColors: true,
		transparent: true,
		opacity: 0.6,
		blending: THREE.AdditiveBlending
	});
	
	particles = new THREE.Points(particleGeometry, particleMaterial);
	scene.add(particles);

	// Mouse parallax
	document.addEventListener('mousemove', (e) => {
		const mouseX = (e.clientX / window.innerWidth) * 2 - 1;
		const mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
		
		camera.position.x = mouseX * 0.5;
		camera.position.y = mouseY * 0.5;
		camera.lookAt(scene.position);
	});

	animate();
}

function animate(){
	const t = clock.getElapsedTime();
	
	if (mesh && mesh.material.uniforms) {
		mesh.material.uniforms.uTime.value = t;
	}
	
	if (particles) {
		particles.rotation.y = t * 0.1;
		particles.rotation.x = t * 0.05;
	}
	
	renderer.render(scene, camera);
	requestAnimationFrame(animate);
}

function onResize(){
	const width = window.innerWidth;
	const height = window.innerHeight;
	if (renderer && camera) {
		renderer.setSize(width, height);
		camera.aspect = width/height;
		camera.updateProjectionMatrix();
	}
}

window.addEventListener('resize', onResize);

// Performance optimizations
let isThreeInitialized = false;

// Lazy load Three.js when user scrolls or interacts
function lazyInitThree() {
	if (isThreeInitialized) return;
	initThree();
	isThreeInitialized = true;
}

// Initialize Three.js on user interaction or after a delay
document.addEventListener('scroll', lazyInitThree, { once: true });
document.addEventListener('mousemove', lazyInitThree, { once: true });
setTimeout(lazyInitThree, 2000); // Fallback initialization

// Lazy loading for images
const imageObserver = new IntersectionObserver((entries) => {
	entries.forEach(entry => {
		if (entry.isIntersecting) {
			const img = entry.target;
			img.src = img.dataset.src || img.src;
			img.classList.remove('loading');
			img.classList.add('loaded');
			imageObserver.unobserve(img);
		}
	});
}, { threshold: 0.1 });

document.querySelectorAll('img[data-src]').forEach(img => {
	img.classList.add('loading');
	imageObserver.observe(img);
});

// Performance monitoring
if ('performance' in window) {
	window.addEventListener('load', () => {
		const perfData = performance.getEntriesByType('navigation')[0];
		console.log(`Page load time: ${perfData.loadEventEnd - perfData.loadEventStart}ms`);
	});
}
