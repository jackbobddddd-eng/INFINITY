const myGames = [
    { title: "Neon Grid", url: "https://neongrid.vercel.app/" },
    { title: "The Void", url: "https://thevoid.vercel.app/" },
    { title: "Connect Four", url: "https://connectfour-new-update.vercel.app/" }
];

const grid = document.getElementById('gameGrid');
const searchInput = document.getElementById('gameSearch');

function renderGames(filteredList) {
    grid.innerHTML = ''; 
    
    filteredList.forEach(game => {
        const container = document.createElement('a');
        container.className = 'game-container';
        container.href = game.url;
        container.target = "_blank";
        
        // Microlink API to fetch the screenshot
        const screenshot = `https://api.microlink.io/?url=${encodeURIComponent(game.url)}&screenshot=true&embed=screenshot.url`;

        container.innerHTML = `
            <div class="game-card">
                <img src="${screenshot}" alt="${game.title}" loading="lazy">
            </div>
            <div class="game-label">${game.title}</div>
        `;
        grid.appendChild(container);
    });
}

// Real-time Search Logic
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = myGames.filter(game => 
        game.title.toLowerCase().includes(query)
    );
    renderGames(filtered);
});

// Initial load
renderGames(myGames);