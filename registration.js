
(function ($) {
  $(function () {
    var $f = $("#regForm");

    if (!$f.length) return;

    var f = $f[0];
    var $sel = $("#courseSelect");
    var dbCourseIds = {};
    var coursesReady = false;
    var client = window.sb || null;

    var re = {
      usn: /^[1-4][A-Za-z]{2}\d{2}[A-Za-z]{2,3}\d{3}$/,
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      mob: /^[6-9]\d{9}$/
    };

    var req = [
      "full_name", "usn", "email", "mobile", "dob",
      "gender", "department", "year_of_study", "semester",
      "course_id", "course_mode", "preferred_batch",
      "previous_knowledge", "address", "district", "state",
      "guardian_name", "guardian_contact"
    ];

    function field(name) {
      return f.elements.namedItem(name);
    }

    function val(name) {
      var el = field(name);
      return el ? $.trim(el.value) : "";
    }

    function check(name) {
      var v = val(name);

      if (!v) return "This field is required.";

      if (name === "full_name" &&
          (v.length < 2 || !/^[A-Za-z .'-]+$/.test(v))) {
        return "Enter a valid name using English letters.";
      }

      if (name === "usn" && !re.usn.test(v)) {
        return "Enter a valid USN, e.g. 4RI23CS001.";
      }

      if (name === "email" && !re.email.test(v)) {
        return "Enter a valid email address.";
      }

      if (
        (name === "mobile" || name === "guardian_contact") &&
        !re.mob.test(v)
      ) {
        return "Enter a valid 10-digit mobile number.";
      }

      if (name === "dob") {
        var d = new Date(v + "T00:00:00");
        var today = new Date();
        var age = (today - d) / 31557600000;

        if (
          isNaN(d.getTime()) ||
          d > today ||
          age < 14 ||
          age > 60
        ) {
          return "Enter a valid date of birth.";
        }
      }

      return "";
    }

    function show(name, error) {
      var el = field(name);
      if (!el) return;

      var $el = $(el);
      var $label = $el.closest("label");

      $label.find(".ferr").remove();
      $el.toggleClass("bad", !!error);

      if (error) {
        $('<span class="ferr"></span>')
          .text(error)
          .appendTo($label);
      }
    }

    function progress() {
      var done = req.filter(function (name) {
        return !check(name);
      }).length;

      var agreed = field("agreed").checked;
      var total = req.length + 1;

      if (agreed) done++;

      $("#pbar").css(
        "width",
        Math.round(done / total * 100) + "%"
      );

      $("fieldset").each(function () {
        var ok = $(this).find("[name]").toArray().every(function (el) {
          return el.type === "checkbox"
            ? el.checked
            : !check(el.name);
        });

        $('.steps [data-s="' + $(this).data("s") + '"]')
          .toggleClass("on", ok);
      });
    }

    function message(text, type) {
      $("#formMsg")
        .attr("class", "msg " + type)
        .text(text)
        .prop("hidden", false);

      $("html, body").animate({
        scrollTop: $f.offset().top - 90
      }, 300);
    }

    function loading(on) {
      var $button = $("#submitBtn");

      $button.prop("disabled", on);
      $button.find(".spin").toggle(on);
      $button.find(".lbl").text(
        on ? "Submitting..." : "Submit Registration"
      );
    }

    // Load courses from Supabase
    function loadCourses() {
      if (!client) {
        $("#cfgWarn").prop("hidden", false);
        return;
      }

      client
        .from("courses")
        .select("id, course_code")
        .then(function (result) {
          if (result.error) throw result.error;

          var rows = result.data || [];

          window.COURSES.forEach(function (course, index) {
            var code = "C" + String(index + 1).padStart(3, "0");

            var match = rows.find(function (row) {
              return String(row.course_code).trim() === code;
            });

            if (match) {
              dbCourseIds[course.id] = match.id;
            }
          });

          $sel.empty().append(
            $("<option>").val("").text("Select a course")
          );

          window.CATEGORIES.forEach(function (category) {
            var $group = $("<optgroup>").attr("label", category);

            window.COURSES.forEach(function (course) {
              if (
                course.cat === category &&
                dbCourseIds[course.id] !== undefined
              ) {
                $("<option>")
                  .val(course.id)
                  .text(course.name)
                  .appendTo($group);
              }
            });

            if ($group.children().length) {
              $sel.append($group);
            }
          });

          var pre = new URLSearchParams(location.search)
            .get("course");

          if (
            pre &&
            window.getCourse(pre) &&
            dbCourseIds[pre] !== undefined
          ) {
            $sel.val(pre);
          }

          coursesReady = true;
          progress();

          if (Object.keys(dbCourseIds).length !== 20) {
            console.warn(
              "Some courses could not be matched with Supabase course codes."
            );
          }
        })
        .catch(function (error) {
          console.error("Course loading error:", error);

          message(
            "Unable to load courses. Please refresh the page and try again.",
            "err"
          );
        });
    }

    var today = new Date().toISOString().split("T")[0];
    field("dob").max = today;

    $f.on("blur", "input, select, textarea", function () {
      if (this.name && this.type !== "checkbox") {
        show(this.name, check(this.name));
      }
    });

    $f.on("input change", "input, select, textarea", function () {
      if (this.name && $(this).hasClass("bad")) {
        show(this.name, check(this.name));
      }

      progress();
    });

    progress();
    loadCourses();

    // Submit registration
    $f.on("submit", function (e) {
      e.preventDefault();

      $("#formMsg").prop("hidden", true);

      if (!client) {
        return message(
          "Supabase is not configured. Please check config.js.",
          "err"
        );
      }

      if (!coursesReady) {
        return message(
          "Courses are still loading. Please wait and try again.",
          "err"
        );
      }

      var bad = req.filter(function (name) {
        var error = check(name);
        show(name, error);
        return !!error;
      });

      if (!field("agreed").checked) {
        bad.push("agreed");
      }

      if (bad.length) {
        if (bad[0] !== "agreed") {
          field(bad[0]).focus();
        }

        return message(
          bad[0] === "agreed"
            ? "Please accept the agreement to continue."
            : "Please correct the highlighted fields.",
          "err"
        );
      }

      var selectedCourse = window.getCourse(val("course_id"));

      if (
        !selectedCourse ||
        dbCourseIds[selectedCourse.id] === undefined
      ) {
        return message("Please select a valid course.", "err");
      }

      var payload = {
        full_name: val("full_name"),
        usn: val("usn").toUpperCase(),
        email: val("email").toLowerCase(),
        mobile: val("mobile"),
        date_of_birth: val("dob"),
        gender: val("gender"),
        department: val("department"),
        year_of_study: val("year_of_study"),
        semester: val("semester"),
        course_id: dbCourseIds[selectedCourse.id],
        course_mode: val("course_mode"),
        preferred_batch: val("preferred_batch"),
        previous_knowledge: val("previous_knowledge"),
        address: val("address"),
        district: val("district"),
        state: val("state"),
        guardian_name: val("guardian_name"),
        guardian_contact: val("guardian_contact"),
        agreement_accepted: true
      };

      loading(true);

      client
        .from("course_registrations")
        .insert(payload)
        .then(function (result) {
          if (result.error) {
            if (result.error.code === "23505") {
              throw {
                duplicate: true,
                message: "This USN or email is already registered for this course."
              };
            }

            throw result.error;
          }

          $f.hide();
          $(".progress").hide();
          $("#success").prop("hidden", false);

          $("html, body").animate({
            scrollTop: $("#success").offset().top - 100
          }, 300);
        })
        .catch(function (error) {
          console.error("Registration error:", error);

          if (error && error.duplicate) {
            message(error.message, "err");
          } else {
            message(
              "Registration failed. Please check your details and try again.",
              "err"
            );
          }
        })
        .then(function () {
          loading(false);
        });
    });
  });
})(jQuery);
