// Mock API service — replace these with real axios calls to your backend
// GET /api/dashboard?vehicleType=ALL&status=ALL

const MOCK_FLEET = [
    { id: 1, name: 'MH-12 AB 3421', plate: 'TRK-001', type: 'Truck', status: 'Ready', utilization: 82, hours: 7.5, route: 'Mumbai–Pune' },
    { id: 2, name: 'DL-02 CD 5567', plate: 'TRK-002', type: 'Truck', status: 'Busy', utilization: 91, hours: 9.0, route: 'Delhi–Agra' },
    { id: 3, name: 'KA-09 EF 7890', plate: 'VAN-001', type: 'Van', status: 'Ready', utilization: 55, hours: 4.5, route: 'Bengaluru–Mysuru' },
    { id: 4, name: 'GJ-01 GH 1122', plate: 'TRK-003', type: 'Truck', status: 'Maintenance', utilization: 0, hours: 0, route: null },
    { id: 5, name: 'TN-07 IJ 3344', plate: 'VAN-002', type: 'Van', status: 'Busy', utilization: 75, hours: 6.0, route: 'Chennai–Vellore' },
    { id: 6, name: 'RJ-14 KL 5566', plate: 'TRK-004', type: 'Truck', status: 'Ready', utilization: 40, hours: 3.0, route: 'Jaipur–Jodhpur' },
];

const MOCK_CARGO = [
    { id: 1, name: 'Electronics Batch #A47', client: 'TechCorp Ltd', destination: 'Hyderabad', dueDate: 'Today 6PM', priority: 'HIGH', weight: '2.4T' },
    { id: 2, name: 'FMCG Pallets #B12', client: 'RetailMart', destination: 'Pune', dueDate: 'Tomorrow', priority: 'MEDIUM', weight: '1.8T' },
    { id: 3, name: 'Auto Parts #C09', client: 'AutoHub India', destination: 'Chennai', dueDate: 'Feb 23', priority: 'LOW', weight: '0.9T' },
    { id: 4, name: 'Pharmaceutical #D33', client: 'HealthPlus', destination: 'Mumbai', dueDate: 'Today 9PM', priority: 'HIGH', weight: '0.5T' },
    { id: 5, name: 'Construction Materials', client: 'BuildWell Corp', destination: 'Surat', dueDate: 'Feb 24', priority: 'MEDIUM', weight: '5.1T' },
];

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
