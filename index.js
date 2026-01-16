const apiKey = 'aad00ed2';
const inputNode = document.getElementById('inputNameFilm');
const buttonSearchNode = document.getElementById('buttonSearch');
const filmContainer = document.getElementById('filmContainer');
const fullFilmSection = document.getElementById('fullFilm');
const backToSearch = document.getElementById('backToSearch');

buttonSearchNode.addEventListener('click', () => {
    const query = inputNode.value.trim();
    if (!query) return;

    fetch(`https://www.omdbapi.com/?s=${query}&apikey=${apiKey}`)
        .then(res => res.json())
        .then(data => {
            if (data.Response === 'True') {
                showFilms(data.Search);
                buttonSearchNode.style.backgroundColor = 'black';
                buttonSearchNode.style.color = 'white';
            } else {
                filmContainer.innerHTML = '<p>Ничего не найдено</p>';
                filmContainer.style.display = 'block';
            }
        });
});

function showFilms(films) {
    filmContainer.innerHTML = ''; // очищаем контейнер
    films.forEach(film => {
        const filmDiv = document.createElement('div');
        filmDiv.className = 'film';
        filmDiv.innerHTML = `
            <div class="film_wrapper">
                <img class="film_poster" src="${film.Poster !== 'N/A' ? film.Poster : 'no-poster.png'}" alt="Постер">
                <div class="info_film">
                    <h2 class="filmn_name">${film.Title}</h2>
                    <h3 class="film_year">${film.Year}</h3>
                    <p class="content_type">${film.Type}</p>
                </div>
            </div>
        `;
        filmDiv.addEventListener('click', () => showFilmDetails(film.imdbID));
        filmContainer.appendChild(filmDiv);
    });
    filmContainer.style.display = 'block';
    fullFilmSection.style.display = 'none';
}

function showFilmDetails(imdbID) {
    fetch(`https://www.omdbapi.com/?i=${imdbID}&apikey=${apiKey}&plot=full`)
        .then(res => res.json())
        .then(film => {
            document.getElementById('filmnPosterAbout').src = film.Poster !== 'N/A' ? film.Poster : 'no-poster.png';
            document.getElementById('nameFilmAbout').textContent = film.Title;
            document.getElementById('aboutFilm').innerHTML = `
                Год: ${film.Year}<br>
                Рейтинг: ${film.Rated}<br>
                Дата выхода: ${film.Released}<br>
                Продолжительность: ${film.Runtime}<br>
                Жанр: ${film.Genre}<br>
                Режиссер: ${film.Director}<br>
                Сценарий: ${film.Writer}<br>
                Актеры: ${film.Actors}
            `;
            document.getElementById('annotationFilm').textContent = film.Plot;

            fullFilmSection.style.display = 'block';
            filmContainer.style.display = 'none';
        });
}

backToSearch.onclick = () => {
    fullFilmSection.style.display = 'none';
    filmContainer.style.display = 'block';
};
