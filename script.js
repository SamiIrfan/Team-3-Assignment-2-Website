function storeAccountDetails(){
    var inputName = document.getElementById("name");
    localStorage.setItem("name", inputName.value);

    var inputEmail = document.getElementById("email");
    localStorage.setItem("email", inputEmail.value)

    var passwordEmail = document.getElementById("password");
    localStorage.setItem("password", inputPassword.value)
}