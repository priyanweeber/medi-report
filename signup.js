document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("signupForm");
  const message = document.getElementById("message");

  let generatedOtp = "";

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirm = document.getElementById("confirm").value.trim();

    message.style.color = "red";

    if (!name || !email || !mobile || !password || !confirm) {
      message.textContent = "Please fill all fields.";
      return;
    }

    if (!email.endsWith("@gmail.com")) {
      message.textContent = "Enter valid Gmail.";
      return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
      message.textContent = "Mobile must be 10 digits.";
      return;
    }

    if (password !== confirm) {
      message.textContent = "Passwords do not match.";
      return;
    }

    // ✅ SUCCESS → generate OTP
    generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();

    alert("Demo OTP: " + generatedOtp);  // later SMS/email

    message.style.color = "green";
    message.textContent = "OTP sent successfully.";

    document.getElementById("otpSection").style.display = "block";
  });

  // make function global
  window.verifyOtp = function () {
    const userOtp = document.getElementById("otpInput").value;

    if (userOtp === generatedOtp) {
      alert("✅ Account created!");
      window.location.href = "dashboard.html";
    } else {
      alert("❌ Wrong OTP");
    }
  };

});
function goDashboard(){
  window.location.href = "dashboard.html";
}
