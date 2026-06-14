	let form = document.querySelector("#form");
	let list = document.querySelector("#cart-items");
	let btn = document.querySelector("#submit-btn");
	let input = document.querySelector("#input");

	form.addEventListener("submit" , function(event) {
		event.preventDefault();
		
		let item = document.createElement("li");
		item.textContent = input.value;
		
		list.appendChild(item); 
		
		let del = document.createElement("button");
		del.classList.add("rmv-btn");
		del.textContent = "Remove item from cart";
		  
		  
		     del.addEventListener("click" , () => {
				 item.remove();
				 del.remove();
			 });
		
		item.appendChild(del);	
		
		input.value="";
	});
		
		
		