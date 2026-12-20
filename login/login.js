
let email = document.getElementById('email');
let password = document.getElementById('password');

let error = document.getElementById("error");
let success = document.getElementById("success");

error.style.color = "red";
success.style.color = "green";

document.getElementById("login").addEventListener("click", () => {

    if (email.value == "" || password.value == "") {
        error.textContent = "Please enter email and password!";
        success.textContent = "";
    }

    else {
        let users = JSON.parse(localStorage.getItem("users") ?? "[]");

        if (users.length > 0) {

            let user = users.filter((user) => user.email == email.value);

            if (user.length > 0) {

                // User exists
                let obj = user[0];

                if (obj.password == password.value) {

                    // Login successful
                    localStorage.setItem("currUser", JSON.stringify({
                        email: email.value,
                        password: password.value,
                        token: generateToken()
                    }));

                   window.location.href = "../shop/index.html";

                }

                else {
                    error.textContent = "Incorrect password!";
                    success.textContent = "";
                }

            }

            else {
                error.textContent = "User does not exist! Please signup.";
                success.textContent = "";
            }

        }

        else {
            error.textContent = "No users found! Please signup first.";
            success.textContent = "";
        }
    }
});

// Generate Token
function generateToken() {
    return Math.random().toString(36).substring(2) +
           Math.random().toString(36).substring(2);
}
