  // Initialize EmailJS with your Public Key
  emailjs.init("fHgqTPY3dBqCKPD4c");

  // Listen for form submission
  document.getElementById("contact-form").addEventListener("submit", function(e){
      e.preventDefault();

      // Replace with your actual Service ID and Template ID
      emailjs.sendForm("service_lk1mr4c", "template_61m6a09", this)
      .then(function(){
          alert("Message sent successfully!");
      }, function(error){
          alert("Failed to send message: " + JSON.stringify(error));
      });
  });
