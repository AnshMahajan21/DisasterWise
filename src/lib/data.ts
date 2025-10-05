import type { Module, Quiz, Resource } from '@/lib/types';

export const modules: Module[] = [
  {
    slug: 'earthquakes',
    title: 'Earthquake Preparedness',
    description: 'Learn how to stay safe before, during, and after an earthquake. Focus on scenarios common in the Himalayan region and other seismic zones in India.',
    image: 'earthquake-module',
    videoUrl: 'https://www.youtube.com/embed/Xgc90CoJbDI',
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
    videoUrl: 'https://www.youtube.com/embed/43M5mZuzHF8',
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
    videoUrl: 'https://www.youtube.com/embed/kwUMBVO-ar0',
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
  {
    slug: 'cyclones',
    title: 'Cyclone Survival Guide',
    description: 'Essential guide to surviving tropical cyclones common to India\'s coastal regions.',
    image: 'cyclone-module',
    videoUrl: 'https://www.youtube.com/embed/cLEfKc-a0vQ',
    content: {
      before: [
        "Follow weather updates from IMD. Board up windows or apply storm shutters.",
        "Secure loose objects outside that could become projectiles, like garden furniture and pots.",
        "Ensure your vehicle's fuel tank is full in case you need to evacuate.",
        "Charge all your electronic devices and power banks.",
      ],
      during: [
        "Stay indoors, away from windows and doors. The 'eye' of the storm may be calm, but it's followed by more strong winds.",
        "Take shelter in the strongest part of the house, like an internal hallway or small room with no windows.",
        "Do not go outside until authorities declare it is safe.",
        "Unplug all electrical appliances to prevent damage from power surges.",
      ],
      after: [
        "Beware of fallen power lines, snakes, and damaged infrastructure.",
        "Do not consume tap water until it has been declared safe. Use stored water or boil it.",
        "Help in community clean-up efforts if you are able and it's safe to do so.",
        "Listen to official announcements for information on relief and assistance.",
      ],
    },
  },
  {
    slug: 'landslides',
    title: 'Landslide Safety',
    description: 'Learn to recognize landslide risks in hilly regions of India and what to do to stay safe.',
    image: 'landslide-module',
    videoUrl: 'https://www.youtube.com/embed/krJLnXpemtQ',
    content: {
      before: [
        "Be aware of your surroundings. Look for warning signs like cracks in hillsides, leaning trees, or unusual sounds like rumbling.",
        "Have an evacuation plan and know the safest routes away from your home.",
        "If you live in a high-risk area, consult a geotechnical expert for an evaluation of your property.",
        "Plant ground cover on slopes and build retaining walls to help stabilize the land.",
      ],
      during: [
        "If you suspect a landslide is imminent, evacuate immediately. Do not wait for official warnings.",
        "Move to the highest floor of your house if you cannot evacuate.",
        "If caught outdoors, move to higher ground away from the path of the debris flow.",
        "Curl into a tight ball and protect your head if escape is not possible.",
      ],
      after: [
        "Stay away from the slide area. There may be a danger of additional slides.",
        "Check for injured or trapped persons near the slide, without entering the direct slide area.",
        "Report any broken utility lines to the appropriate authorities.",
        "Replant damaged ground as soon as possible since the danger of flash flooding is high after a landslide.",
      ],
    },
  }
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
  cyclones: [
    {
        question: "What does the 'eye' of a cyclone signify?",
        options: ["The storm is over", "A brief period of calm before the other side of the storm hits", "The weakest part of the cyclone", "A good time to go outside"],
        correctAnswer: "A brief period of calm before the other side of the storm hits",
        explanation: "The eye is a calm center, but it's surrounded by the eyewall, which has the storm's strongest winds. The danger is not over when the eye passes."
    },
    {
        question: "Why should you secure loose objects outside your house before a cyclone?",
        options: ["To keep them dry", "To prevent them from being stolen", "They can become dangerous flying projectiles in strong winds", "To make the garden look tidy"],
        correctAnswer: "They can become dangerous flying projectiles in strong winds",
        explanation: "Winds in a cyclone can turn everyday objects into deadly missiles, causing significant damage and injury."
    },
    {
        question: "If you are asked to evacuate before a cyclone, what should you do?",
        options: ["Wait and see if the storm gets worse", "Ignore the warning as they are often false alarms", "Evacuate immediately to a designated shelter", "Stay home to protect your property"],
        correctAnswer: "Evacuate immediately to a designated shelter",
        explanation: "Evacuation orders are given to protect lives. It's critical to follow them without delay for your safety."
    }
  ],
  landslides: [
      {
          question: "Which of these is a common warning sign of a potential landslide?",
          options: ["A clear, sunny day", "Birds flying in a V-formation", "New cracks appearing in plaster, tile, or foundations", "A sudden increase in wind speed"],
          correctAnswer: "New cracks appearing in plaster, tile, or foundations",
          explanation: "Ground movement from an impending landslide often causes structural stress, leading to visible cracks in buildings."
      },
      {
          question: "If you are inside a building during a landslide, what is the safest action?",
          options: ["Run outside towards the landslide", "Go to the basement", "Move to the highest floor of the building", "Stay near windows to see what's happening"],
          correctAnswer: "Move to the highest floor of the building",
          explanation: "Moving to a higher level can put you above the path of the debris flow, increasing your chances of survival."
      },
      {
          question: "After a landslide, why is it important to stay away from the slide area?",
          options: ["The area is considered a protected site", "There is a risk of additional slides", "It is reserved for scientists to study", "The ground is too muddy"],
          correctAnswer: "There is a risk of additional slides",
          explanation: "The initial landslide can destabilize the surrounding area, making further landslides more likely and posing an ongoing threat."
      }
  ]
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
