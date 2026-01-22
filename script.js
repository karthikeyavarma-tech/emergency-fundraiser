let totalAmount = 0;
let donorCount = 0;

function startDonation() {
  const confirmPayment = confirm(
    "Please donate using GPay or PhonePe to 99082482.\n\nHave you completed the payment?"
  );

  if (confirmPayment) {
    const amount = prompt("Enter the amount you donated (₹):");

    if (amount && !isNaN(amount) && amount > 0) {
      totalAmount += parseInt(amount);
      donorCount += 1;

      document.getElementById("totalAmount").innerText = totalAmount;
      document.getElementById("donorCount").innerText = donorCount;

      alert("🙏 Thank you for supporting a child's future through sports!");
    } else {
      alert("Please enter a valid donation amount.");
    }
  } else {
    alert("You can donate anytime. Thank you for caring ❤️");
  }
}
