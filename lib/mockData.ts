export interface Property {
    id: string;
    title: string;
    location: string;
    distance: string;
    dates: string;
    price: number;
    rating: number;
    imageUrl: string;
    isGuestFavorite?: boolean;
}

export const mockProperties: Property[] = [
    {
        id: "1",
        title: "A-Frame Cabin in the Woods",
        location: "Lake Arrowhead, California",
        distance: "67 miles away",
        dates: "Oct 15 - 20",
        price: 250,
        rating: 4.98,
        imageUrl: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=800&auto=format&fit=crop",
        isGuestFavorite: true
    },
    {
        id: "2",
        title: "Modern Glass House",
        location: "Joshua Tree, California",
        distance: "120 miles away",
        dates: "Nov 2 - 7",
        price: 450,
        rating: 4.95,
        imageUrl: "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=800&auto=format&fit=crop",
        isGuestFavorite: true
    },
    {
        id: "3",
        title: "Oceanview Villa",
        location: "Malibu, California",
        distance: "15 miles away",
        dates: "Sep 10 - 15",
        price: 850,
        rating: 4.89,
        imageUrl: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "4",
        title: "Cozy Downtown Loft",
        location: "Los Angeles, California",
        distance: "2 miles away",
        dates: "Oct 1 - 5",
        price: 180,
        rating: 4.75,
        imageUrl: "https://images.unsplash.com/photo-1502672260266-1c1f5523a586?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "5",
        title: "Eco-Friendly Treehouse",
        location: "Santa Cruz, California",
        distance: "300 miles away",
        dates: "Nov 15 - 20",
        price: 320,
        rating: 4.99,
        imageUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800&auto=format&fit=crop",
        isGuestFavorite: true
    },
    {
        id: "6",
        title: "Desert Dome Tent",
        location: "Death Valley, California",
        distance: "250 miles away",
        dates: "Dec 1 - 5",
        price: 150,
        rating: 4.82,
        imageUrl: "https://images.unsplash.com/photo-1478144592103-25e218a04891?q=80&w=800&auto=format&fit=crop"
    }
];
