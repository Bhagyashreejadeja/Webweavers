// Mock API service — replace these with real axios calls to your backend
// GET /api/dashboard?vehicleType=ALL&status=ALL

const MOCK_FLEET = [
    { id: 1, name: 'MH-12 AB 3421', plate: 'TRK-001', type: 'Truck', status: 'Ready', utilization: 82, hours: 7.5, route: 'Mumbai–Pune', capacity_kg: 20000 },
    { id: 2, name: 'DL-02 CD 5567', plate: 'TRK-002', type: 'Truck', status: 'Busy', utilization: 91, hours: 9.0, route: 'Delhi–Agra', capacity_kg: 25000 },
    { id: 3, name: 'KA-09 EF 7890', plate: 'VAN-001', type: 'Van', status: 'Ready', utilization: 55, hours: 4.5, route: 'Bengaluru–Mysuru', capacity_kg: 2000 },
    { id: 4, name: 'GJ-01 GH 1122', plate: 'TRK-003', type: 'Truck', status: 'Maintenance', utilization: 0, hours: 0, route: null, capacity_kg: 15000 },
    { id: 5, name: 'TN-07 IJ 3344', plate: 'VAN-002', type: 'Van', status: 'Busy', utilization: 75, hours: 6.0, route: 'Chennai–Vellore', capacity_kg: 2500 },
    { id: 6, name: 'RJ-14 KL 5566', plate: 'TRK-004', type: 'Truck', status: 'Ready', utilization: 40, hours: 3.0, route: 'Jaipur–Jodhpur', capacity_kg: 18000 },
];

const MOCK_CARGO = [
    { id: 1, name: 'Electronics Batch #A47', client: 'TechCorp Ltd', destination: 'Hyderabad', dueDate: 'Today 6PM', priority: 'HIGH', weight: '2.4T' },
    { id: 2, name: 'FMCG Pallets #B12', client: 'RetailMart', destination: 'Pune', dueDate: 'Tomorrow', priority: 'MEDIUM', weight: '1.8T' },
    { id: 3, name: 'Auto Parts #C09', client: 'AutoHub India', destination: 'Chennai', dueDate: 'Feb 23', priority: 'LOW', weight: '0.9T' },
    { id: 4, name: 'Pharmaceutical #D33', client: 'HealthPlus', destination: 'Mumbai', dueDate: 'Today 9PM', priority: 'HIGH', weight: '0.5T' },
    { id: 5, name: 'Construction Materials', client: 'BuildWell Corp', destination: 'Surat', dueDate: 'Feb 24', priority: 'MEDIUM', weight: '5.1T' },
];

const MOCK_DRIVERS = [
    { id: 1, name: 'Suresh Kumar', license: 'DL12345', expiry: '2026-12-31', completion: 95, safety: 92, complaints: 1, status: 'Ready', duty: 'On Duty' },
    { id: 2, name: 'Ramesh Singh', license: 'DL67890', expiry: '2025-05-20', completion: 88, safety: 85, complaints: 3, status: 'Busy', duty: 'On Duty' },
    { id: 3, name: 'Amit Patel', license: 'DL11223', expiry: '2024-01-10', completion: 92, safety: 89, complaints: 4, status: 'Ready', duty: 'Suspended' },
    { id: 4, name: 'John Doe', license: '23223', expiry: '2036-02-22', completion: 92, safety: 89, complaints: 4, status: 'Ready', duty: 'On Duty' },
];


const MOCK_TRIPS = [
    { id: 1, vehicleIdx: 0, driverId: 2, origin: 'Mumbai', destination: 'Pune', weight: 15000, fuel: 4500, status: 'On way', fleetType: 'Truck' },
    { id: 2, vehicleIdx: 2, driverId: 1, origin: 'Bengaluru', destination: 'Mysuru', weight: 800, fuel: 1200, status: 'Scheduled', fleetType: 'Van' },
];

const MOCK_MAINTENANCE = [
    { id: 321, vehicleId: 1, issue: 'Engine Issue', date: '2026-02-20', cost: 10000, status: 'New', vehiclePlate: 'TATA' },
];

