const sendBtn = document.querySelector(".send-btn");
const permStatusSpan = document.querySelector("#perm-status");
const msgInput = document.querySelector(".msg-input");

let permissionStatus = Notification.permission;
permStatusSpan.innerText = permissionStatus;

sendBtn.addEventListener("click", function() {
    
    if (Notification.permission === "granted") {
        createNotification();
    } 
    else if (Notification.permission !== "denied") {
        Notification.requestPermission().then(function(permission) {
            permissionStatus = permission;
            permStatusSpan.innerText = permission;
            
            if (permission === "granted") {
                createNotification();
            }
        });
    } 
    else {
        alert("Notifications are disabled. Please enable them in browser settings.");
    }
});

function createNotification() {
    let userMessage = msgInput.value;

    if (userMessage === "") {
        userMessage = "Hey I am Fajan and I have created this system";
    }

    // Changed title from "TaskFlow System" to "Notification System"
    const notification = new Notification("Notification System", {
        body: userMessage,
        icon: "https://cdn-icons-png.flaticon.com/512/3119/3119338.png"
    });
    
    msgInput.value = "";
}