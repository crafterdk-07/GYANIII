// 1. Firebase Initialization
const firebaseConfig = {
    apiKey: "AIzaSyAc0j2OlFJHfCaL0tHdX1HUrWuTPVLv8Rk",
    authDomain: "verifined-169da.firebaseapp.com",
    databaseURL: "https://verifined-169da-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "verifined-169da",
    storageBucket: "verifined-169da.firebasestorage.app",
    messagingSenderId: "1035002117734",
    appId: "1:1035002117734:web:44d922809b5f1292f4b7a7",
    measurementId: "G-Z04T3705E3"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.database();

// 2. Map Setup using Leaflet.js
// Initialize World Map (Coordinates: Lat, Lng, Zoom Level)
const worldMap = L.map('worldMap').setView([20.0, 0.0], 2);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(worldMap);

// Initialize India Map (Centered on India)
const indiaMap = L.map('indiaMap').setView([20.5937, 78.9629], 5);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(indiaMap);

// 3. Logic to handle State/District filtering (Data will come from data.js)
const stateSelect = document.getElementById('stateSelect');
const districtsResult = document.getElementById('districtsResult');

// Populate States Dropdown
Object.keys(indiaData).forEach(state => {
    let option = document.createElement('option');
    option.value = state;
    option.innerText = state;
    stateSelect.appendChild(option);
});

// Show Districts when state is selected
stateSelect.addEventListener('change', (e) => {
    const selectedState = e.target.value;
    if(selectedState) {
        const data = indiaData[selectedState];
        districtsResult.innerHTML = `
            <p><strong>Capital:</strong> ${data.capital}</p>
            <p><strong>Total Districts:</strong> ${data.districts.length}</p>
            <p><strong>Districts:</strong> ${data.districts.join(', ')}</p>
        `;
    } else {
        districtsResult.innerHTML = '';
    }
});


// Knowledge Page - Leaders Fetch Logic

// 1. Countries ka dropdown auto-fill karna
const dbKnowledge = firebase.database();

dbKnowledge.ref('knowledge/leaders').on('value', (snapshot) => {
    const countrySelect = document.getElementById('countrySelect');
    
    // Purane options clear karke default option daalna
    countrySelect.innerHTML = '<option value="">Select a Country</option>';
    
    snapshot.forEach((countryNode) => {
        const countryName = countryNode.key;
        let option = document.createElement('option');
        option.value = countryName;
        option.innerText = countryName.charAt(0).toUpperCase() + countryName.slice(1); // Pehla letter capital
        countrySelect.appendChild(option);
    });
});

// 2. Jab user koi country select kare, toh uske leaders dikhana
document.getElementById('countrySelect').addEventListener('change', (e) => {
    const selectedCountry = e.target.value;
    const leadersResult = document.getElementById('leadersResult');
    
    if(!selectedCountry) {
        leadersResult.innerHTML = '';
        return;
    }

    dbKnowledge.ref('knowledge/leaders/' + selectedCountry).once('value').then((snapshot) => {
        let htmlContent = `<div style="background: white; padding: 15px; border-radius: 8px; border-left: 5px solid #0d2b56; margin-top: 15px;">`;
        
        snapshot.forEach((leaderNode) => {
            const data = leaderNode.val();
            htmlContent += `<p style="margin-bottom: 8px;"><strong>${data.year}:</strong> ${data.name} (${data.role})</p>`;
        });
        
        htmlContent += `</div>`;
        leadersResult.innerHTML = htmlContent;
    });
});


// ==========================================
// KNOWLEDGE PAGE - STATES FETCH LOGIC
// ==========================================

dbKnowledge.ref('knowledge/states').on('value', (snapshot) => {
    const stateSelect = document.getElementById('stateSelect');
    if(!stateSelect) return;
    
    // Default option
    stateSelect.innerHTML = '<option value="">Select a State</option>';
    
    // Global variable me data save karna taaki fast load ho
    window.statesData = {}; 
    
    snapshot.forEach((child) => {
        const stateName = child.key;
        window.statesData[stateName] = child.val();
        
        let option = document.createElement('option');
        option.value = stateName;
        option.innerText = stateName.charAt(0).toUpperCase() + stateName.slice(1);
        stateSelect.appendChild(option);
    });
});

// Jab user list me se state chune
document.getElementById('stateSelect').addEventListener('change', (e) => {
    const selectedState = e.target.value;
    const districtsResult = document.getElementById('districtsResult');
    
    if(selectedState && window.statesData && window.statesData[selectedState]) {
        const data = window.statesData[selectedState];
        districtsResult.innerHTML = `
            <div style="background: white; padding: 15px; border-radius: 8px; border-left: 5px solid #0d2b56; margin-top: 15px;">
                <p><strong>Capital:</strong> ${data.capital}</p>
                <p><strong>Total Districts:</strong> ${data.districts.length}</p>
                <p style="margin-top: 10px; line-height: 1.6;"><strong>Districts List:</strong> <br> ${data.districts.join(', ')}</p>
            </div>
        `;
    } else {
        districtsResult.innerHTML = '';
    }
});