// Firebase Configuration (Aapki di hui details)
const firebaseConfig = {
    apiKey: "AIzaSyAc0j2OlFJHfCaL0tHdX1HUrWuTPVLv8Rk",
    authDomain: "verifined-169da.firebaseapp.com",
    databaseURL: "https://verifined-169da-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "verifined-169da",
    storageBucket: "verifined-169da.firebasestorage.app",
    messagingSenderId: "1035002117734",
    appId: "1:1035002117734:web:44d922809b5f1292f4b7a7"
};

// Initialize Firebase
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const auth = firebase.auth();
const db = firebase.database();

let isLoginMode = true;

function toggleMode() {
    isLoginMode = !isLoginMode;
    document.getElementById("formTitle").innerText = isLoginMode ? "Login to Gyani" : "Sign Up for Gyani";
    document.getElementById("actionBtn").innerText = isLoginMode ? "Login" : "Sign Up";
    document.getElementById("toggleText").innerText = isLoginMode ? "Don't have an account?" : "Already have an account?";
}

function handleAuth() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if(!email || !password) {
        alert("Please enter email and password!");
        return;
    }

    if (isLoginMode) {
        // Login Logic
        auth.signInWithEmailAndPassword(email, password)
            .then((userCredential) => {
                alert("Login Successful!");
                window.location.href = "dashboard.html"; // Login ke baad dashboard par bhejein
            })
            .catch((error) => {
                alert("Error: " + error.message);
            });
    } else {
        // Sign Up Logic
        auth.createUserWithEmailAndPassword(email, password)
            .then((userCredential) => {
                const user = userCredential.user;
                // Sign up hote hi database me user ka profile banayenge, default plan "Free" rakhenge
                db.ref('users/' + user.uid).set({
                    email: user.email,
                    plan: "Free", // Free, Gyani, ya Akhand Gyani
                    joinDate: new Date().toLocaleString()
                }).then(() => {
                    alert("Sign Up Successful! Aapka Free plan active hai.");
                    window.location.href = "dashboard.html";
                });
            })
            .catch((error) => {
                alert("Error: " + error.message);
            });
    }
}

function forgotPassword() {
    const email = document.getElementById("email").value;
    if(!email) {
        alert("Please enter your email first to reset password.");
        return;
    }
    auth.sendPasswordResetEmail(email)
        .then(() => {
            alert("Password reset link sent to your email!");
        })
        .catch((error) => {
            alert("Error: " + error.message);
        });
}