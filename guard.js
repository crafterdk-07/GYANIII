// ==========================================
// GYANI - STRICT SECURITY GUARD (FINAL)
// ==========================================

var firebaseConfig = {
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

const authGuard = firebase.auth();
const dbGuard = firebase.database();

authGuard.onAuthStateChanged((user) => {
    // 1. Agar user Login NAHI hai
    if (!user) {
        alert("🔒 Login Required! Pehle account banayein ya login karein.");
        window.location.replace("auth.html"); 
        return;
    } 
    
    // 2. SUPER ADMIN BYPASS
    if (user.email === "gwdpirates@gmail.com") {
        document.body.style.display = 'block'; // Admin ko page dikha do
        return; 
    }

    // 3. Normal User Plan Check
    dbGuard.ref('users/' + user.uid).once('value').then((snapshot) => {
        const userData = snapshot.val();
        
        // Agar user naya hai ya plan 'Free' hai
        if (!userData || !userData.plan || userData.plan === "Free") {
            alert("⭐ Premium Content! Gyani ya Akhand Gyani plan unlock karein.");
            window.location.replace("pricing.html");
        } else {
            // Agar plan paid hai, toh page dikha do
            document.body.style.display = 'block'; 
        }
    });
});