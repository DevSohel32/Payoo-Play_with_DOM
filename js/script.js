// Login

const loginButton = document.getElementById('btn-login');

loginButton.addEventListener('click', function(e) {
    e.preventDefault();
    const defaultNumber = "01473334511";
    const defaultPin = "12345";

    const mobileNumber = document.getElementById('mobile-number').value;
    const pin = document.getElementById('pin').value;


    if (mobileNumber === defaultNumber && pin === defaultPin) {
        console.log('Login successful!');
        window.location.href = "./home.html";
    } else {
        console.log('Invalid credentials');
        console.log("Input received:", mobileNumber, pin);
    }
});
// Add Money
