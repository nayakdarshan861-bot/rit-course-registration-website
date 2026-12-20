
(function ($) {
  "use strict";

  var page = location.pathname.split("/").pop() || "index.html";

  // Use the Supabase client created in config.js
  var sb = window.sb || null;

  var L = [
    ["index.html", "Home"],
    ["about.html", "About"],
    ["courses.html", "Courses"],
    ["registration.html", "Register"],
    ["registered-students.html", "Students"],
    ["contact.html", "Contact"],
    ["admin-login.html", "Admin"]
  ];

  window.esc = function (s) {
    return $("<div>").text(s == null ? "" : s).html();
  };

  window.setLoading = function ($b, on) {
    $b.toggleClass("loading", on).prop("disabled", on);
  };

  window.initReveal = function () {
    var els = document.querySelectorAll(".reveal:not(.show)");

    if (!("IntersectionObserver" in window)) {
      els.forEach(function (e) {
        e.classList.add("show");
      });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    els.forEach(function (e) {
      io.observe(e);
    });
  };

  $(function () {

    // Header
    $("#site-header").replaceWith(
      '<header class="nav">' +
        '<div class="wrap nav-in">' +
          '<a class="brand" href="index.html">' +
            '<span class="logo">RIT</span>' +
            '<span>Rajeev Institute of Technology' +
              '<small>Course Registration Portal &middot; Hassan</small>' +
            '</span>' +
          '</a>' +
          '<button class="burger" aria-label="Toggle menu" aria-expanded="false">' +
            '<span></span><span></span><span></span>' +
          '</button>' +
          '<nav class="menu">' +
            L.map(function (l) {
              return '<a href="' + l[0] + '" class="' +
                (l[0] === page ? "active " : "") +
                (l[0] === "admin-login.html" ? "admin" : "") +
                '">' + l[1] + '</a>';
            }).join("") +
          '</nav>' +
        '</div>' +
      '</header>'
    );

    // Footer
    $("#site-footer").replaceWith(
      '<footer class="foot">' +
        '<div class="wrap foot-g">' +
          '<div>' +
            '<h4>Rajeev Institute of Technology, Hassan</h4>' +
            '<p>Quality technical education and skill-building courses for engineering students.</p>' +
          '</div>' +
          '<div>' +
            '<h4>Quick Links</h4>' +
            L.slice(0, 6).map(function (l) {
              return '<a href="' + l[0] + '">' + l[1] + '</a>';
            }).join("") +
          '</div>' +
          '<div>' +
            '<h4>Contact</h4>' +
            '<p>Industrial Area, B.M. Road,<br>' +
            'Hassan - 573201, Karnataka<br>' +
            'info@rit-hassan.example</p>' +
          '</div>' +
        '</div>' +
        '<div class="wrap copy">' +
          '&copy; ' + new Date().getFullYear() +
          ' Rajeev Institute of Technology, Hassan. All rights reserved.' +
        '</div>' +
      '</footer>'
    );

    // Mobile navigation
    $(".burger").on("click", function () {
      var open = $(this).toggleClass("open").hasClass("open");
      $(".menu").toggleClass("open", open);
      $(this).attr("aria-expanded", open);
    });

    $(".menu a").on("click", function () {
      $(".menu").removeClass("open");
      $(".burger").removeClass("open");
      $(".burger").attr("aria-expanded", "false");
    });

    // Contact form
    $("#contactForm").on("submit", function (e) {
      e.preventDefault();

      var f = this;
      var $m = $("#contactMsg");

      function val(n) {
        return $.trim(f[n].value);
      }

      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (
        !val("name") ||
        !emailPattern.test(val("email")) ||
        val("message").length < 5
      ) {
        $m.attr("class", "msg err")
          .text("Please enter your name, a valid email and a message.")
          .show();
        return;
      }

      if (!sb) {
        $m.attr("class", "msg err")
          .text("Supabase connection is not available. Please check config.js.")
          .show();
        return;
      }

      var $b = $(f).find('button[type="submit"]');
      setLoading($b, true);

      sb.from("contact_messages")
        .insert({
          name: val("name"),
          email: val("email").toLowerCase(),
          message: val("message")
        })
        .then(function (result) {
          setLoading($b, false);

          if (result.error) {
            $m.attr("class", "msg err")
              .text("Could not send your message. Please try again.")
              .show();
          } else {
            f.reset();
            $m.attr("class", "msg ok")
              .text("Thank you! Your message has been sent.")
              .show();
          }
        })
        .catch(function () {
          setLoading($b, false);
          $m.attr("class", "msg err")
            .text("Connection error. Please try again.")
            .show();
        });
    });

    initReveal();
  });

})(jQuery);
