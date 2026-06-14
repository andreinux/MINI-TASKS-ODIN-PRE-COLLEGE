let input = document.querySelector("#input");
let form = document.querySelector("#form");


let feedback= document.createElement("p");
feedback.textContent = "Welcome";

form.appendChild(feedback);


form.addEventListener("submit" , (e)=> {
	e.preventDefault();
	
	
	
	
	if (input.value === "") {
		feedback.textContent = "Please enter a valid username";
	}
	else {
		feedback.textContent = `Welcome, ${input.value}. `;
	}
});
		