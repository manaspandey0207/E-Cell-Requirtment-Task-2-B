let Random_Number = Math.floor(Math.random() * 101)


document.getElementById("form").addEventListener("submit", function(event){
    event.preventDefault()

    let guess = document.getElementById("guess").value
    if (guess == Random_Number){

        document.getElementById("hint").innerText = "Congrats You won your number was " + Random_Number
    } else if ((guess < Random_Number) && (guess >= 0)){

        document.getElementById("hint").innerText = "Try Higher"

    } else if ((guess > Random_Number) && (guess <= 100)){

        document.getElementById("hint").innerText = "Try Lower"

    } else {

        document.getElementById("hint").innerText = "Invalid Input, please try again"

    }
})