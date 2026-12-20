
let fname = document.getElementById('fname');
let lname = document.getElementById('lname');
let email = document.getElementById('email');
let password = document.getElementById('password');
let confirmPassword = document.getElementById('confirmPassword');

let error = document.getElementById("error");
let success = document.getElementById("success");

error.style.color = "red";
success.style.color = "green";

document.getElementById("signup").addEventListener("click", (e) => {

    if (
        fname.value == "" ||
        lname.value == "" ||
        email.value == "" ||
        password.value == "" ||
        confirmPassword.value == ""
    ) {
        error.textContent = "Please enter all required fields!";
        success.textContent = "";
    }

    else if (password.value != confirmPassword.value) {
        error.textContent = "Please make sure password and confirm password are equal!";
        success.textContent = "";
    }

    else {
        let users = JSON.parse(localStorage.getItem('users') ?? "[]");

        let filteredUsers = users.filter((user) => user.email == email.value);

        if (filteredUsers.length > 0) {
            error.textContent = "User already exists!!";
            success.textContent = "";
        }

        else {
            users.push({
                email: email.value,
                password: password.value,
                fname: fname.value,
                lname: lname.value,
                createdAt: new Date(),
            });

            localStorage.setItem("users", JSON.stringify(users));

            error.textContent = "";
            success.textContent = "Signup successful! Please login.";

            fname.value = "";
            lname.value = "";
            email.value = "";
            password.value = "";
            confirmPassword.value = "";
        }
    }
});
