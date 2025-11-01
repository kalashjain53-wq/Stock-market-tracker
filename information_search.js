const topics = {
    "Candlestick Patterns and Chart Reading": "info/Candlestick_Patterns_and_Chart_Reading.html",
    "How to Build a Stock Portfolio": "info/How_to_Build_a_Stock_Portfolio.html",
    "Introduction to Mutual Funds and ETFs": "info/Introduction to Mutual Funds and ETFs.html",
    "Market Psychology and Investor Behavior": "info/Market Psychology and Investor Behavior.html",
    "Moving Averages": "info/Moving Averages.html",
    "orders": "info/orders.html",
    "Riskmanagement": "info/riskmanagement.html",
    "SEBI and Stock Market Regulations": "info/SEBI and Stock Market Regulations.html",
    "Technical Analysis": "info/Technical Analysis.html",
    "Trading vs. Investing": "info/Trading vs. Investing.html",
    "Volume and Market Trends": "info/Volume and Market Trends.html",
    "Analysis":"info/analysis.html",
    "Exchange":"info/exchanges.html",
    "Financial statement":"info/financialstatements.html",
    "IPO":"info/ipo.html",
    "Stock Indices":"info/stockindices.html",
    "Type of Stocks":"info/types.html",
    "How it works":"info/updated_work.html"
};

// Search function
function searchTopic() {
    let input = document.getElementById("searchBox").value.toLowerCase();
    let resultDiv = document.getElementById("result");
    resultDiv.innerHTML = ""; // Clear previous results

    if (input.length === 0) {
        // Reset to Stock Market description when empty
        resultDiv.innerHTML = `
            <h2>What is Stock Market?</h2>
            <p>The stock market refers to a marketplace where investors can buy and sell shares of publicly traded companies...</p>
        `;
        return;
    }

    let found = false;
    for (let topic in topics) {
        if (topic.toLowerCase().includes(input)) {
            resultDiv.innerHTML = `
                <h2>${topic}</h2>
                <button onclick="loadTopic('${topics[topic]}')">Read More</button>
            `;
            found = true;
            break;
        }
    }

    if (!found) {
        resultDiv.innerHTML = "<p>No information found.</p>";
    }
}

// Function to dynamically load selected topic
function loadTopic(page) {
    fetch(page) // ✅ FIX: Removed "topics/"
        .then(response => {
            if (!response.ok) {
                throw new Error("Page not found");
            }
            return response.text();
        })
        .then(data => {
            document.body.innerHTML = `
                <nav>
                    <ul>
                        <li><a href="home.html">Home</a></li>
                        <li><a href="#">News</a></li>
                        <li><a href="index.html">Your Stocks</a></li>
                        <li><a href="login.html">Learn</a></li>
                        <li><a href="login.html">Login</a></li>
                    </ul>
                </nav>
                <div class="container">
                    <button onclick="location.reload()">🔙 Back to Search</button>
                    <div id="topic-content">${data}</div>
                </div>
            `;
        })
        .catch(error => {
            document.body.innerHTML = "<p>Error loading content.</p>";
            console.error("Error:", error);
        });
}
