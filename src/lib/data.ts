import type { Module, Quiz, Resource } from '@/lib/types';

export const modules: Module[] = [
  {
    slug: 'earthquakes',
    title: 'Earthquake Preparedness',
    description: 'Learn how to stay safe before, during, and after an earthquake. Focus on scenarios common in the Himalayan region and other seismic zones in India.',
    image: 'earthquake-module',
    content: {
      before: [
        "Secure heavy furniture like cupboards and refrigerators to wall studs to prevent them from toppling during tremors.",
        "Create a family emergency plan, including an out-of-state contact and a designated meeting point.",
        "Assemble a 'Go-Bag' with water, non-perishable food, first aid, torch, and other essentials for 72 hours.",
        "Identify safe spots in each room, like under a sturdy table or against an interior wall away from windows.",
      ],
      during: [
        "Drop to your hands and knees. Cover your head and neck with your arms. This is the 'Drop, Cover, and Hold On' technique.",
        "Crawl under a sturdy desk or table for shelter.",
        "If no shelter is nearby, crawl to an interior wall, away from windows and heavy objects.",
        "Stay inside until the shaking stops. Most injuries occur when people try to move to a different location inside the building or try to leave.",
      ],
      after: [
        "Check yourself for injuries, then help others if you have training. Provide first aid where needed.",
        "Be prepared for aftershocks. These can continue for days. Drop, Cover, and Hold On if you feel them.",
        "Avoid damaged buildings and watch out for fallen power lines, weakened bridges, or gas leaks. Report them to authorities.",
        "Use your phone for emergency calls only to keep lines open for rescue services. Prefer SMS.",
      ],
    },
  },
  {
    slug: 'floods',
    title: 'Flood Safety (Monsoon & Cyclone)',
    description: 'Understand the risks of floods from monsoons and cyclones in India and how to respond effectively.',
    image: 'flood-module',
    content: {
      before: [
        "Know your area's flood risk. Check if you live in a low-lying area, near a river, or a coastal region prone to storm surges.",
        "Prepare a waterproof emergency kit with important documents (Aadhaar, ration card), medicines, and supplies.",
        "If advised by authorities like the NDMA, turn off utilities at the main switches or valves.",
        "Move essential items, food grains, and furniture to the highest floor of your home.",
      ],
      during: [
        "Evacuate immediately if instructed by local authorities. Follow designated evacuation routes.",
        "Never walk, swim, or drive through floodwaters. Water may be deeper than it appears and can hide dangers. 'Turn Around, Don’t Drown®'.",
        "Stay off bridges over fast-moving water as they can be washed away.",
        "Listen to battery-powered radio or follow official social media handles for the latest updates from IMD and NDMA.",
      ],
      after: [
        "Return home only when authorities declare it is safe. There could be structural damage.",
        "Avoid floodwaters as they may be contaminated with sewage, chemicals, and can cause diseases like cholera and typhoid. Watch out for snakes.",
        "Document damage with photos for any government aid or insurance purposes.",
        "Be aware of the risk of vector-borne diseases like malaria and dengue. Use mosquito nets and repellents.",
      ],
    },
  },
  {
    slug: 'heatwaves',
    title: 'Surviving Extreme Heatwaves',
    description: 'Learn to protect yourself and your family during the intense summer heatwaves common across India.',
    image: 'heatwave-module',
    content: {
      before: [
        "Check weather forecasts from the India Meteorological Department (IMD) for heatwave warnings.",
        "Prepare your home. Install curtains or blinds. Check that fans, coolers, or ACs are working.",
        "Stock up on oral rehydration salts (ORS), and learn the signs of heatstroke.",
        "Plan your daily activities to avoid being outdoors during the peak heat hours (usually 12 PM to 4 PM).",
      ],
      during: [
        "Stay hydrated. Drink plenty of water, even if you don't feel thirsty. Avoid alcohol, tea, coffee, and carbonated soft drinks.",
        "Stay indoors in a cool place. If you don't have an AC or cooler, keep rooms dark and spray cool water.",
        "Wear lightweight, light-colored, loose-fitting cotton clothes.",
        "Never leave children or pets in a parked vehicle.",
      ],
      after: [
        "Continue to stay hydrated and monitor your health after a heatwave ends.",
        "Check on vulnerable neighbors, especially the elderly and those with chronic illnesses.",
        "Replenish any first aid or hydration supplies used.",
        "Learn from the experience and consider long-term solutions like planting trees for shade.",
      ],
    },
  },
];

