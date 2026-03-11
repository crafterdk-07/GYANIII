// Firebase Initialization (Agar aapne pehle se add nahi kiya hai toh)
const firebaseConfig = {
    apiKey: "AIzaSyAc0j2OlFJHfCaL0tHdX1HUrWuTPVLv8Rk",
    authDomain: "verifined-169da.firebaseapp.com",
    databaseURL: "https://verifined-169da-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "verifined-169da",
    storageBucket: "verifined-169da.firebasestorage.app",
    messagingSenderId: "1035002117734",
    appId: "1:1035002117734:web:44d922809b5f1292f4b7a7"
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const auth = firebase.auth();

// Jab bhi page load ho ya user login/logout ho, yeh function chalega
auth.onAuthStateChanged((user) => {
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const dashboardBtn = document.getElementById('dashboard-btn'); // Navbar me jo dashboard link hai

    if (user) {
        // User LOGGED IN hai -> Login/Signup chhupao, Logout aur Dashboard dikhao
        if(loginBtn) loginBtn.style.display = 'none';
        if(signupBtn) signupBtn.style.display = 'none';
        if(logoutBtn) logoutBtn.style.display = 'inline-block';
        if(dashboardBtn) dashboardBtn.style.display = 'inline-block';
    } else {
        // User LOGGED OUT hai -> Login/Signup dikhao, Logout aur Dashboard chhupao
        if(loginBtn) loginBtn.style.display = 'inline-block';
        if(signupBtn) signupBtn.style.display = 'inline-block';
        if(logoutBtn) logoutBtn.style.display = 'none';
        if(dashboardBtn) dashboardBtn.style.display = 'none';
    }
});

// Sign Out Function
function logoutGlobalUser() {
    auth.signOut().then(() => {
        alert("Aap successfully log out ho gaye hain.");
        window.location.href = "index.html"; // Logout hone ke baad Home page par bhej do
    }).catch((error) => {
        alert("Error logging out: " + error.message);
    });
}

// Live Date & Time Logic
function updateDateTime() {
    const timeDiv = document.getElementById('liveDateTime');
    if(timeDiv) {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
        timeDiv.innerText = now.toLocaleDateString('en-IN', options);
    }
}
// Har 1000 millisecond (1 second) me time update hoga
setInterval(updateDateTime, 1000);
updateDateTime(); // Pehli baar turant call karne ke liye