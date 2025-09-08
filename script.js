const industrySelect = document.getElementById('industry');
const moodSelect = document.getElementById('mood');
const showBtn = document.getElementById('showBtn');
const moviesContainer = document.getElementById('movies-container');

const tmdbApiKey = "c571740688227634983ac5626b705159"

let moviesData = {};

// Load Bollywood & South JSON
fetch('movies.json')
  .then(res => res.json())
  .then(data => moviesData = data)
  .catch(err => console.error('Error loading JSON:', err));

const hollywoodMoods = {
  happy: ['Free Guy', 'The Secret Life of Pets 2', 'Jumanji: Welcome to the Jungle', 'Paddington 2'],
  romantic: ['La La Land', 'Crazy Rich Asians', 'The Notebook', 'A Star is Born'],
  action: ['Avengers: Endgame', 'John Wick', 'Mad Max: Fury Road', 'Spider-Man: No Way Home'],
  thriller: ['Inception', 'Shutter Island', 'Gone Girl', 'Se7en']
};

showBtn.addEventListener('click', () => {
  const industry = industrySelect.value;
  const mood = moodSelect.value;
  moviesContainer.innerHTML = ''; // Clear previous

  if(industry === 'hollywood') {
    fetchHollywoodMoviesByMood(mood);
  } else {
    const movies = moviesData[industry][mood];
    displayMovies(movies);
  }
});

function displayMovies(movies) {
  movies.forEach(movie => {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
      <img src="${movie.poster}" alt="${movie.title}" 
           onerror="this.onerror=null;this.src='https://via.placeholder.com/180x270?text=No+Image';">
      <div class="movie-title">${movie.title}</div> 
    `;
    moviesContainer.appendChild(card);
  });
}

async function fetchHollywoodMoviesByMood(mood) {
  const titles = hollywoodMoods[mood];
  for (let title of titles) {
    const url = `https://api.themoviedb.org/3/search/movie?api_key=${tmdbApiKey}&query=${encodeURIComponent(title)}`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      if(data.results && data.results[0]) {
        const movie = {
          title: data.results[0].title,
          poster: `https://image.tmdb.org/t/p/w500${data.results[0].poster_path}`
        };
        displayMovies([movie]);
      }
    } catch(err) {
      console.error('Error fetching Hollywood movie:', err);
    }
  }
}