export const quizzes: Quiz = {
  earthquakes: [
    {
      question: "In India, which action is recommended during an earthquake if you're indoors?",
      options: ["Run outside immediately", "Stand in a doorway", "Drop, Cover, and Hold On", "Go to the roof"],
      correctAnswer: "Drop, Cover, and Hold On",
      explanation: "This is the internationally recommended and safest method to protect yourself from falling objects during an earthquake."
    },
    {
      question: "What is a crucial part of an emergency kit for Indian households?",
      options: ["Winter clothes", "Aadhaar and other important documents in a waterproof bag", "Video games", "Heavy blankets"],
      correctAnswer: "Aadhaar and other important documents in a waterproof bag",
      explanation: "Protecting identity and property documents is critical for recovery and accessing government aid after a disaster."
    },
    {
      question: "After an earthquake, you should be alert for aftershocks and what other potential hazard?",
      options: ["Heavy snowfall", "Gas leaks or fire", "Sudden drop in temperature", "A long period of calm"],
      correctAnswer: "Gas leaks or fire",
      explanation: "Earthquakes can damage gas lines and electrical wiring, creating a significant risk of fire."
    }
  ],
  floods: [
    {
      question: "During heavy monsoons in India, what does the slogan 'Turn Around, Don’t Drown®' advise?",
      options: ["Turn on your car's hazard lights", "Do not drive or walk through flooded areas", "Find a higher road to take", "Wait inside your vehicle for rescue"],
      correctAnswer: "Do not drive or walk through flooded areas",
      explanation: "Just six inches of moving water can knock you down, and one foot of moving water can sweep your vehicle away. It's extremely dangerous."
    },
    {
      question: "What is a primary health concern in a post-flood scenario in India?",
      options: ["Sunburn", "Frostbite", "Water-borne and vector-borne diseases", "Allergies"],
      correctAnswer: "Water-borne and vector-borne diseases",
      explanation: "Contaminated floodwater can spread diseases like cholera and typhoid, while stagnant water is a breeding ground for mosquitoes carrying dengue and malaria."
    },
    {
      question: "Before a cyclone makes landfall, what is a key preparatory step?",
      options: ["Open all windows to equalize pressure", "Move essential items and documents to a higher floor", "Go to the beach to watch the waves", "Stock up on junk food"],
      correctAnswer: "Move essential items and documents to a higher floor",
      explanation: "Protecting valuables, food supplies, and important documents from floodwaters is a crucial step in minimizing loss."
    }
  ],
  heatwaves: [
    {
      question: "Which drink is best for staying hydrated during an Indian summer heatwave?",
      options: ["Sugary soft drinks", "Tea or coffee", "Plain water or ORS", "Ice-cold beer"],
      correctAnswer: "Plain water or ORS",
      explanation: "Water is essential. Oral Rehydration Salts (ORS) are also excellent for replenishing salts and minerals lost through sweat. Caffeinated or sugary drinks can cause further dehydration."
    },
    {
      question: "What are the recommended hours to avoid direct sun exposure during a heatwave in India?",
      options: ["9 AM to 11 AM", "12 PM to 4 PM", "5 PM to 7 PM", "All day"],
      correctAnswer: "12 PM to 4 PM",
      explanation: "This is typically the hottest part of the day when the sun's rays are most intense, increasing the risk of heatstroke."
    },
    {
      question: "What is a sign of heatstroke?",
      options: ["Shivering", "Heavy sweating", "High body temperature with dry skin, confusion", "Feeling hungry"],
      correctAnswer: "High body temperature with dry skin, confusion",
      explanation: "Heatstroke is a medical emergency. Unlike heat exhaustion, the body's temperature control system fails, and sweating may stop. The person may become confused or unconscious."
    }
  ],
};

export const resources: Resource[] = [
    {
        name: "National Emergency Number",
        type: "Government",
        contact: "112",
        location: "Nationwide"
    },
    {
        name: "NDMA (National Disaster Management Authority)",
        type: "Government",
        contact: "ndma.gov.in",
        location: "Online"
    },
    {
        name: "American Red Cross",
        type: "Info",
        contact: "1-800-733-2767",
        location: "redcross.org"
    },
    {
        name: "Local Public Health Department",
        type: "Medical",
        contact: "Check local listings",
        location: "Varies by location"
    },
    {
        name: "Community Shelter (Example)",
        type: "Shelter",
        contact: "Check with local authorities",
        location: "Typically schools or community centers"
    },
    {
        name: "National Health Helpline",
        type: "Medical",
        contact: "1800-180-1104",
        location: "Nationwide"
    },
    {
        name: "IMD (India Meteorological Department)",
        type: "Info",
        contact: "mausam.imd.gov.in",
        location: "Online"
    }
];
