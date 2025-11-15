const backendURL = "https://live-session-backend-b5g8.onrender.com";

// --------------------------- ADMIN -----------------------------
if (document.getElementById("startBtn")) {
    document.getElementById("startBtn").onclick = async () => {
        const res = await fetch(`${backendURL}/create-session`, { method: "POST" });
        const data = await res.json();
        if (res.ok) {
            document.getElementById("startBtn").style.display = "none";
            document.getElementById("sessionLink").value = data.session.userurl;
        }
        document.getElementById("videoContainer").style.display = "block";
    };
}

// Copy Button (only if exists)
const copyBtn = document.getElementById("copyBtn");
if (copyBtn) {
    copyBtn.addEventListener("click", () => {
        const input = document.getElementById("sessionLink");
        navigator.clipboard.writeText(input.value);
        alert("Session link copied!");
    });
}


// --------------------------- STUDENT -----------------------------
if (window.location.search.includes("session")) {
    const sessionId = new URLSearchParams(window.location.search).get("session");

    fetch(`${backendURL}/session/${sessionId}`)
        .then(res => res.json())
        .then(data => {
            if (data.error) {
                alert("Invalid Session!");
            } else {
                // Show video player for student
                document.getElementById("videoContainer").style.display = "block";
            }
        });
}
