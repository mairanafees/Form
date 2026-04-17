document.getElementById("form").addEventListener("submit",function(event){
    event.preventDefault();
    const email = document.getElementById("email").value ;
    const message = document.getElementById("message");
    if (!email.includes("@")) {
        message.textContent = "INVALID EMAIL! PLEASE ENTER A VALID EMAIL";
        message.style.color = "red";
    }
    else {
        message.textContent = "FORM HAS BEEN SUCCESSFULLY SUBMITTED";
        message.style.color = "green";
    }
});
