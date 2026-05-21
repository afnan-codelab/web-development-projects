
function calculateTotal() {

    
    let cost =
        parseFloat(document.getElementById("cost").value);

    let liters =
        parseFloat(document.getElementById("liters").value);

    
    let total = cost * liters;

    
    document.getElementById("result").innerText =
        "Total Cost: £" + total.toFixed(2);
}
