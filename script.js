$(function () {
  $("#menu > li").hover(
    function () {
      $(this).children(".submenu").stop(true, true).slideDown(200);
    },
    function () {
      $(this).children(".submenu").stop(true, true).slideUp(200);
    }
  );

  $("#datepicker").datepicker({
    dateFormat: "dd.mm.yy",
    showAnim: "slideDown",
  });

  $("#slider").slider({
    range: "min",
    min: 0,
    max: 100,
    value: 30,
    slide: function (event, ui) {
      $("#slider-value").text(ui.value);
    },
  });

  $("#tabs").tabs();

  const languages = [
    "JavaScript",
    "Python",
    "C++",
    "C#",
    "Java",
    "PHP",
    "TypeScript",
    "Kotlin",
    "Swift",
    "Go",
    "Ruby",
  ];
  $("#autocomplete").autocomplete({ source: languages });

  $("#progressbar").progressbar({ value: 0 });
  $("#start-progress").on("click", function () {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      $("#progressbar").progressbar("value", progress);
      if (progress >= 100) clearInterval(interval);
    }, 200);
  });

  let current = 0;
  const images = $(".carousel img");
  const total = images.length;

  function showImage(index) {
    images.removeClass("active").eq(index).addClass("active");
  }

  $("#next").click(function () {
    current = (current + 1) % total;
    showImage(current);
  });

  $("#prev").click(function () {
    current = (current - 1 + total) % total;
    showImage(current);
  });
  $(".carousel img").click(function () {
    const src = $(this).attr("src");
    $("#dialog-image img").attr("src", src);
    $("#dialog-image").dialog({
      modal: true,
      width: "auto",
      maxWidth: 600,
      fluid: true,
      resizable: false,
    });
  });
});
