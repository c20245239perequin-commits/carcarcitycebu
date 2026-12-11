const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reducedMotion) {
	const revealItems = document.querySelectorAll(
		'.page-hero h1, .page-hero > p:last-child, .section-heading, .content .card-grid, .overview, .highlights-section, .explore-inner, .visit-content',
	);

	revealItems.forEach((item) => item.classList.add('motion-reveal'));

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-visible');
					observer.unobserve(entry.target);
				}
			});
		},
		{
			threshold: 0.12,
			rootMargin: '0px 0px -40px',
		},
	);

	revealItems.forEach((item) => observer.observe(item));

	document.querySelectorAll('a, button, .landmark-card, .festival-card').forEach((element) => {
		element.addEventListener('pointermove', (event) => {
			if (element.classList.contains('nav-cta')) return;

			const rect = element.getBoundingClientRect();
			const x = (event.clientX - rect.left) / rect.width - 0.5;
			const y = (event.clientY - rect.top) / rect.height - 0.5;
			element.style.setProperty('--motion-x', `${x * 4}px`);
			element.style.setProperty('--motion-y', `${y * 4}px`);
		});

		element.addEventListener('pointerleave', () => {
			element.style.removeProperty('--motion-x');
			element.style.removeProperty('--motion-y');
		});
	});
}
