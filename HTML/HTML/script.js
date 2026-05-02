document.addEventListener("DOMContentLoaded", function () {

  const payment = document.getElementById("payment");
  const cardInfo = document.getElementById("card-info");

  payment.addEventListener("change", function () {
    if (this.value === "credit" || this.value === "debit") {
      cardInfo.style.display = "block";
    } else {
      cardInfo.style.display = "none";
    }
  });

});