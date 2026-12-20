
$(function () {
  if (!window.sb) {
    $("#adminGate").text("Supabase configuration is missing.");
    return;
  }

  var rows = [];

  function esc(value) {
    return $("<div>").text(value == null ? "" : value).html();
  }

  function loadStudents() {
    $("#adminGate").text("Loading student registrations...");

    sb.from("course_registrations")
      .select("full_name,usn,department,semester,course_id,course_mode,registered_at,registration_status")
      .order("registered_at", { ascending: false })
      .then(function (result) {
        if (result.error) {
          $("#adminGate").text("Error: " + result.error.message);
          return;
        }

        rows = result.data || [];

        sb.from("courses")
          .select("id,course_name")
          .then(function (courseResult) {
            if (courseResult.error) {
              $("#adminGate").text("Course error: " + courseResult.error.message);
              return;
            }

            var courses = {};
            $("#stuCourse").empty()
              .append('<option value="">All Courses</option>');

            courseResult.data.forEach(function (c) {
              courses[c.id] = c.course_name;

              $("#stuCourse").append(
                $("<option>").val(c.id).text(c.course_name)
              );
            });

            rows.forEach(function (r) {
              r.course_name = courses[r.course_id] || "Unknown";
            });

            $("#adminGate").hide();
            $("#adminArea").prop("hidden", false);
            draw();
          });
      });
  }

  function draw() {
    var q = ($("#stuSearch").val() || "").toLowerCase();
    var cf = $("#stuCourse").val();

    var list = rows.filter(function (x) {
      return (!cf || String(x.course_id) === cf) &&
        (
          (x.full_name || "").toLowerCase().includes(q) ||
          (x.usn || "").toLowerCase().includes(q) ||
          (x.course_name || "").toLowerCase().includes(q)
        );
    });

    $("#stuCount").text(list.length + " of " + rows.length + " registrations");
    $("#noStu").prop("hidden", list.length > 0);

    $("#stuBody").html(list.map(function (x, i) {
      var date = x.registered_at
        ? new Date(x.registered_at).toLocaleDateString("en-IN")
        : "-";

      return "<tr>" +
        "<td>" + (i + 1) + "</td>" +
        "<td>" + esc(x.full_name) + "</td>" +
        "<td>" + esc(x.usn) + "</td>" +
        "<td>" + esc(x.department) + "</td>" +
        "<td>" + esc(x.semester) + "</td>" +
        "<td>" + esc(x.course_name) + "</td>" +
        "<td>" + esc(x.course_mode) + "</td>" +
        "<td>" + date + "</td>" +
        "<td>" + esc(x.registration_status) + "</td>" +
        "</tr>";
    }).join(""));
  }

  $("#stuSearch").on("input", draw);
  $("#stuCourse").on("change", draw);

  loadStudents();
});
