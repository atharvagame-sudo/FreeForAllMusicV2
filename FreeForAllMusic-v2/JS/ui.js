// ===========================================
// FreeForAllMusic V2
// UI Manager
// ===========================================

const resultsContainer = document.getElementById("results");

// ----------------------------
// Render Songs
// ----------------------------

function renderSongs(songList) {

    resultsContainer.innerHTML = "";

    if (!songList || songList.length === 0) {

        resultsContainer.innerHTML =
        "<h2>No songs found.</h2>";

        return;

    }

    songList.forEach((song, index) => {

        const card = document.createElement("div");
        card.className = "song-card";

        const isFavorite =
            favorites.some(
                fav => fav.id.videoId === song.id.videoId
            );

        card.innerHTML = `

            <img src="${song.snippet.thumbnails.high.url}" alt="${song.snippet.title}">

            <div class="song-info">

                <h3>${song.snippet.title}</h3>

                <p>${song.snippet.channelTitle}</p>

                <div class="card-buttons">

                    <button class="favBtn">

                        <i class="${
                            isFavorite
                            ? "fa-solid fa-heart"
                            : "fa-regular fa-heart"
                        }"></i>

                    </button>

                </div>

            </div>

        `;

        // -------------------
        // Play Song
        // -------------------

        card.addEventListener("click", () => {

    playSong(song);

        });

        // -------------------
        // Favorite Button
        // -------------------

        const favBtn = card.querySelector(".favBtn");

        favBtn.addEventListener("click", (e) => {

            e.stopPropagation();

            toggleFavorite(song);

            renderSongs(songList);

        });

        resultsContainer.appendChild(card);

    });

}