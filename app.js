let input = document.querySelector("input");
let searchBtn = document.querySelector(".search");
let movie = document.querySelector(".movie-name");
let rating = document.querySelector(".rating");
let year = document.querySelector(".year");
let whereToWatch = document.querySelector(".where-to-watch");
let moviePoster = document.querySelector("img");
let movieDisplay = document.querySelector(".movie-display");
let trailerBtn = document.querySelector(".watch-trailer");
let imdbID = "";



async function getMovie() {

    try{
            let movieName = input.value;

            if(movieName === "") {
                alert("Please Enter Movie Name!")
            } else {
                            let url = `https://www.omdbapi.com/?apikey=27566e66&t=${movieName}`;

                            let response = await fetch(url);
                            let movieDetails = await response.json();

                            if(movieDetails.Response === "False"){
                                 throw new Error("Movie Not Found");
                            }
                            movieDisplay.classList.remove("hide");
                            
                            rating.innerText = `IMDB Rating: ${movieDetails.imdbRating}`;
                            year.innerText = `Year: ${movieDetails.Year}`;
                            moviePoster.src = movieDetails.Poster;
                            movie.innerText = `Movie: ${movieDetails.Title}`;
                            
                            imdbID = movieDetails.imdbID
                            input.value="";




            }
    
    } catch(error) {
    

            movieDisplay.classList.remove("hide");

            movie.innerText="Movie Not Found";

            rating.innerText="";

            year.innerText="";

            moviePoster.src="";
            input.value="";
    }


    
}

searchBtn.addEventListener("click", getMovie)

                                function getTrailer() {

                                 if(imdbID)   {
                                window.open(
                                     `https://www.imdb.com/title/${imdbID}/`,
                                     "_blank"
                                    );

                                    imdbID = "";
                                }
                            
                            }

trailerBtn.addEventListener("click", getTrailer)

                            