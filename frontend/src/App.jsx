
import React, { useState } from "react";
import "./App.css";

const services = [
  { id: "fuel", icon: "⛽", title: "Fuel Delivery", desc: "Schedule fuel delivery to your location." },
  { id: "parts", icon: "🔧", title: "Car & Bike Parts", desc: "Order spare parts and accessories." },
  { id: "rental", icon: "🚘", title: "Vehicle Rental", desc: "Rent cars and bikes for your journey." },
  { id: "help", icon: "🛠️", title: "Roadside Assistance", desc: "Request vehicle support." }
];

const products = [
  { name: "Engine Oil", category: "Maintenance", price: 650, icon: "🛢️" },
  { name: "Air Filter", category: "Car Parts", price: 450, icon: "🔧" },
  { name: "Brake Pads", category: "Car Parts", price: 1200, icon: "⚙️" },
  { name: "Spark Plug", category: "Bike Parts", price: 250, icon: "🔩" },
  { name: "Wiper Blades", category: "Accessories", price: 350, icon: "🚘" },
  { name: "Tyre Inflator", category: "Accessories", price: 1500, icon: "🛞" },
  { name: "Coolant", category: "Maintenance", price: 400, icon: "🧴" },
  { name: "Helmet", category: "Bike Parts", price: 900, icon: "🪖" }
];

const vehicles = [
  { name: "Hatchback", type: "Car", price: 1500, icon: "🚗" },
  { name: "Sedan", type: "Car", price: 2200, icon: "🚘" },
  { name: "SUV", type: "Car", price: 3500, icon: "🚙" },
  { name: "Premium Car", type: "Car", price: 5000, icon: "🏎️" },
  { name: "Scooter", type: "Bike", price: 500, icon: "🛵" },
  { name: "Motorcycle", type: "Bike", price: 700, icon: "🏍️" }
];

