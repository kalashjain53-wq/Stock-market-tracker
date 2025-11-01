const STOCK_API_KEY = "cv8pup9r01qk2jfrr6ngcv8pup9r01qk2jfrr6o0";
const GNEWS_API_KEY = "4d398e86f2f95f5b8891c34a3b253194";
const STOCKS = ["TSLA", "AAPL", "MSFT", "NVDA", "AMZN"];

async function fetchStockData() {
  const stockListEl = document.getElementById("stock-list");
  stockListEl.innerHTML = "<tr><td colspan='4'>Loading...</td></tr>";

  let stockHTML = "";

  for (let stock of STOCKS) {
    try {
      let response = await fetch(`https://finnhub.io/api/v1/quote?symbol=${stock}&token=${STOCK_API_KEY}`);
      let data = await response.json();

      if (data && data.c !== undefined) {
        let price = data.c;
        let change = data.d || 0;
        let percentChange = data.dp || 0;
        let changeClass = change >= 0 ? "profit" : "loss";

        stockHTML += `
          <tr>
            <td>${stock}</td>
            <td>₹${price.toFixed(2)}</td>
            <td class="${changeClass}">${change.toFixed(2)}</td>
            <td class="${changeClass}">${percentChange.toFixed(2)}%</td>
          </tr>
        `;
      } else {
        stockHTML += `<tr><td colspan="4">No data for ${stock}</td></tr>`;
      }
    } catch (error) {
      console.error(error);
      stockHTML += `<tr><td colspan="4">Failed to load ${stock}</td></tr>`;
    }
  }

  stockListEl.innerHTML = stockHTML;
}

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
    console.error("Error fetching news:", error);
    newsContainer.innerHTML = "<p>Failed to load news.</p>";
  }
}

fetchStockData();
fetchNews();
setInterval(fetchStockData, 30000);
setInterval(fetchNews, 300000);
