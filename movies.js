// http://www.omdbapi.com/?apikey=a38eb641&
// http://img.omdbapi.com/?apikey=a38eb641&


const OMDB_API_KEY = "a38eb641";
const OMDB_API_URL = "https://www.omdbapi.com/?apikey=a38eb641&s=";

const moviesGrid = document.getElementById('moviesGrid');
const searchInput = document.getElementById('searchInput');

searchInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        const query = searchInput.value.trim();

        if (query !== "") {
            fetchMovies(query);
        }
    }
});

function fetchMovies(searchTerm){

    showLoading();
    const url = OMDB_API_URL + searchTerm;
    console.log("Fetching:", url);

    fetch(url)
    .then(response => response.json())
    .then(data => {
        console.log("API response:", data);

        if (data.Response === "True") {
            renderMovies(data.Search);
        } else {
            moviesGrid.innerHTML = "<p>No Movies Found.</p>";
        }
        })
        .catch(error => {
            console.error("Error:", error);
        });
    }
            
    function renderMovies(movies) {
         moviesGrid.innerHTML = ""; 
         movies.forEach(movie => { 
            const movieCard = document.createElement("div"); 
            movieCard.classList.add("movie-card"); 
            movieCard.innerHTML = `
            <div class="movie-card__img-wrapper"> 
            <img src="${movie.Poster}" alt="${movie.Title}" /> 
            <div class="movie-overlay"> <p>${movie.Title}</p> 
            <span>${movie.Year}</span> </div> 
            </div> 
            `;
             moviesGrid.appendChild(movieCard); 
             }); 
             }    
          
    const searchBtn = document.getElementById('searchBtn');

    searchBtn.addEventListener("click", () => {
        const query = searchInput.value.trim();
        if (!query) {
            alert("Please enter movie title");
            return;
        }
        fetchMovies(query);
    });
      
    function renderMovies(movies) { 
        const filterSelect = document.getElementById('filter'); 
        const filter = filterSelect.value; 
        if (filter === 'NEW_TO_OLD') { 
            movies.sort((a, b) => parseInt(b.Year) - parseInt(a.Year)); 
        } else if (filter === 'OLD_TO_NEW') { 
            movies.sort((a, b) => parseInt(a.Year) - parseInt(b.Year)); 
        }

        moviesGrid.innerHTML = "";
        movies.forEach(movie => {
            const movieCard = document.createElement("div");
            movieCard.innerHTML = `
            <img src="${movie.Poster}" alt="${movie.Title}" />
            <h3>${movie.Title}</h3>
            <p>${movie.Year}</p>
            `;
            moviesGrid.appendChild(movieCard);
        });

        document.body.classlist += ' movies__loading'

}

    document.getElementById('filter').addEventListener('change', () => {
        const query = searchInput.value.trim();
        if (query) {
            fetchMovies(query);
        }
    });

    function showLoading() {
        moviesGrid.innerHTML = "";
        for (let i = 0; i < 8; i++) {
            const skeleton = document.createElement("div");
            skeleton.classList.add("movie-card", "skeleton");

            skeleton.innerHTML = `
            <div class="skeleton-img"></div>
            <div class="skeleton-text"></div>
            <div class="skeleton-text small"></div>
            `;
            moviesGrid.appendChild(skeleton);
        }
    }