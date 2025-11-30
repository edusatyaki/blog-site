// Blog Data
const posts = [
    {
        slug: 'mysteries-of-black-holes',
        title: 'The Mysteries of Black Holes',
        date: 'October 15, 2023',
        excerpt: 'Journey into the heart of darkness where time stands still and gravity reigns supreme.',
        content: 'Black holes are among the most fascinating and mysterious objects in the universe. They are regions of spacetime where gravity is so strong that nothing—no particles or even electromagnetic radiation such as light—can escape from it. The theory of general relativity predicts that a sufficiently compact mass can deform spacetime to form a black hole.',
        color1: '#000000',
        color2: '#434343'
    },
    {
        slug: 'life-on-mars',
        title: 'Is There Life on Mars?',
        date: 'October 22, 2023',
        excerpt: 'Exploring the Red Planet for signs of ancient microbial life and future colonization.',
        content: 'Mars has long been a subject of fascination for humanity. With its dusty red surface and polar ice caps, it is the most Earth-like planet in our solar system. Recent missions by NASA and other space agencies have found evidence that liquid water once flowed on the surface of Mars, raising the possibility that life may have existed there in the past.',
        color1: '#ff4b1f',
        color2: '#ff9068'
    },
    {
        slug: 'james-webb-telescope',
        title: 'The James Webb Space Telescope',
        date: 'November 5, 2023',
        excerpt: 'Unveiling the universe\'s first galaxies and peering into the atmospheres of exoplanets.',
        content: 'The James Webb Space Telescope (JWST) is the largest, most powerful, and most complex space telescope ever built. It is designed to look back in time to seeing the first galaxies that formed in the early universe, and to peer inside dust clouds where stars and planetary systems are forming today.',
        color1: '#141E30',
        color2: '#243B55'
    },
    {
        slug: 'dark-matter-energy',
        title: 'Dark Matter and Dark Energy',
        date: 'November 12, 2023',
        excerpt: 'Understanding the invisible forces that shape the structure and destiny of the cosmos.',
        content: 'Visible matter—stars, planets, and us—makes up only about 5% of the universe. The rest is composed of dark matter and dark energy. Dark matter is an invisible substance that holds galaxies together, while dark energy is a mysterious force that is accelerating the expansion of the universe.',
        color1: '#232526',
        color2: '#414345'
    },
    {
        slug: 'future-of-space-travel',
        title: 'The Future of Space Travel',
        date: 'November 19, 2023',
        excerpt: 'From commercial space flights to interstellar voyages, what lies ahead for humanity?',
        content: 'Space travel is entering a new era. Private companies are developing reusable rockets, making access to space cheaper and more frequent. Plans are underway to return humans to the Moon and eventually send astronauts to Mars. But the ultimate dream is interstellar travel—reaching the stars.',
        color1: '#00c6ff',
        color2: '#0072ff'
    },
    {
        slug: 'exoplanets-habitable-zones',
        title: 'Exoplanets in Habitable Zones',
        date: 'November 26, 2023',
        excerpt: 'Searching for Earth 2.0 in the Goldilocks zones of distant stars.',
        content: 'Astronomers have discovered thousands of planets orbiting other stars, known as exoplanets. Some of these worlds reside in the "habitable zone," the region around a star where conditions might be right for liquid water to exist on the surface. Finding a twin Earth is one of the holy grails of modern astronomy.',
        color1: '#11998e',
        color2: '#38ef7d'
    }
];

// Router & View Logic
const app = document.getElementById('app');
const yearSpan = document.getElementById('year');
yearSpan.textContent = new Date().getFullYear();

function renderHome() {
    const featuredPosts = posts.slice(0, 3);
    let postsHtml = featuredPosts.map(post => createPostCard(post, 'col-md-4')).join('');

    app.innerHTML = `
        <!-- Hero Section -->
        <section class="position-relative overflow-hidden p-5 text-center bg-dark text-white" style="height: 80vh; display: flex; align-items: center; justify-content: center;">
            <div class="position-absolute top-0 start-0 w-100 h-100" style="z-index: 0;">
                <video autoPlay loop muted playsInline style="width: 100%; height: 100%; object-fit: cover; opacity: 0.6;">
                    <source src="background.mp4" type="video/mp4">
                    <!-- Fallback if no video -->
                    <div style="width: 100%; height: 100%; background: radial-gradient(circle at center, #1a1a2e 0%, #050510 100%);"></div>
                </video>
                <div class="position-absolute top-0 start-0 w-100 h-100" style="background: rgba(5, 5, 16, 0.5);"></div>
            </div>
            <div class="position-relative z-1 container">
                <div class="row justify-content-center">
                    <div class="col-lg-8">
                        <h1 class="display-3 fw-bold mb-4 neon-text">Explore the Cosmos</h1>
                        <p class="lead mb-5 text-white-50">
                            Journey through the stars, unravel the mysteries of the universe, and discover what lies beyond.
                        </p>
                        <a href="#blog" class="btn btn-outline-info btn-lg rounded-pill px-5 text-uppercase ls-1">
                            Start Reading
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Featured Posts -->
        <section class="py-5 bg-dark">
            <div class="container">
                <h2 class="text-center mb-5 display-5 fw-bold text-info">Featured Posts</h2>
                <div class="row g-4">
                    ${postsHtml}
                </div>
            </div>
        </section>
    `;
}

