import React from 'react';
import { mockProperties } from '@/lib/mockData';
import ListingCard from './ListingCard';

export default function ListingGrid() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-x-6 gap-y-10">
            {mockProperties.map((property) => (
                <ListingCard key={property.id} property={property} />
            ))}
            {/* Duplicate for visual grid scaling */}
            {mockProperties.map((property) => (
                <ListingCard key={`${property.id}-2`} property={{ ...property, id: `${property.id}-2` }} />
            ))}
        </div>
    );
}
