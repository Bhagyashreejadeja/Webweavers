import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";

const db = new Database("fleet.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS vehicles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    plate TEXT UNIQUE,
    model TEXT,
    type TEXT,
    capacity TEXT,
    capacity_kg INTEGER,
    odometer INTEGER,
    status TEXT DEFAULT 'Idle'
  );
  CREATE TABLE IF NOT EXISTS drivers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    license_no TEXT,
    expiry TEXT,
    completion_rate INTEGER DEFAULT 0,
    safety_score INTEGER DEFAULT 0,
    complaints INTEGER DEFAULT 0,
    status TEXT DEFAULT 'Available',
    duty_status TEXT DEFAULT 'On Duty'
  );
  CREATE TABLE IF NOT EXISTS trips (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vehicle_id INTEGER,
    driver_id INTEGER,
    cargo_weight INTEGER,
    origin TEXT,
    destination TEXT,
    fuel_cost INTEGER,
    status TEXT DEFAULT 'Pending',
    FOREIGN KEY(vehicle_id) REFERENCES vehicles(id),
    FOREIGN KEY(driver_id) REFERENCES drivers(id)
  );
  CREATE TABLE IF NOT EXISTS maintenance_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vehicle_id INTEGER,
    issue TEXT,
    date TEXT,
    cost TEXT DEFAULT '0',
    status TEXT DEFAULT 'New',
    FOREIGN KEY(vehicle_id) REFERENCES vehicles(id)
  );
  CREATE TABLE IF NOT EXISTS expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    trip_id INTEGER,
    fuel_cost INTEGER,
    misc_cost INTEGER,
    status TEXT DEFAULT 'Done',
    FOREIGN KEY(trip_id) REFERENCES trips(id)
  );
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT,
    name TEXT,
    role TEXT -- 'Manager', 'Dispatcher', 'Safety Officer', 'Financial Analyst'
  );
