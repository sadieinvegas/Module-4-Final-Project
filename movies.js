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

        movieCard.innerHTML = `
        <h3>${movie.Title}</h3>
        <p>${movie.Year}</p>
        <img src="${movie.Poster}" alt="${movie.Title}" />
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
            
   