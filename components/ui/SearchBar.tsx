import React from 'react';

export default function SearchBar() {
    return (
        <div className="hidden md:flex flex-row items-center border border-gray-200 rounded-full shadow-card hover:shadow-soft transition-shadow bg-white h-16 w-full max-w-[850px] mx-auto divide-x divide-gray-200">

            {/* Where */}
            <div className="flex-1 px-8 hover:bg-gray-100 rounded-full cursor-pointer h-full flex flex-col justify-center transition">
                <div className="text-xs font-bold text-gray-800 tracking-wide">Where</div>
                <input
                    type="text"
                    placeholder="Search destinations"
                    className="text-sm text-gray-600 bg-transparent outline-none truncate placeholder-gray-400 mt-0.5 font-medium"
                />
            </div>

            {/* Check In */}
            <div className="flex-1 px-6 hover:bg-gray-100 rounded-full cursor-pointer h-full flex flex-col justify-center transition">
                <div className="text-xs font-bold text-gray-800 tracking-wide">Check in</div>
                <div className="text-sm text-gray-400 mt-0.5">Add dates</div>
            </div>

            {/* Check Out */}
            <div className="flex-1 px-6 hover:bg-gray-100 rounded-full cursor-pointer h-full flex flex-col justify-center transition">
                <div className="text-xs font-bold text-gray-800 tracking-wide">Check out</div>
                <div className="text-sm text-gray-400 mt-0.5">Add dates</div>
            </div>

            {/* Who */}
            <div className="flex-[1.2] pl-6 pr-2 hover:bg-gray-100 rounded-full cursor-pointer h-full flex flex-row items-center justify-between transition">
                <div className="flex flex-col justify-center">
                    <div className="text-xs font-bold text-gray-800 tracking-wide">Who</div>
                    <div className="text-sm text-gray-400 mt-0.5">Add guests</div>
                </div>

                {/* Search Button */}
                <div className="bg-primary h-12 w-12 rounded-full flex items-center justify-center text-white shrink-0 shadow-md hover:bg-rose-500 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                    </svg>
                </div>
            </div>

        </div>
    );
}
