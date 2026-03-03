import React from 'react';
import { Property } from '@/lib/mockData';
import Image from 'next/image';

interface ListingCardProps {
    property: Property;
}

export default function ListingCard({ property }: ListingCardProps) {
    return (
        <div className="group cursor-pointer flex flex-col gap-3">
            {/* Image Container */}
            <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-200">
                <Image
                    src={property.imageUrl}
                    alt={property.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    priority
                />

                {/* Heart Icon */}
                <button className="absolute top-3 right-3 z-10 hover:scale-110 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="rgba(0,0,0,0.5)" stroke="white" strokeWidth={2} className="w-7 h-7">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                    </svg>
                </button>

                {/* Guest Favorite Badge */}
                {property.isGuestFavorite && (
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur shadow-sm px-2.5 py-1 rounded-full border border-gray-100">
                        <span className="text-xs font-bold text-gray-900">Guest favorite</span>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="flex flex-col">
                <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-gray-900 truncate pr-4 text-[15px]">{property.location}</h3>
                    <div className="flex items-center gap-1 shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-[14px] h-[14px]">
                            <path fillRule="evenodd" d="M8 1.75a.75.75 0 0 1 .692.462l1.41 3.393 3.664.293a.75.75 0 0 1 .428 1.317l-2.791 2.39.853 3.575a.75.75 0 0 1-1.12.814L8 11.75l-3.136 1.838a.75.75 0 0 1-1.12-.814l.853-3.574-2.791-2.39a.75.75 0 0 1 .427-1.318l3.663-.293 1.41-3.393A.75.75 0 0 1 8 1.75Z" clipRule="evenodd" />
                        </svg>
                        <span className="text-[15px] text-gray-800">{property.rating}</span>
                    </div>
                </div>

                <p className="text-[15px] text-gray-500 truncate -mt-0.5">{property.distance}</p>
                <p className="text-[15px] text-gray-500 truncate">{property.dates}</p>

                <div className="mt-1 flex items-baseline gap-1">
                    <span className="font-semibold text-gray-900 text-[15px]">${property.price}</span>
                    <span className="text-[15px] text-gray-900">night</span>
                </div>
            </div>
        </div>
    );
}
