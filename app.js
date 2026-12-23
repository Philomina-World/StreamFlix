
const MOVIE_EMBEDS = {
  "Dune (2021)": <iframe width="560" height="315" src="https://www.youtube.com/embed/9OrJbATvLUo?si=sQpb_3aZQmDlAahe" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>,
  "Sinners (2025)": <iframe width="560" height="315" src="https://www.youtube.com/embed/Mrbufm4X9X0?si=7ImizZfTn6hVEBs-" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>,
  "The Hunger Games (2012)": <iframe width="560" height="315" src="https://www.youtube.com/embed/Mrbufm4X9X0?si=7ImizZfTn6hVEBs-" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
};

function selectMovie(movieTitle) {
  const cleanTitle = movieTitle.trim();
  currentSelectedMovie = cleanTitle;

  document.getElementById("selected-movie-label").textContent = cleanTitle;
  document.getElementById("watching-movie-label").textContent = cleanTitle;
  document.getElementById("pref-status").textContent = "";

  const iframe = document.getElementById("movie-iframe");
  iframe.src = MOVIE_EMBEDS[cleanTitle] || "";

  goToPage("page-10");
}

function returnHomeFromPlayer() {
  // Stops playback when leaving the watch screen
  document.getElementById("movie-iframe").src = "";
  goToPage("page-5");
}
