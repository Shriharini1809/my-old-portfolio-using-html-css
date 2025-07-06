var typed = new Typed(".text", {
    strings: ["Frontend Developer", "Web Designer","UI/UX Designer"],  // Array of strings to type
    typeSpeed: 100,                                    // Speed of typing each character in milliseconds
    backSpeed: 100,                                    // Speed of deleting each character in milliseconds
    backDelay: 1000,                                   // Delay before starting to delete characters after finishing the typing
    loop: true                                          // Loops the typing and deleting animation indefinitely
});




/*--------Email JS-------*/
const contactForm=document.getElementById('contact-form'),
    contactMessage=document.getElementById('contact-message')

const sendEmail=(e)=>{
    e.preventDefault()

    //serviceId-templateId-#form -publicKey
    emailjs.sendForm('service_co3o0vp','template_tt461bx','#contact-form','C6SZRu3Vh7jpb9QLj')

    .then(()=>{
        //show sent message
        contactMessage.textContent="Message sent successfully✅"


        //remove message after five seconds
        setTimeout(()=>{
            contactMessage.textContent=''
        },5000)

        //clear input fields
        contactForm.reset()
    },()=>{
        //show error messsage
        contactMessage.textContent='Message not send(service error)❌'
    })
}
contactForm.addEventListener('submit',sendEmail)




  function toggleMenu() {
    const navLinks = document.getElementById("nav-links");
    navLinks.classList.toggle("show");
  }

