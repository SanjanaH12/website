from flask import Flask, render_template, request, jsonify
import requests
import csv
import os
from datetime import datetime

app = Flask(__name__)
CSV_FILE = "donations.csv"

# Save donation to CSV
def save_donation(data, lat, lng):
    fieldnames = ["name", "contact", "address", "servings", "lat", "lng", "timestamp"]
    write_header = not os.path.exists(CSV_FILE)
    
    with open(CSV_FILE, "a", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        if write_header:
            writer.writeheader()
        writer.writerow({
            "name": data["name"],
            "contact": data["contact"],
            "address": data["address"],
            "servings": data["servings"],
            "lat": lat,
            "lng": lng,
            "timestamp": datetime.now().isoformat()
        })

# Load all donations
def load_donations():
    donations = []
    if os.path.exists(CSV_FILE):
        with open(CSV_FILE, "r") as f:
            reader = csv.DictReader(f)
            for row in reader:
                donations.append({
                    "name": row["name"],
                    "contact": row["contact"],
                    "address": row["address"],
                    "servings": row["servings"],
                    "lat": float(row["lat"]),
                    "lng": float(row["lng"])
                })
    return donations

# Dashboard page
@app.route('/')
def dashboard():
    donations = load_donations()
    return render_template("dashboard.html", donations=donations)

# API to add donation
@app.route('/add_donation', methods=['POST'])
def add_donation():
    data = request.json
    name = data.get("name")
    contact = data.get("contact")
    address = data.get("address")
    servings = data.get("servings")

    if not all([name, contact, address, servings]):
        return jsonify({"error": "All fields are required"}), 400

    # Geocode address
    url = f"https://nominatim.openstreetmap.org/search?format=json&q={address}"
    res = requests.get(url, headers={'User-Agent': 'FoodWasteApp'})
    coords = res.json()
    if not coords:
        return jsonify({"error": "Address not found"}), 400

    lat = float(coords[0]["lat"])
    lng = float(coords[0]["lon"])

    # Save to CSV
    save_donation(data, lat, lng)

    return jsonify({
        "name": name,
        "contact": contact,
        "address": address,
        "servings": servings,
        "lat": lat,
        "lng": lng
    })

if __name__ == "__main__":
    app.run(debug=True)
