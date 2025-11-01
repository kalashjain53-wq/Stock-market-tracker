const API_KEY = "cv8pup9r01qk2jfrr6ngcv8pup9r01qk2jfrr6o0";
const API_URL = "https://finnhub.io/api/v1/quote?symbol=";
let stocks = JSON.parse(localStorage.getItem("stocks")) || [];

const stockList = document.getElementById("stock-list");
const totalInvestedEl = document.getElementById("total-invested");
const totalValuationEl = document.getElementById("total-valuation");
const totalPercentageEl = document.getElementById("total-percentage");

document.getElementById("stock-form").addEventListener("submit", async function (event) {
    event.preventDefault();
    const symbol = document.getElementById("stock-symbol").value.toUpperCase().trim();
    const quantity = parseInt(document.getElementById("quantity").value);
    const buyPrice = parseFloat(document.getElementById("buy-price").value);

    if (!symbol || isNaN(quantity) || isNaN(buyPrice) || quantity <= 0 || buyPrice <= 0) {
        alert("Enter valid stock details.");
        return;
    }

    stocks.push({ symbol, quantity, buyPrice });
    localStorage.setItem("stocks", JSON.stringify(stocks));
    updateStocks();
    this.reset();
});

async function getStockData(symbol) {
    try {
        const response = await fetch(`${API_URL}${symbol}&token=${API_KEY}`);
        const data = await response.json();
        return data.c || 0; // Returns current price or 0 if unavailable
    } catch (error) {
        return 0;
    }
}

async function updateStocks() {
    stockList.innerHTML = "";
    let totalInvested = 0;
    let totalValuation = 0;

    for (let i = 0; i < stocks.length; i++) {
        const stock = stocks[i];
        const currentPrice = await getStockData(stock.symbol);
        const invested = stock.buyPrice * stock.quantity;
        const currentValue = currentPrice * stock.quantity;
        const profitLoss = currentValue - invested;
        const percentage = invested > 0 ? ((profitLoss / invested) * 100).toFixed(2) : 0;

        totalInvested += invested;
        totalValuation += currentValue;

        stockList.innerHTML += `
            <tr>
                <td>${stock.symbol}</td>
                <td>${stock.quantity}</td>
                <td>₹${stock.buyPrice.toFixed(2)}</td>
                <td>₹${invested.toFixed(2)}</td>
                <td>₹${currentPrice.toFixed(2)}</td>
                <td>₹${currentValue.toFixed(2)}</td>
                <td class="${profitLoss >= 0 ? "profit" : "loss"}">${profitLoss >= 0 ? "+₹" + profitLoss.toFixed(2) : "-₹" + Math.abs(profitLoss.toFixed(2))}</td>
                <td>${percentage}%</td>
                <td><button class="remove-btn" onclick="removeStock(${i})">❌</button></td>
            </tr>
        `;
    }

    // Update totals
    totalInvestedEl.textContent = `₹${totalInvested.toFixed(2)}`;
    totalValuationEl.textContent = `₹${totalValuation.toFixed(2)}`;
    
    // Calculate total % change
    let totalPercentageChange = totalInvested > 0 ? (((totalValuation - totalInvested) / totalInvested) * 100).toFixed(2) : 0;
    totalPercentageEl.textContent = `${totalPercentageChange}%`;
    totalPercentageEl.className = totalPercentageChange >= 0 ? "profit" : "loss";
}

function removeStock(index) {
    stocks.splice(index, 1);
    localStorage.setItem("stocks", JSON.stringify(stocks));
    updateStocks();
}

updateStocks();  