const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData() {

    let customer = PARAMS.get("customer");
    let orderItem = PARAMS.get("orderItem");
    let purchaseItem = PARAMS.get("purchaseItem");
    let payment = PARAMS.get("payment");


    document.getElementById("hello").innerText = `Hello, ${customer}!`;

    //*1 so it will convert to number
    let quantity = purchaseItem * 1;
    let paid = payment * 1;

    let price = 0;
    if(orderItem == "Olive Oil") {
        price = 50;
    } else if(orderItem == "Chicken") {
        price = 100;
    } else {

        document.getElementById("total").innerText = "";
        document.getElementById("change").innerText = "";
        return;
    }

    let totalCost = price * quantity;
    document.getElementById("total").innerText = `Total Cost: ${totalCost}`;


    let change;
    if(paid < totalCost) {
        change = "Not enough payment";
    } else {
        change = paid - totalCost;
    }
    document.getElementById("change").innerText = `Change: ${change}`;
}