function renderBlog() {
    let postsHtml = posts.map(post => createPostCard(post, 'col-md-4')).join('');

    app.innerHTML = `
        <div class="container py-5">
            <h1 class="text-center mb-5 display-4 fw-bold text-info">Latest from the Cosmos</h1>
            <div class="row g-4">
                ${postsHtml}
            </div>
        </div>
    `;
}

function renderPost(slug) {
    const post = posts.find(p => p.slug === slug);
    if (!post) return renderBlog();

    app.innerHTML = `
        <article>
            <div class="py-5 text-center text-white" style="background: linear-gradient(to bottom, ${post.color1}, #050510);">
                <div class="container py-5">
                    <h1 class="display-3 fw-bold mb-3">${post.title}</h1>
                    <p class="text-white-50 fs-5">${post.date}</p>
                </div>
            </div>
            
            <div class="container" style="margin-top: -3rem;">
                <div class="row justify-content-center">
                    <div class="col-lg-8">
                        <div class="card bg-dark border-secondary shadow-lg">
                            <div class="card-body p-4 p-md-5">
                                <p class="lead text-info mb-4 border-bottom border-secondary pb-4">
                                    ${post.excerpt}
                                </p>
                                <div class="card-text text-white-50 fs-5 lh-lg mb-5">
                                    ${post.content}
                                </div>
                                <div class="border-top border-secondary pt-4">
                                    <a href="#blog" class="text-decoration-none text-info fw-bold">
                                        &larr; Back to Blog
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    `;
    window.scrollTo(0, 0);
}

function renderAbout() {
    app.innerHTML = `
        <div class="container py-5">
            <div class="row justify-content-center">
                <div class="col-lg-8">
                    <div class="card bg-dark border-secondary glass p-4">
                        <div class="card-body">
                            <h1 class="text-center text-info mb-4 display-4 fw-bold">About Us</h1>
                            <p class="lead text-white-50 mb-4">
                                Welcome to the Astronomy Blog, your gateway to the cosmos. We are passionate about space exploration, astrophysics, and the wonders of the universe. Our mission is to bring the complexities of the cosmos down to Earth, making astronomy accessible and exciting for everyone.
                            </p>
                            <p class="text-white-50 mb-5">
                                From the mysteries of black holes to the search for extraterrestrial life, we cover it all. Join us on this journey through the stars as we unravel the secrets of the universe, one post at a time.
                            </p>
                            <div class="alert alert-info bg-transparent border-info text-info">
                                <h4 class="alert-heading fw-bold">Our Mission</h4>
                                <p class="mb-0">To inspire curiosity and wonder about the universe we live in.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderContact() {
    app.innerHTML = `
        <div class="container py-5">
            <div class="row justify-content-center">
                <div class="col-lg-8">
                    <div class="card bg-dark border-secondary glass p-4">
                        <div class="card-body">
                            <h1 class="text-center text-info mb-4 display-4 fw-bold">Contact Us</h1>
                            <p class="text-center text-white-50 mb-5">
                                Have a question, suggestion, or just want to say hello? We'd love to hear from you. Fill out the form below and we'll get back to you as soon as possible.
                            </p>
                            
                            <form onsubmit="event.preventDefault(); alert('Message sent!');">
                                <div class="mb-3">
                                    <label for="name" class="form-label text-info fw-bold">Name</label>
                                    <input type="text" class="form-control bg-dark text-white border-secondary" id="name" placeholder="Your Name">
                                </div>
                                <div class="mb-3">
                                    <label for="email" class="form-label text-info fw-bold">Email</label>
                                    <input type="email" class="form-control bg-dark text-white border-secondary" id="email" placeholder="your@email.com">
                                </div>
                                <div class="mb-4">
                                    <label for="message" class="form-label text-info fw-bold">Message</label>
                                    <textarea class="form-control bg-dark text-white border-secondary" id="message" rows="5" placeholder="Your Message"></textarea>
                                </div>
                                <button type="submit" class="btn btn-info w-100 fw-bold text-uppercase">Send Message</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function createPostCard(post, colClass) {
    return `
        <div class="${colClass}">
            <div class="card h-100 bg-dark border-secondary text-white shadow-sm hover-shadow transition-all">
                <div class="card-img-top" style="height: 200px; background: linear-gradient(45deg, ${post.color1}, ${post.color2});"></div>
                <div class="card-body d-flex flex-column">
                    <small class="text-info text-uppercase mb-2">${post.date}</small>
                    <h5 class="card-title mb-3">
                        <a href="#blog/${post.slug}" class="text-white text-decoration-none stretched-link">
                            ${post.title}
                        </a>
                    </h5>
                    <p class="card-text text-white-50 flex-grow-1">${post.excerpt}</p>
                    <div class="mt-3">
                        <span class="text-info fw-bold">Read More &rarr;</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function handleRoute() {
    const hash = window.location.hash || '#home';

    if (hash === '#home') renderHome();
    else if (hash === '#blog') renderBlog();
    else if (hash === '#about') renderAbout();
    else if (hash === '#contact') renderContact();
    else if (hash.startsWith('#blog/')) {
        const slug = hash.split('/')[1];
        renderPost(slug);
    } else {
        renderHome();
    }
}

window.addEventListener('hashchange', handleRoute);
window.addEventListener('load', handleRoute);
