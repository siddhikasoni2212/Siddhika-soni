fetch('https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=AAPL&apikey=IINEJC57LGWW5UDX')
    .then(response => response.json())
    .then(data => {

        const price =
            data["Global Quote"]["05. price"];

        document.getElementById("price")
            .innerText = "$" + price;
    })
    .catch(error => {

        document.getElementById("price")
            .innerText = "Data not available";

        console.log(error);
    });
    const ctx = document.getElementById('myChart');

new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        datasets: [
    {
        label: 'Apple (AAPL)',
        data: [180, 185, 182, 188, 190],
        borderColor: 'green'
    },
    {
        label: 'Microsoft (MSFT)',
        data: [420, 425, 422, 430, 428],
        borderColor: 'blue'
    }
]
    }
});
fetch('https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=MSFT&apikey=IINEJC57LGWW5UDX')
    .then(response => response.json())
    .then(data => {
        document.getElementById('msft-price').innerText =
            '$' + data["Global Quote"]["05. price"];
    });