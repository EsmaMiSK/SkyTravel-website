const travelersBtn =
document.getElementById("travelersBtn");

const travelerPopup =
document.getElementById("travelerPopup");

document
.getElementById("confirmTravelers")
.addEventListener("click", () => {

    travelerPopup.style.display = "none";

});



travelersBtn.addEventListener("click", () => {

    if(travelerPopup.style.display === "block"){
        travelerPopup.style.display = "none";
    }

    else{
        travelerPopup.style.display = "block";
    }

});

let adult = 1;
let youth = 0;
let child = 0;

function changeCount(type,value){

    if(type === "adult"){

        adult = Math.max(1, adult + value);

        document.getElementById("adultCount").innerText = adult;
    }

    if(type === "youth"){

        youth = Math.max(0, youth + value);

        document.getElementById("youthCount").innerText = youth;
    }

    if(type === "child"){

        child = Math.max(0, child + value);

        document.getElementById("childCount").innerText = child;
    }

    const total = adult + youth + child;

    document.getElementById("travelerCount").innerText =
    total + " Travelers";

    
}

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const rect = section.getBoundingClientRect();

        if (rect.top <= 150 && rect.bottom >= 150) {
            current = section.id;
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


const emailInput =
document.getElementById("email");

const emailError =
document.getElementById("emailError");

emailInput.addEventListener("input", () => {

    if(
        emailInput.value !== "" &&
        !emailInput.value.includes("@")
    ){

        emailError.textContent =
        "Email must contain @";

    }

    else{

        emailError.textContent = "";

    }

});

document
.getElementById("sendMessageBtn")
.addEventListener("click", () => {

    const email =
    document.getElementById("email").value;

    if(!email.includes("@")){

        alert(
            "Please enter a valid email address."
        );

        return;
    }

    alert(
        "Your message has been sent successfully!"
    );

});

document
.getElementById("subscribeBtn")
.addEventListener("click", () => {

    const email =
    document.getElementById("newsletterEmail").value;

    if(email.includes("@")){

        alert(
            "Successfully subscribed!"
        );

    }

    else{

        alert(
            "Please enter a valid email address."
        );

    }

});

//singn up & login
function success(){
document.getElementById("msg").innerHTML="Account Created Successfully!";
}
function success(){
document.getElementById("msg").innerHTML="Login Successful!";
}

//offers
function searchPackage() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let cards = document.querySelectorAll(".card");

  cards.forEach(function(card) {
    let packageName = card.querySelector("h3").innerText.toLowerCase();
    let details = card.innerText.toLowerCase();

    if (packageName.includes(input) || details.includes(input)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

function bookPackage(name) {
  document.getElementById("message").innerText =
    "You selected: " + name;
}

//booking
function goToSuccess(e) { 
            e.preventDefault(); 
            window.location.href = "booking2.html"; 
}
