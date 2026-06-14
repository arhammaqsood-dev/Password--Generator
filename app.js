const passwordInput = document.getElementById("password");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

const chars =
"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";

generateBtn.addEventListener("click", () => {

    let password = "";

    for(let i = 0; i < 12; i++){

        const randomIndex = Math.floor(Math.random() * chars.length);

        password += chars[randomIndex];
    }

    passwordInput.value = password;

    console.log("Generated Password:", password);
});

copyBtn.addEventListener("click", () => {

    navigator.clipboard.writeText(passwordInput.value);

    alert("Password Copied!");
});