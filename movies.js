// http://www.omdbapi.com/?apikey=a38eb641&
// http://img.omdbapi.com/?apikey=a38eb641&

const OMDB_API_KEY = "a38eb641";
const OMDB_API_URL = "http://www.omdbapi.com/?apikey=a38eb641&s=Guardians";


fetch(OMDB_API_URL)
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        console.log(data);
        if (data.response === "True") {
            console.log(`Title: ${data.Title}`);
            console.log(`Year: ${data.Year}`);
            console.log(`Plot: ${data.Plot}`);
        } else {
            console.log(`Error: ${data.Error}`);
        }
    });
   