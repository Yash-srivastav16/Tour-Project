let navbar = document.querySelector('.header .navbar');
document.querySelector('#menu-btn').onclick = () => {
    navbar.classList.add('active');
}
document.querySelector('#nav-close').onclick = () => {
    navbar.classList.remove('active');
}


//----------- Toggle Search Form with Live Recommendations ----------------//
const searchBtn = document.getElementById('search-btn');
const closeSearch = document.getElementById('close-search');
const searchForm = document.querySelector('.search-form');
const searchBox = document.getElementById('search-box');
const suggestionsList = document.getElementById('search-suggestions');

// ── Searchable data: label, icon, section anchor ──
const searchData = [
    { label: 'Home', icon: 'fa-home', anchor: '#home' },
    { label: 'Adventures', icon: 'fa-mountain', anchor: '#category' },
    { label: 'Popular Packages', icon: 'fa-suitcase', anchor: '#packages' },
    { label: 'Contact Us', icon: 'fa-envelope', anchor: '#contact' },
    { label: 'Bungee Jump', icon: 'fa-parachute-box', anchor: '#category' },
    { label: 'Zip Lines', icon: 'fa-wind', anchor: '#category' },
    { label: 'Canoeing', icon: 'fa-water', anchor: '#category' },
    { label: 'Manali Package', icon: 'fa-snowflake', anchor: '#packages' },
    { label: 'Goa Package', icon: 'fa-umbrella-beach', anchor: '#packages' },
    { label: 'Delhi Package', icon: 'fa-city', anchor: '#packages' },
    { label: 'Jaipur Package', icon: 'fa-fort-awesome', anchor: '#packages' },
    { label: 'Kerala Package', icon: 'fa-leaf', anchor: '#packages' },
    { label: 'Darjeeling Package', icon: 'fa-train', anchor: '#packages' },
];

function openSearchModal() {
    searchForm.classList.add('active');
    setTimeout(() => searchBox.focus(), 300);
}

function closeSearchModal() {
    searchForm.classList.remove('active');
    searchBox.value = '';
    hideSuggestions();
}

function hideSuggestions() {
    suggestionsList.classList.remove('show');
    suggestionsList.innerHTML = '';
}

function renderSuggestions(query) {
    suggestionsList.innerHTML = '';
    if (!query.trim()) { hideSuggestions(); return; }

    const q = query.toLowerCase();
    const matches = searchData.filter(item => item.label.toLowerCase().includes(q));

    if (matches.length === 0) {
        suggestionsList.innerHTML = '<li class="no-result">No results found</li>';
    } else {
        matches.forEach(item => {
            const li = document.createElement('li');
            li.className = 'suggestion-item';
            li.innerHTML = `<i class="fas ${item.icon}"></i> ${item.label}`;
            li.addEventListener('click', () => {
                closeSearchModal();
                document.querySelector(item.anchor)?.scrollIntoView({ behavior: 'smooth' });
            });
            suggestionsList.appendChild(li);
        });
    }
    suggestionsList.classList.add('show');
}

searchBtn.addEventListener('click', openSearchModal);
closeSearch.addEventListener('click', closeSearchModal);

// Close if clicking the dark overlay (outside the wrapper)
searchForm.addEventListener('click', (e) => {
    if (e.target === searchForm) closeSearchModal();
});

// Live filtering as user types
searchBox.addEventListener('input', () => renderSuggestions(searchBox.value));

// Press Enter → go to first suggestion
searchBox.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const first = searchData.find(item =>
            item.label.toLowerCase().includes(searchBox.value.toLowerCase())
        );
        if (first) {
            closeSearchModal();
            document.querySelector(first.anchor)?.scrollIntoView({ behavior: 'smooth' });
        }
    }
    if (e.key === 'Escape') closeSearchModal();
});


window.onscroll = () => {
    navbar.classList.remove('active');
    if (window.scrollY > 0) {
        document.querySelector('.header').classList.add('active');
    } else {
        document.querySelector('.header').classList.remove('active');
    }
};
window.onload = () => {
    if (window.scrollY > 0) {
        document.querySelector('.header').classList.add('active');
    } else {
        document.querySelector('.header').classList.remove('active');
    }
};


// back to top cta
const ctaTop = document.querySelector('#ctaTop');

// debounce helper to improve scroll performance
function debounce(fn, delay) {
    let timer;
    return function () {
        clearTimeout(timer);
        timer = setTimeout(fn, delay);
    };
}

window.addEventListener("scroll", debounce(() => {
    if (window.scrollY > 300) {
        ctaTop.classList.add("show");
    } else {
        ctaTop.classList.remove("show");
    }
}, 100));

ctaTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
