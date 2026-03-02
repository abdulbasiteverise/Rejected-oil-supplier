document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

document.getElementById("contactForm")
.addEventListener("submit", function(e){
  e.preventDefault();
  alert("ধন্যবাদ! আমরা খুব শীঘ্রই আপনার সাথে যোগাযোগ করবো।");
});
