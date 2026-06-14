let input = document.querySelector("#input");
let form = document.querySelector("#form");
let usern = document.querySelector("#usern");
let userName = document.querySelector("#user-name");
let passF = document.querySelector("#passF");

	let charNum = document.createElement("p");
	form.appendChild(charNum);
	charNum.textContent =" 0/100";
	
	
	let indicator = document.createElement("p");
	form.append(indicator);
	
input.addEventListener("input" , () => {

	charNum.textContent = `${input.value.length}/100`;
	
	if (input.value.length >= 8) {
		indicator.textContent = "Strong";
	}
		else {
			indicator.textContent = "Weak";
		}
		

});
let checker = document.createElement("p");
checker.textContent = "";
  usern.appendChild(checker);

	userName.addEventListener ("input" , () => {
       if (userName.value.length >= 5) {
		   checker.textContent = "Valid Username"
	   } else if (userName.value.length === 0) {
		   checker.textContent = "Please Input a Username"
	   }else {
		   checker.textContent = "Invalid Username";
	   }
	});
	
let password = document.querySelector("#passw");

let passEval = document.createElement("p");
passEval.textContent = "Password must be 8 characters containing numbers";
passF.appendChild(passEval);

password.addEventListener("input" , () => {
       if (password.value.length>= 8 && /\d/.test(password.value)) {
		   passEval.textContent = "Valid Password";
		   passEval.style.color="green";

	   }else {
		   passEval.textContent = "Invalid Password, must contain 8 characters including numbers";
		   passEval.style.color="red";
		   
	   }
});
		   