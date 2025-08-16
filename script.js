let eye = document.querySelector("#eye");
let passwordInput = document.querySelector("#password-input");
eye.addEventListener("click", () => {
    if(passwordInput.type === "password"){
        passwordInput.type = "text";
        eye.className = "ri-eye-fill add-style";
    }else{
        passwordInput.type = "password";
        eye.className = "ri-eye-off-fill";
    }
});