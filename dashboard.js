const firebaseConfig = {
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

auth.onAuthStateChanged((user) => {
    if (!user) {
        window.location.href = "auth.html"; // Login nahi hai toh wapas bhejo
    } else {
        document.getElementById("userEmail").innerText = user.email;

        // Fetch User Plan Details
        db.ref('users/' + user.uid).on('value', (snapshot) => {
            const data = snapshot.val();
            if(data) {
                document.getElementById("currentPlan").innerText = data.plan;
                document.getElementById("joinDate").innerText = data.joinDate;
                
                if(data.expiryDate) {
                    document.getElementById("expiryDateContainer").style.display = "block";
                    document.getElementById("expiryDate").innerText = data.expiryDate;
                }
            }
        });

        // Fetch Payment Request Status
        db.ref('paymentRequests/' + user.uid).on('value', (snapshot) => {
            const reqData = snapshot.val();
            if(reqData) {
                let statusClass = reqData.status === "Pending" ? "status-pending" : "status-approved";
                document.getElementById("paymentStatusArea").innerHTML = `
                    <p><strong>Requested Plan:</strong> ${reqData.requestedPlan}</p>
                    <p><strong>Amount Paid:</strong> ₹${reqData.amountPaid}</p>
                    <p><strong>Payment ID:</strong> ${reqData.paymentId}</p>
                    <p><strong>Status:</strong> <span class="${statusClass}">${reqData.status}</span></p>
                    <p style="font-size: 12px; color: gray;">Date: ${reqData.date}</p>
                `;
            }
        });
    }
});

function logoutUser() {
    auth.signOut().then(() => {
        window.location.href = "index.html";
    });
}