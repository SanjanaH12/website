from flask import Flask, render_template, request, redirect, url_for, flash
import csv, os

app = Flask(__name__)
app.secret_key = "secret-key"

UPLOAD_FOLDER = "certificates"
CSV_FILE = "ngo_data.csv"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@app.route('/')
def home():
    return render_template("register.html")

@app.route('/register', methods=['POST'])
def register():
    org_name = request.form['org_name']
    org_type = request.form['org_type']
    contact_name = request.form['contact_name']
    email = request.form['email']
    phone = request.form['phone']
    address = request.form['address']
    certificate = request.files['certificate']

    cert_path = os.path.join(UPLOAD_FOLDER, certificate.filename)
    certificate.save(cert_path)

    write_header = not os.path.exists(CSV_FILE)
    with open(CSV_FILE, 'a', newline='') as f:
        writer = csv.writer(f)
        if write_header:
            writer.writerow(['Organization Name', 'Type', 'Contact Name', 'Email', 'Phone', 'Address', 'Certificate'])
        writer.writerow([org_name, org_type, contact_name, email, phone, address, cert_path])

    flash("✅ Registration submitted successfully! Awaiting verification.")
    return redirect(url_for('home'))

@app.route('/dashboard')
def dashboard():
    ngos = []
    if os.path.exists(CSV_FILE):
        with open(CSV_FILE, 'r') as f:
            reader = csv.DictReader(f)
            ngos = list(reader)
    return render_template("dashboard.html", ngos=ngos)

if __name__ == "__main__":
    app.run(debug=True)
