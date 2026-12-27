
const cl = console.log;


const loginform = document.getElementById('loginform')
const logincontrol = document.getElementById('login');
const passwordcontrol = document.getElementById('password');


function snackbar(msg, icon) {
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 3000
    });
}

function redirectToDashboard(){
    window.location.href = "dashboard.html";
}

function onLogin(eve) {
    eve.preventDefault();
    setTimeout(() => {
        if (logincontrol.value == "johndoe@gmail.com" && passwordcontrol.value == "johndoe@123") {
            let data = "Login Successfull";
            snackbar(data,"success");
            redirectToDashboard();
        } else {
            let err = "Invalid email or password";
            snackbar(err,"error");
        }
    }, 900);
}


loginform.addEventListener('submit', onLogin);