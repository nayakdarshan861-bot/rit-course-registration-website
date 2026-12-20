
$(function () {
  "use strict";

  var client = window.sb || null;
  var rows = [];

  function esc(value) {
    return $("<div>").text(value == null ? "" : value).html();
  }

  function loadStudents() {
    if (!client) {
      $("#adminGate").text("Supabase connection failed. Check config.js.");
      return;
    }

    $("#adminGate").text("Loading registered students...").show();

    client.from("course_registrations")
      .select("full_name,usn,department,semester,course_id,course_mode,registered_at,registration_status")
      .order("registered_at", { ascending: false })
      .then(function (result) {
        if (result.error) {
          $("#adminGate").text("Unable to load students. Check Supabase permissions.");
          return;
        }

        rows = result.data || [];

        return client.from("courses")
          .select("id,course_name")
          .then(function (courseResult) {
            if (courseResult.error) {
              $("#adminGate").text("Unable to load course names.");
              return;
            }

            var courses = {};

            (courseResult.data || []).forEach(function (course) {
              courses[course.id] = course.course_name;
            });

            rows.forEach(function (student) {
              student.course_name =
                courses[student.course_id] || "Unknown";
            });

            $("#stuCourse").empty()
              .append('<option value="">All Courses</option>');

            Object.keys(courses).forEach(function (id) {
              $("#stuCourse").append(
                $("<option>").val(id).text(courses[id])
              );
            });

            $("#adminGate").hide();
            $("#adminArea").prop("hidden", false);

            drawStudents();
          });
      })
      .catch(function () {
        $("#adminGate").text("Connection error. Please try again.");
      });
  }

  function drawStudents() {
    var search = ($("#stuSearch").val() || "").toLowerCase();
    var selectedCourse = $("#stuCourse").val();

    var filtered = rows.filter(function (student) {
      var matchesCourse =
        !selectedCourse ||
        String(student.course_id) === selectedCourse;

      var matchesSearch =
        (student.full_name || "").toLowerCase().includes(search) ||
        (student.usn || "").toLowerCase().includes(search) ||
        (student.course_name || "").toLowerCase().includes(search);

      return matchesCourse && matchesSearch;
    });

    $("#stuCount").text(
      filtered.length + " of " + rows.length + " registrations"
    );

    $("#noStu").prop("hidden", filtered.length !== 0);

    $("#stuBody").html(filtered.map(function (student, index) {
      var date = student.registered_at
        ? new Date(student.registered_at).toLocaleDateString("en-IN")
        : "-";

      return "<tr>" +
        "<td>" + (index + 1) + "</td>" +
        "<td>" + esc(student.full_name) + "</td>" +
        "<td>" + esc(student.usn) + "</td>" +
        "<td>" + esc(student.department) + "</td>" +
        "<td>" + esc(student.semester) + "</td>" +
        "<td>" + esc(student.course_name) + "</td>" +
        "<td>" + esc(student.course_mode) + "</td>" +
        "<td>" + esc(date) + "</td>" +
        "<td>" + esc(student.registration_status) + "</td>" +
        "</tr>";
    }).join(""));
  }

  $("#stuSearch").on("input", drawStudents);
  $("#stuCourse").on("change", drawStudents);

  if ($("#adminArea").length) {
    loadStudents();
  }
});
