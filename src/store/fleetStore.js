import { create } from 'zustand';

export const useFleetStore = create((set) => ({
    // Executive KPIs
    kpis: {
        activeFleet: 24,
        maintenanceAlerts: 3,
        utilizationRate: 82,
        infrastructureRisk: 14.5,
    },

    // Stress Analytics Data (Top 5 Vehicles)
    stressMetrics: [
        { name: 'TRK-001', actual: 12400, stress: 15600 },
        { name: 'TRK-002', actual: 9800, stress: 14200 },
        { name: 'VAN-001', actual: 4500, stress: 5100 },
        { name: 'TRK-003', actual: 11200, stress: 18900 },
        { name: 'VAN-002', actual: 3200, stress: 3400 },
    ],

    // Road Health Data (Leaflet Segments)
    roadSegments: [
        { id: 1, name: 'Mumbai-Pune Exp', damage: 2, coords: [[19.076, 72.877], [18.520, 73.856]] },
        { id: 2, name: 'Delhi-Agra NH44', damage: 8, coords: [[28.613, 77.209], [27.176, 78.008]] },
        { id: 3, name: 'Bengaluru-Mysuru', damage: 5, coords: [[12.971, 77.594], [12.295, 76.639]] },
        { id: 4, name: 'Chennai-Vellore', damage: 9, coords: [[13.082, 80.270], [12.916, 79.132]] },
    ],

    // Actions
    reportHazard: (segmentId, damageIncrease) => set((state) => {
        const updatedSegments = state.roadSegments.map(s =>
            s.id === segmentId ? { ...s, damage: Math.min(10, s.damage + damageIncrease) } : s
        );

        // Recalculate Risk Index based on average damage
        const totalDamage = updatedSegments.reduce((sum, s) => sum + s.damage, 0);
        const avgDamage = totalDamage / updatedSegments.length;
        const newRisk = (avgDamage * 10).toFixed(1);

        return {
            roadSegments: updatedSegments,
            kpis: { ...state.kpis, infrastructureRisk: parseFloat(newRisk) }
        };
    }),

    updateKpis: (newKpis) => set((state) => ({
        kpis: { ...state.kpis, ...newKpis }
    }))
}));
