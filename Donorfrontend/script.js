const API_URL = "http://localhost:5000/donations";

// Load existing donations on page load
window.onload = async function () {
  try {
    const res = await fetch(API_URL);
    const donations = await res.json();

    // Create table if not exists
    if (!document.getElementById("donationsTable")) {
      const table = document.createElement("table");
      table.id = "donationsTable";
      
      document.body.appendChild(table);
    }

    donations.forEach(addDonationToTable);
  } catch (err) {
    console.error("Error loading donations:", err);
  }
};

// Handle form submission
document.getElementById("donationForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const donation = {
    servings: document.getElementById("servings").value,
    foodType: document.getElementById("foodType").value,
    pickupTime: document.getElementById("pickupTime").value
  };

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(donation)
    });

    const result = await res.json();
    console.log("Saved donation:", result);

    addDonationToTable(result.donation);

    // Reset form
    document.getElementById("donationForm").reset();
  } catch (err) {
    console.error("Error saving donation:", err);
  }
});

// Add donation to table
function addDonationToTable(donation) {
  const table = document.getElementById("donationsTable").getElementsByTagName("tbody")[0];
  const newRow = table.insertRow();

  newRow.innerHTML = `
    <td>${donation.servings}</td>
    <td>${donation.foodType}</td>
    <td>${donation.pickupTime}</td>
    <td><button onclick="markCompleted(this)">${donation.status || "Active"}</button></td>
  `;
}

// Mark donation as completed
function markCompleted(button) {
  button.textContent = "Completed ✅";
  button.disabled = true;
}
