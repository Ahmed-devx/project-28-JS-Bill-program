var prices = [700, 400, 30];

var chickenQ = +prompt("how many Chicken do you want? (price: 700 each)");
var riceQ = +prompt("how many Rice do you want? (price: 400 each)");
var eggQ = +prompt("how many Chicken do you want? (price: 30 each)");

var chickenBill = chickenQ * prices[0];
var riceBill = riceQ * prices[1];
var eggBill = eggQ * prices[2];

var total = chickenBill + riceBill + eggBill;

document.write("AHMED SUPERMART" + "<br>");
document.write("<br>");
document.write(
  "Chicken (" + chickenQ + " x " + prices[0] + ") = " + chickenBill + "<br>"
);
document.write(
  "Rice (" + riceQ + " x " + prices[1] + ") = " + riceBill + "<br>"
);
document.write("Egg (" + eggQ + " x " + prices[2] + ") = " + eggBill + "<br>");
document.write("<br>");
document.write("Total Bill = " + total);
