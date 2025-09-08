import movie from "./movie.json";
import template from "./movie-template.hbs";

const moveList = document.querySelector(".movie-list");
moveList.innerHTML = template({ movie });
