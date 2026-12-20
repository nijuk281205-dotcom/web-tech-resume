$(document).ready(function () {
  // Mobile menu toggle
  $(".menu-toggle").on("click", function () {
    $(".navigation").toggleClass("open");
  });

  // Current year in the footer
  $("#year").text(new Date().getFullYear());

  // Print / Save as PDF on the resume page
  $("#printResume").on("click", function () {
    window.print();
  });

  // Fade panels in on page load
  $(".panel, .info-card").hide().fadeIn(500);
});
