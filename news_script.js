const GNEWS_API_KEY = "4d398e86f2f95f5b8891c34a3b253194";
const STOCK_API_KEY = "cv8pup9r01qk2jfrr6ngcv8pup9r01qk2jfrr6o0";
const STOCKS = [
    "TSLA", "AAPL", "MSFT", "NVDA", "AMZN", "GOOG", "FB", "NFLX", 
    "SPY", "BABA", "INTC", "AMD", "BA", "DIS", "GS", "IBM", 
    "PFE", "JNJ", "KO", "MCD", "VZ"
];


// Fetch Stock Data
async function fetchStockData() {
    const stockTable = document.getElementById("stock-table").getElementsByTagName('tbody')[0];
    stockTable.innerHTML = "";

    for (let stock of STOCKS) {
        try {
            let response = await fetch(`https://finnhub.io/api/v1/quote?symbol=${stock}&token=${STOCK_API_KEY}`);
            let data = await response.json();

            if (data && data.c !== undefined) {
                let price = data.c;
                stockTable.innerHTML += `
                    <tr>
                        <td>${stock}</td>
                        <td>₹${price.toFixed(2)}</td>
                    </tr>
                `;
            } else {
                stockTable.innerHTML += `<tr><td colspan="2">No data for ${stock}</td></tr>`;
            }
        } catch (error) {
            console.error(`Error fetching data for ${stock}:`, error);
            stockTable.innerHTML += `<tr><td colspan="2">Failed to load ${stock}</td></tr>`;
        }
    }
}

// Fetch News from GNews API
async function fetchNews() {
    const newsContainer = document.getElementById("news-list");
    newsContainer.innerHTML = "<p>Loading news...</p>";

    try {
        let response = await fetch(`https://gnews.io/api/v4/top-headlines?category=business&lang=en&country=in&max=5&apikey=${GNEWS_API_KEY}`);
        let newsData = await response.json();

        if (!newsData.articles || newsData.articles.length === 0) {
            newsContainer.innerHTML = "<p>No news available.</p>";
            return;
        }

        let newsHTML = newsData.articles.map(article => `
            <div class="news-item">
                <h3>${article.title}</h3>
                <p>${article.description || "No description available."}</p>
                <a href="${article.url}" target="_blank">Read More</a>
            </div>
        `).join("");

        newsContainer.innerHTML = newsHTML;

    } catch (error) {
        newsContainer.innerHTML = "<p>Failed to load news.</p>";
        console.error("Error fetching news:", error);
    }
}

// Load data initially
fetchStockData();
fetchNews();

// Auto-refresh stock data every 30 seconds and news every 5 minutes
setInterval(fetchStockData, 30000);
setInterval(fetchNews, 300000);