function App() {
  const [page, setPage] = useState("home");
  const [bookings, setBookings] = useState([]);
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [fuel, setFuel] = useState("Petrol");
  const [quantity, setQuantity] = useState("5");

  const [part, setPart] = useState(products[0].name);
  const [partQty, setPartQty] = useState("1");
  const [partVehicle, setPartVehicle] = useState("Car");

  const [vehicle, setVehicle] = useState(vehicles[0].name);
  const [rentalType, setRentalType] = useState("Self-drive");
  const [vehicleType, setVehicleType] = useState("Car");
  const [days, setDays] = useState("1");

  const [helpType, setHelpType] = useState("Mechanic Assistance");

  const [details, setDetails] = useState({
    name: "",
    phone: "",
    location: "",
    date: "",
    time: "",
    vehicleNumber: "",
    vehicleModel: ""
  });

  const [profileName, setProfileName] = useState("");

  const updateDetail = (e) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const showPage = (value) => {
    setPage(value);
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submitBooking = (e) => {
    e.preventDefault();

    const now = new Date();
    const scheduled = new Date(`${details.date}T${details.time}`);

    if (scheduled <= now) {
      setNotice("Please select a future date and time.");
      return;
    }

    let serviceName = "";
    let description = "";
    let amount = 0;

    if (page === "fuel") {
      if (Number(quantity) < 1 || Number(quantity) > 20) {
        setNotice("Enter a quantity between 1 and 20 litres.");
        return;
      }
      serviceName = "Fuel Delivery";
      description = `${fuel} - ${quantity} litres`;
      amount = Number(quantity) * (fuel === "Petrol" ? 105 : 92);
    }

    if (page === "parts") {
      const selected = products.find(p => p.name === part);
      serviceName = "Parts Delivery";
      description = `${part} × ${partQty} (${partVehicle})`;
      amount = selected.price * Number(partQty);
    }

    if (page === "rental") {
      if (Number(days) < 1 || Number(days) > 30) {
        setNotice("Rental duration must be between 1 and 30 days.");
        return;
      }
      const selected = vehicles.find(v => v.name === vehicle);
      serviceName = "Vehicle Rental";
      description = `${vehicle} - ${rentalType} - ${days} day(s)`;
      amount = selected.price * Number(days) +
        (rentalType === "Driver-based" ? 500 * Number(days) : 0);
    }

    if (page === "help") {
      serviceName = "Roadside Assistance";
      description = helpType;
      amount = 0;
    }

    const newBooking = {
      id: "SD" + Date.now().toString().slice(-8),
      service: serviceName,
      description,
      amount,
      status: "Request Received",
      name: details.name,
      location: details.location,
      date: details.date,
      time: details.time
    };

    setBookings([newBooking, ...bookings]);
    setProfileName(details.name);
    setNotice("Your request has been submitted successfully!");
    setDetails({
      name: "",
      phone: "",
      location: "",
      date: "",
      time: "",
      vehicleNumber: "",
      vehicleModel: ""
    });
    showPage("success");
  };

  const filteredProducts = products.filter(p =>
    (filter === "All" || p.category === filter) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const selectedVehicle = vehicles.find(v => v.name === vehicle);
  const selectedProduct = products.find(p => p.name === part);

  const pageTitle = {
    fuel: "Fuel Door Delivery",
    parts: "Spare Parts & Accessories",
    rental: "Vehicle Rental",
    help: "Roadside Assistance"
  };

  const bookingForm = (
    <div className="form-card">
      <h2>{pageTitle[page]}</h2>
      <p className="muted">Enter your details to schedule your service.</p>

      <form onSubmit={submitBooking}>
        {page === "fuel" && <>
          <label>Fuel Type</label>
          <select value={fuel} onChange={e => setFuel(e.target.value)}>
            <option>Petrol</option>
            <option>Diesel</option>
          </select>

          <label>Quantity (Litres)</label>
          <input type="number" min="1" max="20" value={quantity}
            onChange={e => setQuantity(e.target.value)} required />
          <p className="muted">Estimated demo price: ₹{quantity * (fuel === "Petrol" ? 105 : 92)}</p>
        </>}

        {page === "parts" && <>
          <label>Vehicle Type</label>
          <select value={partVehicle} onChange={e => setPartVehicle(e.target.value)}>
            <option>Car</option>
            <option>Bike</option>
          </select>

          <label>Select Part / Accessory</label>
          <select value={part} onChange={e => setPart(e.target.value)}>
            {products.map(p => <option key={p.name}>{p.name}</option>)}
          </select>

          <label>Quantity</label>
          <input type="number" min="1" max="10" value={partQty}
            onChange={e => setPartQty(e.target.value)} required />

          <label>Vehicle Model</label>
          <input name="vehicleModel" value={details.vehicleModel}
            onChange={updateDetail} placeholder="Enter vehicle model" required />

          <p className="muted">Estimated total: ₹{selectedProduct.price * Number(partQty)}</p>
        </>}

        {page === "rental" && <>
          <label>Vehicle Category</label>
          <select value={vehicleType} onChange={e => {
            setVehicleType(e.target.value);
            setVehicle(e.target.value === "Car" ? "Hatchback" : "Scooter");
          }}>
            <option>Car</option>
            <option>Bike</option>
          </select>

          <label>Select Vehicle</label>
          <select value={vehicle} onChange={e => setVehicle(e.target.value)}>
            {vehicles.filter(v => v.type === vehicleType).map(v =>
              <option key={v.name}>{v.name}</option>
            )}
          </select>

          <label>Rental Type</label>
          <select value={rentalType} onChange={e => setRentalType(e.target.value)}>
            <option>Self-drive</option>
            <option>Driver-based</option>
          </select>

          <label>Rental Duration (Days)</label>
          <input type="number" min="1" max="30" value={days}
            onChange={e => setDays(e.target.value)} required />

          <p className="muted">
            Estimated total: ₹{selectedVehicle.price * Number(days) +
              (rentalType === "Driver-based" ? 500 * Number(days) : 0)}
            {" "} (demo price)
          </p>
          <p className="small-note">Actual rental requires provider approval, age eligibility and valid driving documents where applicable.</p>
        </>}

        {page === "help" && <>
          <label>Assistance Required</label>
          <select value={helpType} onChange={e => setHelpType(e.target.value)}>
            <option>Mechanic Assistance</option>
            <option>Tyre Assistance</option>
            <option>Battery Assistance</option>
            <option>Vehicle Breakdown</option>
            <option>Towing Request</option>
          </select>
        </>}

        <div className="form-divider">Customer Details</div>

        <label>Full Name</label>
        <input name="name" value={details.name} onChange={updateDetail}
          placeholder="Enter your name" required />

        <label>Phone Number</label>
        <input name="phone" type="tel" pattern="[0-9]{10}"
          value={details.phone} onChange={updateDetail}
          placeholder="10-digit phone number" required />

        <label>Delivery / Pickup Location</label>
        <textarea name="location" value={details.location}
          onChange={updateDetail} placeholder="Enter complete location" required />

        <label>Date</label>
        <input type="date" name="date" min={new Date().toLocaleDateString("en-CA")}
          value={details.date} onChange={updateDetail} required />

        <label>Preferred Time</label>
        <input type="time" name="time" value={details.time}
          onChange={updateDetail} required />

        {page !== "parts" && <>
          <label>Vehicle Number (optional)</label>
          <input name="vehicleNumber" value={details.vehicleNumber}
            onChange={updateDetail} placeholder="Vehicle registration number" />
        </>}

        <button className="primary-btn" type="submit">
          Submit {page === "rental" ? "Rental Request" : "Booking Request"}
        </button>

        <p className="small-note">
          This is a demonstration application. No actual fuel, products,
          rental vehicles or assistance are dispatched.
        </p>
      </form>
    </div>
  );

  return (
    <div className="app">
      <header className="navbar">
        <button className="brand" onClick={() => showPage("home")}>
          🚗 SmartDrive
        </button>
        <nav>
          <button onClick={() => showPage("home")}>Home</button>
          <button onClick={() => showPage("services")}>Services</button>
          <button onClick={() => showPage("bookings")}>My Bookings</button>
        </nav>
      </header>

      {page === "home" && <>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">YOUR JOURNEY, OUR PRIORITY</span>
            <h1>Everything Your Vehicle Needs, In One Place.</h1>
            <p>Fuel delivery, spare parts, vehicle rentals and roadside assistance — all in one platform.</p>
            <button className="primary-btn" onClick={() => showPage("services")}>
              Explore Services →
            </button>
          </div>
          <div className="hero-art">🚘</div>
        </section>

        <section className="section">
          <div className="section-heading">
            <span className="eyebrow">WHAT WE OFFER</span>
            <h2>Our Services</h2>
            <p>Choose the service that you need.</p>
          </div>
          <div className="service-grid">
            {services.map(s => (
              <button className="service-card" key={s.id}
                onClick={() => showPage(s.id)}>
                <span className="service-icon">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <span className="card-link">Explore →</span>
              </button>
            ))}
          </div>
        </section>

        <section className="feature-strip">
          <div><strong>01</strong><h3>Convenient Booking</h3><p>Schedule services in advance.</p></div>
          <div><strong>02</strong><h3>Multiple Services</h3><p>Vehicle needs in one place.</p></div>
          <div><strong>03</strong><h3>Order Tracking</h3><p>View your submitted requests.</p></div>
        </section>
      </>}

      {page === "services" && <section className="section">
        <div className="section-heading">
          <h1>Explore All Services</h1>
          <p>Select a service to continue.</p>
        </div>
        <div className="service-grid">
          {services.map(s => (
            <button className="service-card" key={s.id} onClick={() => showPage(s.id)}>
              <span className="service-icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <span className="card-link">Book Now →</span>
            </button>
          ))}
        </div>
      </section>}

      {["fuel", "parts", "rental", "help"].includes(page) && (
        <section className="section">
          <button className="back-btn" onClick={() => showPage("services")}>← Back to Services</button>

          {page === "parts" && <>
            <div className="section-heading">
              <h1>Shop Vehicle Parts</h1>
              <p>Browse our sample catalogue and select a product in the booking form.</p>
            </div>
            <div className="shop-controls">
              <input placeholder="Search products..." value={search}
                onChange={e => setSearch(e.target.value)} />
              <select value={filter} onChange={e => setFilter(e.target.value)}>
                {["All", "Maintenance", "Car Parts", "Bike Parts", "Accessories"].map(x =>
                  <option key={x}>{x}</option>
                )}
              </select>
            </div>
            <div className="product-grid">
              {filteredProducts.map(p => (
                <div className="product-card" key={p.name}>
                  <span>{p.icon}</span>
                  <h3>{p.name}</h3>
                  <p>{p.category}</p>
                  <strong>₹{p.price}</strong>
                  <button onClick={() => { setPart(p.name); setPartQty("1"); }}>
                    Select Product
                  </button>
                </div>
              ))}
              {filteredProducts.length === 0 && <p>No products found.</p>}
            </div>
          </>}

          {page === "rental" && <>
            <div className="section-heading">
              <h1>Find Your Rental Vehicle</h1>
              <p>Choose a car or bike and select your rental type.</p>
            </div>
            <div className="rental-grid">
              {vehicles.map(v => (
                <button className={`rental-card ${vehicle === v.name ? "selected" : ""}`}
                  key={v.name} onClick={() => {
                    setVehicle(v.name);
                    setVehicleType(v.type);
                  }}>
                  <span>{v.icon}</span>
                  <h3>{v.name}</h3>
                  <p>{v.type}</p>
                  <strong>₹{v.price} / day</strong>
                </button>
              ))}
            </div>
          </>}

          {bookingForm}
        </section>
      )}

      {page === "bookings" && <section className="section">
        <div className="section-heading">
          <h1>My Bookings</h1>
          <p>View your submitted service requests.</p>
        </div>
        {bookings.length === 0 ? (
          <div className="empty-state">
            <span>📋</span>
            <h3>No bookings yet</h3>
            <p>Your bookings will appear here.</p>
            <button className="primary-btn" onClick={() => showPage("services")}>
              Explore Services
            </button>
          </div>
        ) : bookings.map(b => (
          <div className="booking-item" key={b.id}>
            <div className="booking-top">
              <strong>{b.service}</strong>
              <span className="status">{b.status}</span>
            </div>
            <p>{b.description}</p>
            <p>Booking ID: {b.id}</p>
            <p>Location: {b.location}</p>
            <p>Scheduled: {b.date} at {b.time}</p>
            {b.amount > 0 && <strong>Estimated amount: ₹{b.amount}</strong>}
          </div>
        ))}
      </section>}

      {page === "success" && <section className="success-page">
        <div className="success-card">
          <span className="success-icon">✓</span>
          <h1>Request Submitted!</h1>
          <p>Your SmartDrive request has been added to your booking history.</p>
          <button className="primary-btn" onClick={() => showPage("bookings")}>
            View My Bookings
          </button>
          <button className="secondary-btn" onClick={() => showPage("services")}>
            Explore More Services
          </button>
        </div>
      </section>}

      <footer className="footer">
        <h2>🚗 SmartDrive</h2>
        <p>Your vehicle assistance partner.</p>
        <p>© 2026 SmartDrive. Demonstration project.</p>
      </footer>
    </div>
  );
}

export default App;
