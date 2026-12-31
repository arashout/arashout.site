const sections = document.querySelectorAll('section[id], main ~ footer[id]');
if (document.querySelector('section[id]')) {
    const links = [...document.querySelectorAll('nav a')];
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => link.hash === '#' + entry.target.id ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current'));
    }), { rootMargin: '-15% 0px -70% 0px' });
    sections.forEach(section => observer.observe(section));
}
