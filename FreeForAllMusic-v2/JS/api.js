    // ===========================================
// FreeForAllMusic V2
// YouTube API
// ===========================================

const API_KEY = "AIzaSyCjwLj5JwpHUIgXwG23BEE-HtnUq0e-lIA";

let songs = [];

// ----------------------------
// Search Songs
// ----------------------------

async function searchSongs() {

    const query = document
        .getElementById("searchBox")
        .value
        .trim();

    if (!query) return;

    resultsContainer.innerHTML =
        "<h2>Searching...</h2>";

    try {

        const searchURL =
            `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&maxResults=30&q=${encodeURIComponent(query)}&key=${API_KEY}`;

        const response = await fetch(searchURL);

        const data = await response.json();

        if (!data.items || data.items.length === 0) {

            renderSongs([]);

            return;

        }

        songs = data.items;

        renderSongs(songs);

    }

    catch (error) {

        console.error(error);

        resultsContainer.innerHTML =
            "<h2>Search failed.</h2>";

    }

}

// ----------------------------
// Search Button
// ----------------------------

document
.getElementById("searchBtn")
.addEventListener("click", searchSongs);

// ----------------------------
// Enter Key
// ----------------------------

document
.getElementById("searchBox")
.addEventListener("keydown", e=>{

    if(e.key==="Enter"){

        searchSongs();

    }

});