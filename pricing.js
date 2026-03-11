// Firebase Configuration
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
const db = firebase.database();

function buyPlan(planName, amount) {
    const user = auth.currentUser;

    // Check agar user login nahi hai
    if (!user) {
        alert("Please login first to purchase a plan!");
        window.location.href = "auth.html";
        return;
    }

    // Razorpay Options
    var options = {
        "key": "YOUR_RAZORPAY_TEST_KEY", // <-- Yahan apni Razorpay Key daalni hogi
        "amount": amount * 100, // Razorpay paise me count karta hai (159 * 100 = 15900 paise)
        "currency": "INR",
        "name": "Gyani Study Center",
        "description": "Purchase " + planName,
        "image": "logo_url_here", // Aap apna logo url dal sakte hain
        "handler": function (response) {
            // Payment Success hone ke baad ka logic
            alert("Payment successful! Razorpay Payment ID: " + response.razorpay_payment_id);
            
            // Database me Admin Approval ke liye request bhejna
            const requestRef = db.ref('paymentRequests/' + user.uid);
            requestRef.set({
                email: user.email,
                requestedPlan: planName,
                amountPaid: amount,
                paymentId: response.razorpay_payment_id,
                status: "Pending", // Admin isko 'Approved' karega
                date: new Date().toLocaleString()
            }).then(() => {
                alert("Your request has been sent to the Admin. Please wait for approval.");
                window.location.href = "dashboard.html";
            }).catch((error) => {
                alert("Error sending request to admin: " + error.message);
            });
        },
        "prefill": {
            "email": user.email
        },
        "theme": {
            "color": "#0d2b56"
        }
    };

    var rzp1 = new Razorpay(options);
    rzp1.open();
}