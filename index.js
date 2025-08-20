// console.log("MovieSite/index.js loaded");

document.getElementById('subscribeForm').addEventListener('submit',async function(e) {
    e.preventDefault(); // Prevent form from refreshing the page
    const email = this.querySelector('input[type="email"]').value;
    const backendURL="https://email-subscribe-app.vercel.app/api/subscribe";

    const backendData = await fetch(backendURL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email: email })
    }).then(res => res.json())
    .then(data => {
        if (data) {
            alert(`${data.message}  with EmailID ${email}`);
        }
        else {
            alert('Subscription failed. Please try again.');
        }
    })
    .catch(eror=>{
        console.error('Error:', eror);
        alert('An error occurred while subscribing. Please try again later.');
    })
    this.reset(); // Optional: clear the form after subscribing
});

const searchURL = "https://www.omdbapi.com/?s=Batman&apikey=49823a66";

async function loadMovies() {
    const res = await fetch(searchURL);
    const data = await res.json();
    if (!data.Search) return;

    // Set first movie as featured
    updateFeaturedMovie(data.Search[0]);

    const track = document.getElementById('carouselTrack');
    track.innerHTML = '';
    
    // Create initial set of cards
    data.Search.forEach(movie => {
        const movieCard = createMovieCard(movie);
        track.appendChild(movieCard);
    });

    // Duplicate the cards for seamless scrolling
    data.Search.forEach(movie => {
        const movieCard = createMovieCard(movie);
        track.appendChild(movieCard);
    });
}

function createMovieCard(movie) {
    const movieCard = document.createElement('div');
    movieCard.className = 'movieCard';
    movieCard.innerHTML = `
        <img src="${movie.Poster !== "N/A" ? movie.Poster : './assets/logo.png'}" 
             alt="${movie.Title}"
             data-movie='${JSON.stringify(movie)}'
        >
    `;
    
    // Add click handler
    movieCard.querySelector('img').addEventListener('click', (e) => {
        const movieData = JSON.parse(e.target.dataset.movie);
        updateFeaturedMovie(movieData);
    });
    
    return movieCard;
}

document.getElementById('movieSearchForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const query = document.getElementById('movieSearchInput').value.trim();
    if (!query) return;

    const searchURL = `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=49823a66`;
    const res = await fetch(searchURL);
    const data = await res.json();

    if (!data.Search) {
        document.getElementById('featuredMovie').innerHTML = `
            <h2 class="movieTitle">No results found for "${query}"</h2>
        `;
        document.getElementById('carouselTrack').innerHTML = '';
        return;
    }

    // Update featured movie with first result
    updateFeaturedMovie(data.Search[0]);

    // Update carousel
    const track = document.getElementById('carouselTrack');
    track.innerHTML = '';
    data.Search.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movieCard';
        movieCard.innerHTML = `
            <img src="${movie.Poster !== "N/A" ? movie.Poster : './assets/logo.png'}" 
                 alt="${movie.Title}"
                 data-movie='${JSON.stringify(movie)}'
            >
        `;
        track.appendChild(movieCard);
    });

    // Add click handlers to new movie cards
    document.querySelectorAll('.movieCard img').forEach(img => {
        img.addEventListener('click', (e) => {
            const movieData = JSON.parse(e.target.dataset.movie);
            updateFeaturedMovie(movieData);
        });
    });
});

function updateHeroBackground(imageUrl) {
    const heroBackground = document.getElementById('heroBackground');
    heroBackground.style.backgroundImage = `url(${imageUrl})`;
}

// When a carousel item is clicked
document.addEventListener('DOMContentLoaded', () => {
    const carouselTrack = document.getElementById('carouselTrack');
    
    carouselTrack.addEventListener('click', (e) => {
        if (e.target.tagName === 'IMG') {
            updateHeroBackground(e.target.src);
            // Also update the featured movie content based on the selected movie
            updateFeaturedMovie(e.target.dataset.movieId);
        }
    });
});

function updateFeaturedMovie(movie) {
    const featuredMovie = document.getElementById('featuredMovie');
    featuredMovie.innerHTML = `
        <h1 class="movieTitle">${movie.Title}</h1>
        <div class="movieMeta">
            <span class="year">${movie.Year}</span>
            <span class="imdb">IMDB: ${movie.imdbID}</span>
        </div>
        <p class="movieDescription">
            ${movie.Type ? movie.Type.charAt(0).toUpperCase() + movie.Type.slice(1) : ''} 
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam hendrerit metus, a interdum 
            risus.
        </p>
        <div class="actionButtons">
            <button class="watchBtn"><i class="fas fa-play"></i> WATCH</button>
            <button class="myListBtn"><i class="fas fa-plus"></i> MY LIST</button>
        </div>
    `;
}

window.onload = loadMovies;


document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const answer = faqItem.querySelector('.faq-answer');
        const plus = question.querySelector('.faq-plus');
        
        if (answer.style.maxHeight) {
            answer.style.maxHeight = null;
            plus.style.transform = 'rotate(0deg)';
        } else {
            answer.style.maxHeight = answer.scrollHeight + "px";
            plus.style.transform = 'rotate(45deg)';
        }
    });
});