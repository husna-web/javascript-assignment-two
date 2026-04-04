function startApp() {
    let choice = prompt("Choose:\n1 Counting\n2 Backward Counting\n3 Table");
    let output = "";

    // Forward Counting
    if (choice === "1") {
        let start = parseInt(prompt("Enter starting number"));
        let end = parseInt(prompt("Enter ending number"));

        for (let i = start; i <= end; i++) {
            output += i + " ";
            
        }
    }

    // Backward Counting
    else if (choice === "2") {
        let start = parseInt(prompt("Enter starting number"));
        let end = parseInt(prompt("Enter ending number"));

        for (let i = start; i >= end; i--) {
            output += i + " ";
        }
    }

    // Table
    else if (choice === "3") {
        let num = parseInt(prompt("Enter number for table"));

        for (let i = 1; i <= 10; i++) {
            output += `${num} x ${i} = ${num * i}<br>`;
        }
    }

    else {
        output = "Invalid choice!";
    }

    // Show result on browser
    document.getElementById("output").innerHTML = output;
}
