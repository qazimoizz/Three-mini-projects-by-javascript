// <!-- Counter Program mini Project -->

let count = 0;
document.getElementById("Decrement").onclick = function () {
  count -= 1;
  document.getElementById("countLabel").innerHTML = count;
};
document.getElementById("Reset").onclick = function () {
  count = 0;
  document.getElementById("countLabel").innerHTML = count;
};
document.getElementById("increment").onclick = function () {
  count += 1;
  document.getElementById("countLabel").innerHTML = count;
};

// <!-- Login Form  Show and Hide password  mini project-->

let eye = document.getElementById("eye");
let password = document.getElementById("password");

eye.addEventListener("click", function () {
  if (password.type === "password") {
    password.type = "text";
  } else {
    password.type = "password";
  }
});

// <!-- Even odd and prime Checker mini project -->

function check() {
  var num = document.getElementById("num").value;
  var result = document.getElementById("result");
  if (num % 2 === 0) {
    result.innerText = "This is an even number";
    result.style.color = "green";
  } else {
    result.innerText = "This is an odd number";
    result.style.color = "red";
  }
}
