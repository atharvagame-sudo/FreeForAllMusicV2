// ===========================================
// FreeForAllMusic V2
// Storage Manager
// ===========================================

// Favorites
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

// Recently Played
let recentlyPlayed = JSON.parse(localStorage.getItem("recentlyPlayed")) || [];

// -------------------------------
// Save Favorites
// -------------------------------

function saveFavorites() {

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

}

// -------------------------------
// Save Recently Played
// -------------------------------

function saveRecentlyPlayed() {

    localStorage.setItem(
        "recentlyPlayed",
        JSON.stringify(recentlyPlayed)
    );

}

// -------------------------------
// Toggle Favorite
// -------------------------------

function toggleFavorite(song) {

    const exists = favorites.find(
        item => item.id.videoId === song.id.videoId
    );

    if (exists) {

        favorites = favorites.filter(
            item => item.id.videoId !== song.id.videoId
        );

    } else {

        favorites.push(song);

    }

    saveFavorites();

}

// -------------------------------
// Add Recently Played
// -------------------------------

function addRecentlyPlayed(song) {

    recentlyPlayed = recentlyPlayed.filter(
        item => item.id.videoId !== song.id.videoId
    );

    recentlyPlayed.unshift(song);

    if (recentlyPlayed.length > 25) {

        recentlyPlayed.pop();

    }

    saveRecentlyPlayed();

}