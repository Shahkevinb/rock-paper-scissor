// get all images 
const box = document.querySelector(".box");
const carts = document.querySelectorAll(".cart");
const buttons = document.querySelectorAll(".btn");
let result = document.querySelector(".result");
const endText = document.querySelector(".end-text");
const trigger = document.querySelector(".play-again")

const option = ["Rock", "Paper", "Scissors"];

let flag;

trigger?.addEventListener("click", event => {
    console.log("event appliedd", event);
    box.style.display = "block";
    endText.style.display = "none";
    document.body.style.backgroundColor = "#000"
});


do {
    carts?.forEach((cart) => {
        cart?.addEventListener("click", (event) => {
            if (cart?.classList.contains("winner") || cart?.classList.contains("losser") || cart?.classList.contains("tie")) {
                removeClasses();
                return;
            }
            // computer turn 
            const randomIndex = Math.floor(Math.random() * option.length);
            const computerChoice = option[randomIndex];

            // player turn
            const index = option.indexOf(cart?.querySelector("img")?.alt);
            const playerChoice = option[index];

            if (playerChoice === computerChoice) {
                removeClasses();
                cart.classList.add("tie");
                result.textContent = "It's a Tie 😐";
                result.style.color = "yellow";
                // alert("It's a tie! You both chose " + playerChoice);
            }
            else if (playerChoice === "Rock" && computerChoice === "Scissors" ||
                playerChoice === "Paper" && computerChoice === "Rock" ||
                playerChoice === "Scissors" && computerChoice === "Paper") {
                removeClasses();
                cart.classList.add("winner");
                result.style.color = "green";
                result.textContent = "You Win 🎉";
                // alert("You win! " + playerChoice + " beats " + computerChoice);
            }
            else {
                removeClasses();
                cart.classList.add("losser");
                result.style.color = "red";
                result.textContent = "You Lose 😢";
                // alert("You lose! " + computerChoice + " beats " + playerChoice);
            }

            buttons.forEach((btn) => {
                btn.addEventListener("click", (event) => {
                    console.log(event.target.classList);
                    if (event.target.classList.contains("green")) {
                        flag = true;
                    }
                    else if (event.target.classList.contains("red")) {
                        flag = false;
                        box.style.display = "none";
                        endText.style.display = "block";
                        document.body.style.backgroundColor = "#fff";
                    }
                    result.textContent = "";
                    removeClasses();
                }
                );
            });
        });
    });
}
while (flag === true);


function removeClasses() {
    carts.forEach((cart) => {
        cart.classList.remove("winner", "losser", "tie");
    });
}