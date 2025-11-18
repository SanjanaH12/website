// Fetch summary for dashboard
if (document.getElementById("activeDonations")) {
  fetch("http://localhost:5000/summary")
    .then(res => res.json())
    .then(data => {
      document.getElementById("activeDonations").innerText =
        "Active: " + data.activeDonations + " meals";
      document.getElementById("completedDonations").innerText =
        "Completed: " + data.completedDonations + " meals";
      document.getElementById("activeRequests").innerText =
        "Active: " + data.activeRequests + " requests";
      document.getElementById("pastRequests").innerText =
        "Past: " + data.pastRequests + " requests";

      const historyPreview = document.getElementById("historyPreview");
      historyPreview.innerHTML = data.history
        .slice(0, 2)
        .map(item => `<p>${item.date}: ${item.action}</p>`)
        .join("");
    });
}

// Donations table
if (document.getElementById("donationsTable")) {
  fetch("http://localhost:5000/donations")
    .then(res => res.json())
    .then(data => {
      const tbody = document.getElementById("donationsTable");
      tbody.innerHTML = data
        .map(
          d =>
            `<tr><td>${d.date}</td><td>${d.donor}</td><td>${d.meals}</td><td>${d.status}</td></tr>`
        )
        .join("");
    });
}

// Requests table
if (document.getElementById("requestsTable")) {
  fetch("http://localhost:5000/requests")
    .then(res => res.json())
    .then(data => {
      const tbody = document.getElementById("requestsTable");
      tbody.innerHTML = data
        .map(
          r =>
            `<tr><td>${r.date}</td><td>${r.receiver}</td><td>${r.meals}</td><td>${r.status}</td></tr>`
        )
        .join("");
    });
}

// History list
if (document.getElementById("historyList")) {
  fetch("http://localhost:5000/history")
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("historyList");
      list.innerHTML = data
        .map(item => `<li>${item.date}: ${item.action}</li>`)
        .join("");
    });
}
