$(document).ready(function () {
  $(".background").on("mouseenter", function () {
    $(this).siblings(".background").addClass("blurred");
  });

  $(".container").on("mouseleave", function () {
    $(".background").removeClass("blurred");
  });

  $(".background").on("click", function () {
    var $desBlock = $(this).find(".pg");

    if ($desBlock.hasClass("Up")) {
      $desBlock.removeClass("Up");
    } else {
      $desBlock.addClass("Up").removeClass("Down");
      $desBlock.find(".high").addClass("light");
    }
  });

  $(".pg").on("mouseleave", function () {
    $(this).removeClass("Up").addClass("Down");
    $(this).find(".high").removeClass("light");
  });
});
