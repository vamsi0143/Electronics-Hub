import watch1 from "../assets/images/watch1.jpg";
import watch2 from "../assets/images/watch2.jpg";
import watch3 from "../assets/images/watch3.jpg";
import watch4 from "../assets/images/watch4.webp";

import earbuds1 from "../assets/images/earbuds1.webp";
import earbuds2 from "../assets/images/earbuds2.webp";
import earbuds3 from "../assets/images/earbuds3.webp";
import earbuds4 from "../assets/images/earbuds4.webp";

import headphones1 from "../assets/images/headphones1.webp";
import headphones2 from "../assets/images/headphones2.webp";
import headphones3 from "../assets/images/headphones3.webp";
import headphones4 from "../assets/images/headphones4.webp";

import speaker1 from "../assets/images/speaker1.webp";
import speaker2 from "../assets/images/speaker2.webp";
import speaker3 from "../assets/images/speaker3.webp";
import speaker4 from "../assets/images/speaker4.webp";

const products = [
    {
        id: 1,
        name: "Noise Smart Watch",
        category: "Smart Watch",
        price: 3499,
        rating: 4.7,
        brand: "Electronics Hub",
        images: [
            watch1,
            watch2,
            watch3,
            watch4,
        ],
        description:
            "Experience next-generation fitness tracking with a premium AMOLED display, Bluetooth calling, and advanced health monitoring features.",
        specifications: [
            "1.96-inch AMOLED Display",
            "Bluetooth Calling",
            "120+ Sports Modes",
            "Heart Rate & SpO2 Monitoring",
            "Sleep Tracking",
            "IP68 Water Resistant",
            "Up to 7 Days Battery Life",
        ],
    },

    {
        id: 2,
        name: "Boat AirBuds X1",
        category: "Earbuds",
        price: 2499,
        rating: 4.5,
        brand: "Electronics Hub",
        images: [
            earbuds1,
            earbuds2,
            earbuds3,
            earbuds4,
        ],
        description:
            "Enjoy immersive sound with crystal-clear calling, deep bass, and long-lasting battery life designed for everyday use.",
        specifications: [
            "13mm Dynamic Drivers",
            "ENC Noise Cancellation",
            "Bluetooth 5.3",
            "Low Latency Gaming Mode",
            "Touch Controls",
            "USB Type-C Fast Charging",
            "Up to 30 Hours Playback",
        ],
    },

    {
        id: 3,
        name: "Boult Headphones",
        category: "Headphones",
        price: 3999,
        rating: 4.8,
        brand: "Electronics Hub",
        images: [
            headphones1,
            headphones2,
            headphones3,
            headphones4,
        ],
        description:
            "Premium over-ear wireless headphones featuring Active Noise Cancellation and rich HD audio for an immersive listening experience.",
        specifications: [
            "Active Noise Cancellation",
            "40mm Audio Drivers",
            "Bluetooth 5.3",
            "Built-in Microphone",
            "Foldable Design",
            "USB Type-C Charging",
            "Up to 50 Hours Battery",
        ],
    },

    {
        id: 4,
        name: "Mivi Bluetooth Speaker",
        category: "Speaker",
        price: 2999,
        rating: 4.6,
        brand: "Electronics Hub",
        images: [
            speaker1,
            speaker2,
            speaker3,
            speaker4,
        ],
        description:
            "Compact yet powerful Bluetooth speaker delivering deep bass, rich sound, and all-day battery life for indoor and outdoor entertainment.",
        specifications: [
            "20W HD Stereo Sound",
            "Bluetooth 5.3",
            "RGB LED Lights",
            "IPX7 Water Resistant",
            "Built-in Microphone",
            "USB Type-C Fast Charging",
            "Up to 15 Hours Playback",
        ],
    },
];

export default products;