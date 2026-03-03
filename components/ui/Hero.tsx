import React from 'react';
import SearchBar from './SearchBar';

export default function Hero() {
    return (
        <div className="relative w-full">
            {/* Search Header Area */}
            <div className="w-full bg-white z-20 pt-6 pb-6 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SearchBar />
                </div>
            </div>

            {/* Categories Bar (Optional Mock for realism) */}
            <div className="flex items-center space-x-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 overflow-x-auto scrollbar-hide">
                {['Icons', 'Amazing pools', 'Cabins', 'Beachfront', 'Amazing views', 'Mansions', 'Farms'].map((category, i) => (
                    <div key={i} className={`flex flex-col items-center gap-2 cursor-pointer pb-2 border-b-2 min-w-max transition-all ${i === 0 ? 'border-primary text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-200'}`}>
                        <span className="text-sm font-medium">{category}</span>
                    </div>
                ))}
            </div>

        </div>
    );
}
