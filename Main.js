function classify() {

    let kwh = document.getElementById("kwhInput").value;
    let error = document.getElementById("errorMsg");

    // Convert to number
    kwh = Number(kwh);

    // ERROR: negative or empty
    if (kwh < 0 || isNaN(kwh)) {
        error.innerHTML = "Please input a non-negative number.";
        return;
    } else {
        error.innerHTML = "";
    }

    // Classification
    let result = "";

    if (kwh >= 0 && kwh <= 100) {
        result = "Lifeline Consumer: Discounted electricity rates";
    } 
    else if (kwh <= 200) {
        result = "Low Consumption: Normal residential rate";
    } 
    else if (kwh <= 300) {
        result = "Average Consumption: Typical electricity usage";
    } 
    else if (kwh <= 500) {
        result = "High Consumption: Higher electricity usage";
    } 
    else {
        result = "Very High Consumption: Heavy electricity users";
    }

    // POP-UP OUTPUT
    alert(result);
}