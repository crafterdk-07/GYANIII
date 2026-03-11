// Database structure for Leaders
const leadersData = {
    india: {
        current: { PM: "Narendra Modi", President: "Droupadi Murmu" },
        history: [
            { year: "2014 - Present", PM: "Narendra Modi" },
            { year: "2004 - 2014", PM: "Manmohan Singh" },
            { year: "1998 - 2004", PM: "Atal Bihari Vajpayee" }
            // Yahan hum aur add karte jayenge
        ]
    },
    usa: {
        current: { President: "Joe Biden" },
        history: [
            { year: "2021 - Present", President: "Joe Biden" },
            { year: "2017 - 2021", President: "Donald Trump" }
        ]
    }
};

// Database structure for Indian States & Districts
const indiaData = {
    "Rajasthan": {
        capital: "Jaipur",
        districts: ["Ajmer", "Alwar", "Banswara", "Baran", "Barmer", "Bharatpur", "Bhilwara", "Bikaner", "Bundi", "Chittorgarh", "Churu", "Dausa", "Dholpur", "Dungarpur", "Hanumangarh", "Jaipur", "Jaisalmer", "Jalore", "Jhalawar", "Jhunjhunu", "Jodhpur", "Karauli", "Kota", "Nagaur", "Pali", "Pratapgarh", "Rajsamand", "Sawai Madhopur", "Sikar", "Sirohi", "Sri Ganganagar", "Tonk", "Udaipur", "Anoopgarh", "Balotra", "Beawar", "Deeg", "Didwana-Kuchaman", "Dudu", "Gangapur City", "Jaipur (Rural)", "Jodhpur (Rural)", "Kekri", "Khairthal-Tijara", "Kotputli-Behror", "Neem Ka Thana", "Phalodi", "Salumbar", "Sanchore", "Shahpura"]
    },
    "Maharashtra": {
        capital: "Mumbai",
        districts: ["Ahmednagar", "Akola", "Amravati", "Aurangabad", "Beed", "Bhandara", "Buldhana", "Chandrapur", "Dhule", "Gadchiroli", "Gondia", "Hingoli", "Jalgaon", "Jalna", "Kolhapur", "Latur", "Mumbai City", "Mumbai Suburban", "Nagpur", "Nanded", "Nandurbar", "Nashik", "Osmanabad", "Palghar", "Parbhani", "Pune", "Raigad", "Ratnagiri", "Sangli", "Satara", "Sindhudurg", "Solapur", "Thane", "Wardha", "Washim", "Yavatmal"]
    },
    "Delhi": {
        capital: "New Delhi",
        districts: ["Central Delhi", "East Delhi", "New Delhi", "North Delhi", "North East Delhi", "North West Delhi", "Shahdara", "South Delhi", "South East Delhi", "South West Delhi", "West Delhi"]
    }
    // Is tarah baaki 25 states ka data bhi add hoga
};