const MOCK_FINANCIAL_REPORTS = {
    kpis: {
        fuelCost: '2.6 L',
        roi: '12.5%',
        utilization: '82%'
    },
    monthlySummary: [
        { month: 'Jan', revenue: 1700000, fuel: 600000, maintenance: 200000, profit: 900000 },
        { month: 'Dec', revenue: 1550000, fuel: 580000, maintenance: 150000, profit: 820000 },
        { month: 'Nov', revenue: 1400000, fuel: 550000, maintenance: 180000, profit: 670000 },
    ],
    trends: {
        fuelEfficiency: [12, 11, 13, 12, 14, 13.5, 15],
        costliestVehicles: [
            { model: 'TATA Prima', cost: 45000 },
            { model: 'Ashok Leyland', cost: 38000 },
            { model: 'Eicher Pro', cost: 32000 },
            { model: 'BharatBenz', cost: 28000 },
            { model: 'Mahindra Blazo', cost: 25000 },
        ]
    }
};


// Simulate network latency
const delay = ms => new Promise(res => setTimeout(res, ms));

export const fetchDashboardMetrics = async ({ vehicleType = 'ALL', status = 'ALL' } = {}) => {
    await delay(900);  // simulate network

    // Filter fleet
    const filteredFleet = MOCK_FLEET.filter(v => {
        if (vehicleType !== 'ALL' && v.type !== vehicleType) return false;
        if (status !== 'ALL' && v.status !== status) return false;
        return true;
    });

    const activeFleet = filteredFleet.filter(v => v.status !== 'Maintenance').length;
    const maintenanceAlerts = filteredFleet.filter(v => v.status === 'Maintenance').length;
    const avgUtil = filteredFleet.length
        ? Math.round(filteredFleet.reduce((s, v) => s + v.utilization, 0) / filteredFleet.length)
        : 0;

    return {
        metrics: {
            activeFleet,
            maintenanceAlerts,
            utilizationRate: avgUtil,
            pendingCargo: MOCK_CARGO.length,
        },
        fleet: filteredFleet,
        cargo: MOCK_CARGO,
    };
};

export const fetchVehicles = async () => {
    await delay(600);
    return MOCK_FLEET;
};

export const createVehicle = async (vehicleData) => {
    await delay(800);
    const newVehicle = {
        id: Date.now(),
        ...vehicleData,
        status: 'Ready',
        utilization: 0,
        hours: 0,
        route: null
    };
    MOCK_FLEET.unshift(newVehicle);
    return newVehicle;
};

export const fetchDrivers = async () => {
    await delay(500);
    return MOCK_DRIVERS;
};

export const fetchTrips = async () => {
    await delay(700);
    return MOCK_TRIPS;
};

export const createTrip = async (tripData) => {
    await delay(1000);

    // Asset Syncing: Set vehicle and driver to Busy
    const vehicleIdx = MOCK_FLEET.findIndex(v => v.id === parseInt(tripData.vehicleId));
    if (vehicleIdx !== -1) {
        MOCK_FLEET[vehicleIdx].status = 'Busy';
    }

    const driverIdx = MOCK_DRIVERS.findIndex(d => d.id === parseInt(tripData.driverId));
    if (driverIdx !== -1) {
        MOCK_DRIVERS[driverIdx].status = 'Busy';
    }

    const newTrip = {
        id: MOCK_TRIPS.length + 1,
        ...tripData,
        status: 'On way'
    };
    MOCK_TRIPS.unshift(newTrip);
    return newTrip;
};

export const fetchMaintenanceLogs = async () => {
    await delay(600);
    return MOCK_MAINTENANCE;
};

export const createMaintenanceLog = async (logData) => {
    await delay(900);

    // Auto-Hide Rule: Mark vehicle as "In Shop"
    const vehicleIdx = MOCK_FLEET.findIndex(v => v.id === parseInt(logData.vehicleId));
    if (vehicleIdx !== -1) {
        MOCK_FLEET[vehicleIdx].status = 'In Shop';
    }

    const vehicle = MOCK_FLEET[vehicleIdx];
    const newLog = {
        id: MOCK_MAINTENANCE.length + 322,
        ...logData,
        vehiclePlate: vehicle?.model || 'Unknown',
        status: 'New'
    };
    MOCK_MAINTENANCE.unshift(newLog);
    return newLog;
};

export const fetchFinancialReports = async () => {
    await delay(1000);
    return MOCK_FINANCIAL_REPORTS;
};

