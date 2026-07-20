// API URL
const apiURL = "https://api.animechan.io/v1/quotes/random";

// Selecting HTML elements
const quote = document.getElementById("quote");
const character = document.getElementById("character");
const anime = document.getElementById("anime");

const newQuoteBtn = document.getElementById("newQuoteBtn");
const saveBtn = document.getElementById("saveBtn");
const copyBtn = document.getElementById("copyBtn");

const favoriteList = document.getElementById("favoriteList");

let currentQuote = {};

async function fetchQuote() {

    try {
        quote.textContent = "Loading...";
        character.textContent = "";
        anime.textContent = "";
        const response = await fetch(apiURL);
        if (!response.ok) {
            throw new Error("Failed to fetch quote.");
        }
        const result = await response.json();
        displayQuote(result.data);
    } catch (error) {
        quote.textContent = "Unable to load quote. Please try again.";
        character.textContent = "";
        anime.textContent = "";
        console.log(error);
    }

}
function displayQuote(data) {
    currentQuote = {
        quote: data.content,
        character: data.character.name,
        anime: data.anime.name
    };

    quote.textContent = `"${currentQuote.quote}"`;
    character.textContent = `👤 ${currentQuote.character}`;
    anime.textContent = `🎬 ${currentQuote.anime}`;
}

function saveFavorite() {
    if (!currentQuote.quote) return;
    let favorites = JSON.parse(localStorage.getItem("animeQuotes")) || [];
    const exists = favorites.some(item => item.quote === currentQuote.quote);
    if (!exists) {
        favorites.push(currentQuote);
        localStorage.setItem(
            "animeQuotes",
            JSON.stringify(favorites)
        );
        loadFavorites();
    }
}


function loadFavorites() {

    favoriteList.innerHTML = "";
    let favorites = JSON.parse(localStorage.getItem("animeQuotes")) || [];
    favorites.forEach(item => {
        const listItem = document.createElement("li");
        listItem.innerHTML = `
            <strong>${item.character}</strong><br>
            "${item.quote}"<br>
            <small>${item.anime}</small>
        `;
        favoriteList.appendChild(listItem);
    });

}

function copyQuote() {

    if (!currentQuote.quote) return;

    const text =
`${currentQuote.quote}

- ${currentQuote.character}
(${currentQuote.anime})`;

    navigator.clipboard.writeText(text);

    alert("Quote copied to clipboard!");

}

// Button Events
newQuoteBtn.addEventListener("click", fetchQuote);

saveBtn.addEventListener("click", saveFavorite);

copyBtn.addEventListener("click", copyQuote);

// Load page
fetchQuote();
loadFavorites();