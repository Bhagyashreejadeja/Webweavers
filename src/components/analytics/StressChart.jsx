import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Cell
} from 'recharts';
import { useFleetStore } from '../../store/fleetStore';

const StressChart = () => {
    const stressMetrics = useFleetStore((state) => state.stressMetrics);

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-slate-900 text-white p-4 rounded-2xl border border-white/10 shadow-2xl backdrop-blur-md">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{label}</p>
                    <div className="space-y-1">
                        <p className="text-sm font-bold flex items-center justify-between gap-8">
                            <span className="text-blue-400">Actual KM:</span>
                            <span>{payload[0].value.toLocaleString()}</span>
                        </p>
                        <p className="text-sm font-bold flex items-center justify-between gap-8">
                            <span className="text-amber-400">Stress KM:</span>
                            <span>{payload[1].value.toLocaleString()}</span>
                        </p>
                    </div>
                    <div className="mt-3 pt-2 border-t border-white/5">
                        <p className="text-[9px] italic text-slate-500">
                            Stress KM accounts for road damage and payload weight.
                        </p>
                    </div>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={stressMetrics}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 10, fontWeight: 800, fill: '#64748B' }}
                        dy={10}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 10, fontWeight: 800, fill: '#64748B' }}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F1F5F9' }} />
                    <Legend
                        verticalAlign="top"
                        align="right"
                        iconType="circle"
                        wrapperStyle={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', paddingBottom: '20px' }}
                    />
                    <Bar
                        dataKey="actual"
                        name="Actual Odometer"
                        fill="#3B82F6"
                        radius={[6, 6, 0, 0]}
                        barSize={32}
                    />
                    <Bar
                        dataKey="stress"
                        name="Calculated Stress"
                        fill="#F59E0B"
                        radius={[6, 6, 0, 0]}
                        barSize={32}
                    >
                        {stressMetrics.map((entry, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={entry.stress > entry.actual * 1.5 ? '#EF4444' : '#F59E0B'}
                            />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default StressChart;
