import type { Module, Quiz, Resource } from '@/lib/types';

export const modules: Module[] = [
  {
    slug: 'earthquakes',
    title: 'Earthquake Preparedness',
    description: 'Learn how to stay safe before, during, and after an earthquake.',
    image: 'earthquake-module',
    content: {
      before: [
        "Secure heavy furniture like bookcases and refrigerators to wall studs.",
        "Create a family emergency plan, including an out-of-state contact.",
        "Assemble a disaster kit with water, food, first aid, and other essentials.",
        "Identify safe spots in each room, like under a sturdy table or against an interior wall.",
      ],
      during: [
        "Drop to your hands and knees. Cover your head and neck with your arms.",
        "Crawl under a sturdy desk or table for shelter.",
        "If no shelter is nearby, crawl to an interior wall, away from windows.",
        "Stay inside until the shaking stops and you are sure it is safe to exit.",
      ],
      after: [
        "Check yourself for injuries, then help others if you have training.",
        "Be prepared for aftershocks. Drop, Cover, and Hold On if you feel them.",
        "Avoid damaged buildings and watch out for fallen power lines or gas leaks.",
        "Use your phone for emergency calls only to keep lines open.",
      ],
    },
  },
  {
    slug: 'floods',
    title: 'Flood Safety',
    description: 'Understand the risks of floods and how to respond effectively.',
    image: 'flood-module',
    content: {
      before: [
        "Know your area's flood risk and elevation.",
        "Create a waterproof emergency kit with important documents and supplies.",
        "If advised, turn off utilities at the main switches or valves.",
        "Move essential items and furniture to the highest floor of your home.",
      ],
      during: [
        "Evacuate immediately if instructed to do so.",
        "Never walk, swim, or drive through floodwaters. Turn Around, Don’t Drown®.",
        "Stay off bridges over fast-moving water.",
        "Listen to your battery-powered radio for the latest updates.",
      ],
      after: [
        "Return home only when authorities say it is safe.",
        "Avoid floodwaters as they may be contaminated or contain dangerous debris.",
        "Document damage with photos for insurance purposes.",
        "Be aware of the risk of mold and clean affected areas thoroughly.",
      ],
    },
  },
  {
    slug: 'wildfires',
    title: 'Wildfire Readiness',
    description: 'Protect yourself, your family, and your home from wildfires.',
    image: 'wildfire-module',
    content: {
      before: [
        "Create a defensible space by clearing flammable materials from around your home.",
        "Use fire-resistant materials for construction and landscaping.",
        "Develop a family evacuation plan with multiple routes.",
        "Regularly clean roofs and gutters of leaves and other debris.",
      ],
      during: [
        "Evacuate as soon as you are told to do so. Do not wait.",
        "If you are trapped, call 911 and give your location.",
        "Listen to the emergency radio for updates on the fire's movement.",
        "If not ordered to evacuate, close all windows and doors to prevent embers from entering.",
      ],
      after: [
        "Do not return home until officials declare the area is safe.",
        "Check for hot spots or smoldering embers around your property.",
        "Be cautious of structural damage, fallen trees, and power lines.",
        "Drink bottled water until you are sure your water supply is not contaminated.",
      ],
    },
  },
];

export const quizzes: Quiz = {
  earthquakes: [
    {
      question: "What is the correct action to take during an earthquake?",
      options: ["Run outside", "Stand in a doorway", "Drop, Cover, and Hold On", "Go to the basement"],
      correctAnswer: "Drop, Cover, and Hold On",
      explanation: "Drop, Cover, and Hold On is the recommended safety action to protect yourself from falling debris during an earthquake."
    },
    {
      question: "Where is the safest place to be during an earthquake?",
      options: ["Next to a window", "Under a sturdy piece of furniture", "In an elevator", "Outside near a building"],
      correctAnswer: "Under a sturdy piece of furniture",
      explanation: "A sturdy table or desk can protect you from falling objects."
    },
    {
      question: "After an earthquake, what should you be prepared for?",
      options: ["Tornadoes", "Aftershocks", "Blizzards", "A long period of calm"],
      correctAnswer: "Aftershocks",
      explanation: "Aftershocks are smaller earthquakes that can occur for days or weeks after the main event and can cause further damage."
    }
  ],
  floods: [
    {
      question: "What does 'Turn Around, Don’t Drown®' mean?",
      options: ["Turn on your hazard lights", "Do not drive or walk into floodwaters", "Find a higher route", "Wait for rescue"],
      correctAnswer: "Do not drive or walk into floodwaters",
      explanation: "It takes just a few inches of moving water to knock you down, and a foot to sweep your vehicle away."
    },
    {
      question: "Before a flood, what is a key preparatory action?",
      options: ["Open all windows", "Bring outdoor furniture inside", "Move essential items to a higher floor", "Stock up on candles"],
      correctAnswer: "Move essential items to a higher floor",
      explanation: "Moving valuables and essentials to a higher level can protect them from flood damage."
    },
    {
      question: "After returning home post-flood, what is a major health risk to be aware of?",
      options: ["Sunburn", "Dehydration", "Contaminated water and mold", "Insects"],
      correctAnswer: "Contaminated water and mold",
      explanation: "Floodwaters can be contaminated with sewage and chemicals, and damp conditions promote mold growth, which can be hazardous to your health."
    }
  ],
  wildfires: [
    {
      question: "What is 'defensible space' in the context of wildfires?",
      options: ["A basement or storm cellar", "An open field far from your home", "A fireproof safe", "A cleared area around your home"],
      correctAnswer: "A cleared area around your home",
      explanation: "Creating a defensible space by clearing flammable vegetation and materials can dramatically increase your home's chance of survival."
    },
    {
      question: "When should you evacuate if a wildfire is threatening your area?",
      options: ["When you see flames", "After your neighbors leave", "As soon as evacuation orders are issued", "When the power goes out"],
      correctAnswer: "As soon as evacuation orders are issued",
      explanation: "Wildfires can move incredibly fast. Waiting too long to evacuate can be fatal. Always follow official orders promptly."
    },
    {
      question: "What is a common danger to look for after returning home from a wildfire evacuation?",
      options: ["Flooding", "Hot spots that could re-ignite", "Frozen pipes", "Dense fog"],
      correctAnswer: "Hot spots that could re-ignite",
      explanation: "Embers can smolder for days after a fire has passed. Carefully check your property for hot spots to prevent a new fire from starting."
    }
  ],
};

export const resources: Resource[] = [
    {
        name: "National Emergency Number",
        type: "Government",
        contact: "911",
        location: "Nationwide"
    },
    {
        name: "FEMA (Federal Emergency Management Agency)",
        type: "Government",
        contact: "1-800-621-3362",
        location: "fema.gov"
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
        name: "Poison Control Center",
        type: "Medical",
        contact: "1-800-222-1222",
        location: "Nationwide"
    },
    {
        name: "National Weather Service",
        type: "Info",
        contact: "weather.gov",
        location: "Online"
    }
];
