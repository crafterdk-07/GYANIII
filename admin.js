const firebaseConfig = { /* Aapka Firebase Config yahan paste karein */ 
    apiKey: "AIzaSyAc0j2OlFJHfCaL0tHdX1HUrWuTPVLv8Rk",
    authDomain: "verifined-169da.firebaseapp.com",
    databaseURL: "https://verifined-169da-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "verifined-169da",
    storageBucket: "verifined-169da.firebasestorage.app",
    messagingSenderId: "1035002117734",
    appId: "1:1035002117734:web:44d922809b5f1292f4b7a7"
};

if (!firebase.apps.length) { firebase.initializeApp(firebaseConfig); }
const auth = firebase.auth();
const db = firebase.database();

// Yahan aap apna email set kar sakte hain jo Admin banega
const ADMIN_EMAIL = "gwdpirates@gmail.com"; 

auth.onAuthStateChanged((user) => {
    if (user && user.email === ADMIN_EMAIL) {
        document.getElementById("adminLoginSection").style.display = "none";
        document.getElementById("adminDashboard").style.display = "block";
        loadAdminData();
    } else {
        document.getElementById("adminLoginSection").style.display = "block";
        document.getElementById("adminDashboard").style.display = "none";
        if(user) auth.signOut(); // Agar koi aam user admin page par aata hai toh use logout kar do
    }
});

function adminLogin() {
    const email = document.getElementById("adminEmail").value;
    const password = document.getElementById("adminPassword").value;
    
    if (email !== ADMIN_EMAIL) {
        alert("You are not authorized to access the admin panel.");
        return;
    }

    auth.signInWithEmailAndPassword(email, password).catch(err => alert(err.message));
}

function loadAdminData() {
    // 1. Load All Users
    db.ref('users').on('value', (snapshot) => {
        const usersTable = document.getElementById("usersTable");
        // Keep header, clear rest
        usersTable.innerHTML = `<tr><th>User Email</th><th>Current Plan</th><th>Join Date</th><th>Expiry Date</th></tr>`;
        
        snapshot.forEach((child) => {
            let data = child.val();
            let expiry = data.expiryDate ? data.expiryDate : "N/A";
            usersTable.innerHTML += `<tr><td>${data.email}</td><td><b>${data.plan}</b></td><td>${data.joinDate}</td><td>${expiry}</td></tr>`;
        });
    });

    // 2. Load Pending Requests
    db.ref('paymentRequests').on('value', (snapshot) => {
        const reqTable = document.getElementById("requestsTable");
        reqTable.innerHTML = `<tr><th>User Email</th><th>Plan Requested</th><th>Payment ID</th><th>Amount</th><th>Date</th><th>Action</th></tr>`;
        
        snapshot.forEach((child) => {
            let uid = child.key;
            let req = child.val();
            
            if (req.status === "Pending") {
                reqTable.innerHTML += `
                    <tr>
                        <td>${req.email}</td>
                        <td>${req.requestedPlan}</td>
                        <td>${req.paymentId}</td>
                        <td>₹${req.amountPaid}</td>
                        <td>${req.date}</td>
                        <td><button class="approve-btn" onclick="approvePlan('${uid}', '${req.requestedPlan}')">Approve Payment</button></td>
                    </tr>
                `;
            }
        });
    });
}

function approvePlan(uid, planName) {
    if(confirm("Kya aapne Razorpay me payment check kar liya hai? Approval confirm karein?")) {
        
        // 3 Mahine (3 months) ki validity calculate karna
        let currentDate = new Date();
        currentDate.setMonth(currentDate.getMonth() + 3);
        let expiryDateString = currentDate.toLocaleDateString();

        // User ka plan update karo
        db.ref('users/' + uid).update({
            plan: planName,
            expiryDate: expiryDateString
        });

        // Request ka status Approved kardo
        db.ref('paymentRequests/' + uid).update({
            status: "Approved"
        }).then(() => {
            alert("Plan Approved! User ka dashboard update ho gaya hai.");
        });
    }
}

function logoutAdmin() {
    auth.signOut().then(() => location.reload());
}


// Add this in admin.js
function updateMotivationData() {
    let videoLink = document.getElementById('adminVideoLink').value;
    const quoteText = document.getElementById('adminQuote').value;

    if(!videoLink || !quoteText) {
        alert("Dono fields bharna zaroori hai!");
        return;
    }

    // SMART FIX: Agar admin ne galti se pura iframe copy kar liya hai, toh sirf link (src) extract kar lo
    if (videoLink.includes('<iframe')) {
        const match = videoLink.match(/src="([^"]+)"/);
        if (match && match[1]) {
            videoLink = match[1]; // Sirf link nikal liya
        } else {
            alert("Sahi YouTube Embed link ya iframe dalein.");
            return;
        }
    }

    // Firebase me data save karna
    db.ref('content/motivation').set({
        videoUrl: videoLink,
        quote: quoteText
    }).then(() => {
        alert("Motivation page successfully update ho gaya!");
        // Update hone ke baad boxes khali kar do
        document.getElementById('adminVideoLink').value = '';
        document.getElementById('adminQuote').value = '';
    }).catch(err => alert(err.message));
}


