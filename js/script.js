const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value;

    let subject = document.getElementById("subject").value;

    let message = document.getElementById("message").value;

    if(name=="" || email=="" || subject=="" || message==""){

        alert("Please fill all fields");

    }

    else{

        alert("Message Sent Successfully ✅");

        form.reset();

    }

});
window.addEventListener("scroll",function(){

const header=document.querySelector("header");

if(window.scrollY>50){

header.style.background="#0f172a";

}

else{

header.style.background="#111827";

}

});