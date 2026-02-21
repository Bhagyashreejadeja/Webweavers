import React from 'react';

const SkeletonRect = ({ className = '' }) => (
    <div className={`skeleton ${className}`} />
);

export const KPISkeletons = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-brown-100 shadow-card flex flex-col gap-4">
                <div className="flex items-start justify-between">
                    <SkeletonRect className="w-11 h-11 rounded-xl" />
                    <SkeletonRect className="w-20 h-5 rounded-full" />
                </div>
                <div className="flex flex-col gap-2">
                    <SkeletonRect className="w-24 h-3 rounded" />
                    <SkeletonRect className="w-16 h-9 rounded-xl" />
                    <SkeletonRect className="w-28 h-3 rounded mt-1" />
                </div>
            </div>
        ))}
    </div>
);

export const FleetSkeletons = () => (
    <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
            <SkeletonRect className="w-40 h-7 rounded-xl" />
            <SkeletonRect className="w-20 h-6 rounded-lg" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white border border-brown-100 rounded-2xl p-5 flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <SkeletonRect className="w-10 h-10 rounded-xl" />
                            <div className="flex flex-col gap-1.5">
                                <SkeletonRect className="w-28 h-3.5 rounded" />
                                <SkeletonRect className="w-16 h-3 rounded" />
                            </div>
                        </div>
                        <SkeletonRect className="w-16 h-6 rounded-full" />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        {[...Array(3)].map((_, j) => (
                            <div key={j} className="flex flex-col gap-1">
                                <SkeletonRect className="w-12 h-2.5 rounded" />
                                <SkeletonRect className="w-8 h-4 rounded" />
                            </div>
                        ))}
                    </div>
                    <SkeletonRect className="w-full h-2 rounded-full" />
                </div>
            ))}
        </div>
    </div>
);

export const CargoSkeletons = () => (
    <div className="bg-white border border-brown-100 rounded-2xl p-6 shadow-card flex flex-col gap-5">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <SkeletonRect className="w-10 h-10 rounded-xl" />
                <div className="flex flex-col gap-1.5">
                    <SkeletonRect className="w-28 h-4 rounded" />
                    <SkeletonRect className="w-40 h-3 rounded" />
                </div>
            </div>
            <SkeletonRect className="w-20 h-6 rounded-lg" />
        </div>
        <div className="flex flex-col gap-3">
            {[...Array(4)].map((_, i) => (
                <div key={i} className="border border-brown-100 border-l-4 border-l-brown-200 rounded-xl p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                        <SkeletonRect className="w-40 h-4 rounded" />
                        <SkeletonRect className="w-14 h-5 rounded-full" />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        {[...Array(4)].map((_, j) => (
                            <SkeletonRect key={j} className="h-3 rounded" />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    </div>
);
