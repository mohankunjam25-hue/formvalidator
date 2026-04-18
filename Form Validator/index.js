const form = document.getElementById("fomr");
const nameInput = document.getElementById("names");
const usernameInput = document.getElementById("username");
const numberInput = document.getElementById("number");

form.addEventListener("submit", function(e) {
    e.preventDefault(); 
    let name = nameInput.value.trim();
    let username = usernameInput.value.trim();
    let number = numberInput.value.trim();
    if (name === "") {
        alert("Name required hai");
        return false;
    }

    if (username === "") {
        alert("Username required hai");
        return false;
    }

    if (number === "") {
        alert("Number required hai");
        return false;
    }

    if (number.length < 10) {
        alert("Number 10 digit ka hona chahiye");
        return false;
    }

    // agar sab sahi hai
    alert("Form successfully submit ho gaya ✅");
});