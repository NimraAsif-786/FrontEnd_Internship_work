document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const fullname = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const msg = document.getElementById("msg");


  if (!fullname || !email || !subject || !message) {
     msg.textContent = "Please fill in all fields.";
     msg.className = "form-errormsg";
     msg.style.display = "block";
    
     //hide error msg after 4 seconds
     setTimeout(() => {
       formMessage.style.display = "none";
     }, 4000);

    
    return;
  }

  alert("Thank you! Your message has been submitted."); 
  this.reset(); // clear the form

   
});
