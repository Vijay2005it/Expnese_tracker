const button = document.querySelector("#btn");
let total  = document.querySelector("#total");
let total_expence = 0;

button.addEventListener("click", () => {
    const Expence = document.querySelector("#expense").value;
    const Amount = Number(document.querySelector("#amt").value);

    if(Expence && Amount){ 
        total_expence += Amount;

        let item = document.createElement("div")
        item.classList.add("expense_item")

        let data = document.createElement("span");
        data.textContent = `${Amount} for ${Expence}`;

        let btn_del = document.createElement("button")
        btn_del.textContent="❌"

        btn_del.addEventListener("click",()=>{
            total_expence -= Amount
            total.textContent= `Total₹${total_expence}`
            item.remove()
        })

        item.appendChild(data)
        item.appendChild(btn_del)

        document.querySelector("#output").appendChild(item);

        total.textContent = `Total ₹${total_expence}`;

        document.querySelector("#expense").value = ""
        document.querySelector("#amt").value = ""



    } else {
        alert("Please enter both expense and amount!");
    }
});
