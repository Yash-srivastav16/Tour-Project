let navbar = document.querySelector('.header .navbar');
document.querySelector('#menu-btn').onclick = () =>{
    navbar.classList.add('active');
}
document.querySelector('#nav-close').onclick = () =>{
    navbar.classList.remove('active');
}


//----------- Toggle Search Form Updated----------------//
const searchBtn = document.getElementById('search-btn');
const closeSearch = document.getElementById('close-search');
const searchForm = document.querySelector('.search-form');

searchBtn.addEventListener('click', () => {
    searchForm.classList.add('active');
});

closeSearch.addEventListener('click', () => {
    searchForm.classList.remove('active');
});

window.onscroll=()=>{
    navbar.classList.remove('active');
    if(window.scrollY>0){
        document.querySelector('.header').classList.add('active');
    }else{
        document.querySelector('.header').classList.remove('active');
    }
};
window.onload=()=>{
    if(window.scrollY>0){
        document.querySelector('.header').classList.add('active');
    }else{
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

// interactive destination map
const destinationMap = document.querySelector('#destination-map');

if (destinationMap && typeof L !== 'undefined') {
    const destinations = [
        { name: 'Manali', coordinates: [32.2432, 77.1892], description: 'Mountain escapes and Himalayan adventures.' },
        { name: 'Goa', coordinates: [15.2993, 74.1240], description: 'Beaches, nightlife, and water sports.' },
        { name: 'Delhi', coordinates: [28.6139, 77.2090], description: 'Historic monuments, museums, and markets.' },
        { name: 'Jaipur', coordinates: [26.9124, 75.7873], description: 'Forts, palaces, and Rajasthani culture.' },
        { name: 'Kerala', coordinates: [10.8505, 76.2711], description: 'Backwaters, green hills, and tropical scenery.' },
        { name: 'Darjeeling', coordinates: [27.0410, 88.2663], description: 'Tea gardens, mountain railways, and Tiger Hill.' }
    ];

    const map = L.map(destinationMap, {
        scrollWheelZoom: false
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    }).addTo(map);

    const markers = destinations.map((destination) => {
        const marker = L.marker(destination.coordinates, {
            alt: `${destination.name} destination`,
            title: destination.name
        });
        marker.bindPopup(
            `<strong>${destination.name}</strong><br>${destination.description}<br><a href="#packages">View package</a>`
        );
        marker.addTo(map);
        return marker;
    });

    map.fitBounds(L.featureGroup(markers).getBounds(), {
        padding: [30, 30]
    });

    window.addEventListener('resize', debounce(() => map.invalidateSize(), 150));
} else if (destinationMap) {
    destinationMap.innerHTML = '<p class="map-fallback">The destination map could not be loaded. Please try again later.</p>';
}
