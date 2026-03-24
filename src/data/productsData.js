export const productsData = [
    {
        id: 1,
        name: "Standard Bracket",
        category: "Hardware",
        quantity: 450,
        price: 15.00,
        supplier: "Global Hardwares Inc.",
        description: "High-grade industrial standard bracket for heavy machinery support.",
        image: "/products/hardware.png"
    },
    {
        id: 2,
        name: "Copper Fitting 20mm",
        category: "Plumbing",
        quantity: 12,
        price: 8.50,
        supplier: "Flow Dynamics Ltd.",
        description: "Premium copper fittings for reliable plumbing connections.",
        image: "https://images.unsplash.com/photo-1590766258079-50953a52f954?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 3,
        name: "Heavy Duty Wrench",
        category: "Tools",
        quantity: 0,
        price: 25.00,
        supplier: "Titan Tools Co.",
        description: "Professional grade heavy-duty wrench for all your industrial needs.",
        image: "https://images.unsplash.com/photo-1530124560613-2ef12b100790?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 4,
        name: "Safety Goggles (Anti-Fog)",
        category: "Safety Gear",
        quantity: 150,
        price: 12.00,
        supplier: "Secure Guard Corp.",
        description: "Protective eyewear with anti-fog coating for maximum safety.",
        image: "https://images.unsplash.com/photo-1592659762303-90081d34b277?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 5,
        name: "Industrial Filter Pack",
        category: "Hardware",
        quantity: 85,
        price: 45.50,
        supplier: "PureAir Solutions",
        description: "Advanced filtration units for industrial air purifiers.",
        image: "https://images.unsplash.com/photo-1581092921461-7026814b622c?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 6,
        name: "Insulated Copper Wire (50m)",
        category: "Electrical",
        quantity: 30,
        price: 55.00,
        supplier: "VoltWire Systems",
        description: "Superior quality insulated copper wire for high voltage electrical installations.",
        image: "/products/electrical.png"
    }
];

export const getStatus = (quantity) => {
    if (quantity === 0) return "Out of Stock";
    if (quantity < 50) return "Low Stock";
    return "In Stock";
};

export const getStatusColor = (status) => {
    switch (status) {
        case "In Stock": return "text-green-600 bg-green-100 border-green-200";
        case "Low Stock": return "text-yellow-600 bg-yellow-100 border-yellow-200";
        case "Out of Stock": return "text-red-600 bg-red-100 border-red-200";
        default: return "text-gray-600 bg-gray-100 border-gray-200";
    }
};