`);

// Seed initial data if empty
const count = db.prepare("SELECT COUNT(*) as count FROM vehicles").get().count;
if (count === 0) {
  const insert = db.prepare("INSERT INTO vehicles (plate, model, type, capacity, capacity_kg, odometer, status) VALUES (?, ?, ?, ?, ?, ?, ?)");
  insert.run("MH 00", "2017 Mini", "Mini", "5 tonn", 5000, 79000, "Idle");
  insert.run("TR 123", "Volvo FH", "Truck", "20 tons", 20000, 125000, "Busy");
  insert.run("VN 456", "Ford Transit", "Van", "2 tons", 2000, 45000, "Ready");
}

const driverCount = db.prepare("SELECT COUNT(*) as count FROM drivers").get().count;
if (driverCount === 0) {
  const insert = db.prepare("INSERT INTO drivers (name, license_no, expiry, completion_rate, safety_score, complaints) VALUES (?, ?, ?, ?, ?, ?)");
  insert.run("John Doe", "23223", "22/36", 92, 89, 4);
  insert.run("Jane Smith", "45678", "12/30", 88, 95, 1);
  insert.run("Mike Ross", "99887", "05/28", 95, 92, 0);
}

const tripCount = db.prepare("SELECT COUNT(*) as count FROM trips").get().count;
if (tripCount === 0) {
  const insert = db.prepare("INSERT INTO trips (vehicle_id, driver_id, cargo_weight, origin, destination, fuel_cost, status) VALUES (?, ?, ?, ?, ?, ?, ?)");
  insert.run(1, 1, 2000, "Mumbai", "Pune", 500, "On way");
}

// Seed users if empty
const userCount = db.prepare("SELECT COUNT(*) as count FROM users").get().count;
if (userCount === 0) {
  const insert = db.prepare("INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)");
  insert.run("manager@fleetflow.com", "password123", "Admin Manager", "Manager");
  insert.run("dispatcher@fleetflow.com", "password123", "Dave Dispatch", "Dispatcher");
  insert.run("safety@fleetflow.com", "password123", "Sarah Safety", "Safety Officer");
  insert.run("finance@fleetflow.com", "password123", "Fred Finance", "Financial Analyst");
}

async function startServer() {
  const app = express();
  app.use(express.json());
  const PORT = 3000;

  // Auth API
  app.post("/api/login", (req, res) => {
    const { email, password } = req.body;
    const user = db.prepare("SELECT * FROM users WHERE email = ? AND password = ?").get(email, password);
    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword, token: "mock-jwt-token-" + user.id });
    } else {
      res.status(401).json({ error: "Invalid email or password" });
    }
  });

  app.post("/api/register", (req, res) => {
    const { email, password, name, role } = req.body;
    try {
      const info = db.prepare("INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)").run(email, password, name, role);
      res.json({ id: info.lastInsertRowid });
    } catch (error) {
      res.status(400).json({ error: "Email already exists" });
    }
  });

  // Dashboard API
  app.get("/api/dashboard", (req, res) => {
    const vehicles = db.prepare("SELECT * FROM vehicles").all();
    const activeFleet = vehicles.length;
    const maintenanceAlerts = vehicles.filter(v => v.status === 'Maintenance').length;
    const utilizationRate = 78; // Mocked for now
    const pendingCargo = db.prepare("SELECT COUNT(*) as count FROM trips WHERE status = 'Pending'").get().count;

    res.json({
      activeFleet,
      maintenanceAlerts,
      utilizationRate,
      pendingCargo
    });
  });

  // Vehicle Registry API
  app.get("/api/vehicles", (req, res) => {
    const { search = "" } = req.query;
    const vehicles = db.prepare("SELECT * FROM vehicles WHERE plate LIKE ? OR model LIKE ?").all(`%${search}%`, `%${search}%`);
    res.json(vehicles);
  });

  app.post("/api/vehicles", (req, res) => {
    const { plate, model, type, capacity, odometer } = req.body;
    // Simple capacity parsing for kg
    let capacity_kg = parseInt(capacity) || 0;
    if (capacity.toLowerCase().includes('ton')) capacity_kg *= 1000;

    try {
      const info = db.prepare("INSERT INTO vehicles (plate, model, type, capacity, capacity_kg, odometer) VALUES (?, ?, ?, ?, ?, ?)").run(plate, model, type, capacity, capacity_kg, odometer);
      res.json({ id: info.lastInsertRowid });
    } catch (error) {
      res.status(400).json({ error: "Plate already exists or invalid data" });
    }
  });

  app.delete("/api/vehicles/:id", (req, res) => {
    db.prepare("DELETE FROM vehicles WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // Drivers API
  app.get("/api/drivers", (req, res) => {
    const drivers = db.prepare("SELECT * FROM drivers").all();
    res.json(drivers);
  });

  app.patch("/api/drivers/:id/duty", (req, res) => {
    const { duty_status } = req.body;
    try {
      db.prepare("UPDATE drivers SET duty_status = ? WHERE id = ?").run(duty_status, req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to update duty status" });
    }
  });

  // Trips API
  app.get("/api/trips", (req, res) => {
    const trips = db.prepare(`
      SELECT t.*, v.type as vehicle_type, v.plate as vehicle_plate, d.name as driver_name 
      FROM trips t 
      JOIN vehicles v ON t.vehicle_id = v.id 
      JOIN drivers d ON t.driver_id = d.id
    `).all();
    res.json(trips);
  });

  app.post("/api/trips", (req, res) => {
    const { vehicle_id, driver_id, cargo_weight, origin, destination, fuel_cost } = req.body;
    
    // Check vehicle capacity
    const vehicle = db.prepare("SELECT capacity_kg FROM vehicles WHERE id = ?").get(vehicle_id);
    if (cargo_weight > vehicle.capacity_kg) {
      return res.status(400).json({ error: `Too heavy! Vehicle capacity is ${vehicle.capacity_kg}kg` });
    }

    try {
      const info = db.prepare("INSERT INTO trips (vehicle_id, driver_id, cargo_weight, origin, destination, fuel_cost) VALUES (?, ?, ?, ?, ?, ?)").run(vehicle_id, driver_id, cargo_weight, origin, destination, fuel_cost);
      
      // Update vehicle and driver status
      db.prepare("UPDATE vehicles SET status = 'Busy' WHERE id = ?").run(vehicle_id);
      db.prepare("UPDATE drivers SET status = 'Busy' WHERE id = ?").run(driver_id);

      res.json({ id: info.lastInsertRowid });
    } catch (error) {
      res.status(500).json({ error: "Failed to dispatch trip" });
    }
  });

  // Maintenance API
  app.get("/api/maintenance", (req, res) => {
    const logs = db.prepare(`
      SELECT m.*, v.plate as vehicle_plate, v.model as vehicle_model 
      FROM maintenance_logs m 
      JOIN vehicles v ON m.vehicle_id = v.id
      ORDER BY m.id DESC
    `).all();
    res.json(logs);
  });

  app.post("/api/maintenance", (req, res) => {
    const { vehicle_id, issue, date } = req.body;
    try {
      const info = db.prepare("INSERT INTO maintenance_logs (vehicle_id, issue, date) VALUES (?, ?, ?)").run(vehicle_id, issue, date);
      
      // Auto-Hide Rule: Mark vehicle as 'Maintenance' (In Shop)
      db.prepare("UPDATE vehicles SET status = 'Maintenance' WHERE id = ?").run(vehicle_id);
      
      res.json({ id: info.lastInsertRowid });
    } catch (error) {
      res.status(500).json({ error: "Failed to create maintenance log" });
    }
  });

  // Expenses API
  app.get("/api/expenses", (req, res) => {
    const expenses = db.prepare(`
      SELECT e.*, t.id as trip_id, d.name as driver_name, t.origin, t.destination 
      FROM expenses e 
      JOIN trips t ON e.trip_id = t.id
      JOIN drivers d ON t.driver_id = d.id
      ORDER BY e.id DESC
    `).all();
    res.json(expenses);
  });

  app.post("/api/expenses", (req, res) => {
    const { trip_id, fuel_cost, misc_cost } = req.body;
    try {
      const info = db.prepare("INSERT INTO expenses (trip_id, fuel_cost, misc_cost) VALUES (?, ?, ?)").run(trip_id, fuel_cost, misc_cost);
      res.json({ id: info.lastInsertRowid });
    } catch (error) {
      res.status(500).json({ error: "Failed to log expense" });
    }
  });

  // Analytics API
  app.get("/api/analytics", (req, res) => {
    // KPIs
    const totalFuel = db.prepare("SELECT SUM(fuel_cost) as total FROM expenses").get().total || 0;
    const vehicles = db.prepare("SELECT * FROM vehicles").all();
    const busyVehicles = vehicles.filter(v => v.status === 'Busy').length;
    const utilizationRate = vehicles.length > 0 ? Math.round((busyVehicles / vehicles.length) * 100) : 0;

    // Charts Data (Mocked for trend)
    const efficiencyTrend = [
      { month: 'Jan', efficiency: 12 },
      { month: 'Feb', efficiency: 15 },
      { month: 'Mar', efficiency: 14 },
      { month: 'Apr', efficiency: 18 },
      { month: 'May', efficiency: 16 },
      { month: 'Jun', efficiency: 20 },
    ];

    const costliestVehicles = db.prepare(`
      SELECT v.plate, SUM(e.fuel_cost + e.misc_cost) as total_cost 
      FROM vehicles v
      JOIN trips t ON t.vehicle_id = v.id
      JOIN expenses e ON e.trip_id = t.id
      GROUP BY v.id
      ORDER BY total_cost DESC
      LIMIT 5
    `).all();

    // Financial Summary
    const financialSummary = [
      { month: 'Jan', revenue: 17, fuel: 6, maintenance: 2, profit: 9 },
      { month: 'Feb', revenue: 19, fuel: 7, maintenance: 1, profit: 11 },
      { month: 'Mar', revenue: 16, fuel: 5, maintenance: 3, profit: 8 },
    ];

    res.json({
      kpis: {
        totalFuelCost: `Rs. ${totalFuel}k`,
        fleetRoi: '12.5%',
        utilizationRate: `${utilizationRate}%`
      },
      efficiencyTrend,
      costliestVehicles,
      financialSummary
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