// ==========================================
// KNOWLEDGE PAGE CMS LOGIC
// ==========================================

// 1. Naya Leader Add Karna
function addLeader() {
    const country = document.getElementById('leaderCountry').value.toLowerCase().trim();
    const role = document.getElementById('leaderRole').value.trim();
    const name = document.getElementById('leaderName').value.trim();
    const year = document.getElementById('leaderYear').value.trim();

    if(!country || !role || !name || !year) {
        alert("Sabhi fields bharna zaroori hai!");
        return;
    }

    // Firebase me naya record push karna
    db.ref('knowledge/leaders/' + country).push({
        role: role,
        name: name,
        year: year
    }).then(() => {
        alert("Leader successfully add ho gaya!");
        document.getElementById('leaderCountry').value = '';
        document.getElementById('leaderRole').value = '';
        document.getElementById('leaderName').value = '';
        document.getElementById('leaderYear').value = '';
    }).catch(err => alert(err.message));
}

// 2. Database se saare leaders ko Admin table me dikhana
function loadAdminLeaders() {
    db.ref('knowledge/leaders').on('value', (snapshot) => {
        const table = document.getElementById('adminLeadersTable');
        table.innerHTML = `<tr><th>Country</th><th>Role</th><th>Name</th><th>Tenure (Year)</th><th>Action</th></tr>`;
        
        snapshot.forEach((countryNode) => {
            const countryName = countryNode.key;
            countryNode.forEach((leaderNode) => {
                const leaderId = leaderNode.key;
                const data = leaderNode.val();
                
                table.innerHTML += `
                    <tr>
                        <td style="text-transform: capitalize;">${countryName}</td>
                        <td>${data.role}</td>
                        <td>${data.name}</td>
                        <td>${data.year}</td>
                        <td><button style="background: #ff4757; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;" onclick="deleteLeader('${countryName}', '${leaderId}')">Delete</button></td>
                    </tr>
                `;
            });
        });
    });
}

loadAdminLeaders(); 


// 3. Leader ko Delete Karna
function deleteLeader(countryName, leaderId) {
    if(confirm("Kya aap sach me is leader ko delete karna chahte hain?")) {
        db.ref('knowledge/leaders/' + countryName + '/' + leaderId).remove()
            .then(() => alert("Leader deleted successfully!"));
    }
}

// ==========================================
// STATES & DISTRICTS CMS LOGIC
// ==========================================

// 1. Naya State aur Districts Add Karna
function addState() {
    const state = document.getElementById('stateName').value.trim();
    const capital = document.getElementById('stateCapital').value.trim();
    const districtsRaw = document.getElementById('stateDistricts').value;

    if(!state || !capital || !districtsRaw) {
        alert("Sabhi fields bharna zaroori hai!");
        return;
    }

    // Comma se alag karke array banana aur extra spaces hatana
    const districtsArray = districtsRaw.split(',').map(d => d.trim()).filter(d => d !== "");

    // Firebase me data save karna
    db.ref('knowledge/states/' + state).set({
        capital: capital,
        districts: districtsArray
    }).then(() => {
        alert("State successfully add ho gaya!");
        document.getElementById('stateName').value = '';
        document.getElementById('stateCapital').value = '';
        document.getElementById('stateDistricts').value = '';
    }).catch(err => alert(err.message));
}

// 2. States ko Admin table me load karna
function loadAdminStates() {
    db.ref('knowledge/states').on('value', (snapshot) => {
        const table = document.getElementById('adminStatesTable');
        if(!table) return;
        
        table.innerHTML = `<tr><th>State</th><th>Capital</th><th>Total Districts</th><th>Action</th></tr>`;
        
        snapshot.forEach((childSnapshot) => {
            const stateName = childSnapshot.key;
            const data = childSnapshot.val();
            const distCount = data.districts ? data.districts.length : 0;
            
            table.innerHTML += `
                <tr>
                    <td style="text-transform: capitalize;">${stateName}</td>
                    <td>${data.capital}</td>
                    <td>${distCount}</td>
                    <td><button style="background: #ff4757; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;" onclick="deleteState('${stateName}')">Delete</button></td>
                </tr>
            `;
        });
    });
}

// 3. State ko Delete Karna
function deleteState(stateName) {
    if(confirm(`Kya aap sach me ${stateName} ko delete karna chahte hain?`)) {
        db.ref('knowledge/states/' + stateName).remove()
            .then(() => alert("State deleted successfully!"));
    }
}

loadAdminStates()