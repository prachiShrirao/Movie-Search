const input = document.getElementById('searchInput');
const movieDetails = document.getElementById('movieDetails');
const apiKey = '9b1b82e2'; 

let searched = [];

const searchMovie = (movieNameFromList) => {
  const movieName = movieNameFromList ||input.value.trim();
  console.log('Search button clicked: ' + movieName);
  
  if (movieName === '') {
    movieDetails.innerHTML='⚠️ Please enter a movie name.';
    return;
  }

  fetch(`https://www.omdbapi.com/?t=${movieName}&apikey=${apiKey}`)
    .then(res => res.json())
    .then(data => {
      console.log('API Response:', data);

      if (data.Title === undefined) {
        movieDetails.innerHTML = `<p>❌ Movie not found. Try again!</p>`;
        return;
      }
      else{

        if (!movieNameFromList) searched.push(data.Title);
        updateSearchedList();


         movieDetails.innerHTML = `
        <div class="flex m-10 text-center border p-4 rounded-lg shadow-lg bg-white">
          <img src="${data.Poster}" alt="${data.Title} poster">
          <div class="ml-6 text-left">
            <h2 class="text-xl font-bold text-blue-400 m-10">${data.Title} (${data.Year})</h2>
            <p>Genre: ${data.Genre}</p>
            <p>Plot: ${data.Plot}</p>
          </div>
        </div>
      `
      }
     
    })
}

const updateSearchedList = () => {
  if (searched.length === 0) {
    searchedList.innerHTML = `<p>Searched Movies: None</p>`;
    return;
  }
  searchedList.innerHTML = `
    <p class="mb-2">Searched Movies:</p>
    <div class="flex flex-wrap justify-center gap-2">
      ${searched.map(title => `
        <button 
          onclick="searchMovie('${title}')"
          class="px-3 py-1 bg-blue-200 rounded-full hover:bg-blue-300 shadow">
          ${title}
        </button>
      `).join('')}
    </div>
  `
}
