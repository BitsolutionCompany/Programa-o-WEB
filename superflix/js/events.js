$(document).ready(function(){
    const url = "https://www.omdbapi.com/?apikey=e06f9ec0&s=marvel";
    $.ajax({
        url: url,
        method: 'GET',
        success: function(data){
            console.log(data);
            const indice = Math.floor(Math.random() * data.Search.length);
            const filme = data.Search[indice];

            const poster = filme.Poster;
            const titulo = filme.Title;
            const ano = filme.Year;

            $('.poster').empty(); 

            $('.poster').append(
                `<div class='card-movie'>
                    <img src='${poster}' alt='Capa do filme'/>
                    <h3>${titulo}</h3>
                    <p>Ano: ${ano}</p>
                </div>`
            );
        }
    })
})