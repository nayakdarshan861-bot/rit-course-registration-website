
$(function () {
  "use strict";

  var client = window.sb || null;
  var rows = [];

  if (!client) {
    $("#adminGate").text("Supabase configuration is missing.").show();
    $("#loginMsg").text("Supabase configuration is missing.").show();
    return;
  }

  function esc(value) {
    return $("<div>").text(value == null ? "" : value).html();
  }

  function showMessage(message) {
    $("#loginMsg").text(message).prop("hidden", false);
  }

  function checkAdmin() {
    client.auth.getSession().then(function (result) {
      if (result.error) {
        $("#adminGate").text("Unable to verify your login.");
        return;
      }

      var session = result.data.session;

      if (!session) {
        window.location.href = "admin-login.html";
        return;
      }

      client.from("admin_users")
        .select("user_id")
        .eq("user_id", session.user.id)
        .maybeSingle()
        .then(function (adminResult) {
          if (adminResult.error || !adminResult.data) {
            $("#adminGate").text("You are not authorized to access this page.");
            client.auth.signOut();
            return;
          }

          if ($("#adminArea").length) {
            loadStudents();
          }
        });
    }).catch(function () {
      $("#adminGate").text("Unable to verify administrator access.");
    });
  }

  function loadStudents() {
    $("#adminGate").text("Loading student registrations...").show();

    client.from("course_registrations")
      .select("full_name,usn,department,semester,course_id,course_mode,registered_at,registration_status")
      .order("registered_at", { ascending: false })
      .then(function (result) {
        if (result.error) {
          $("#adminGate").text("Unable to load registrations. Check admin permissions.");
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

            $("#stuCourse").empty()
              .append('<option value="">All Courses</option>');

            (courseResult.data || []).forEach(function (c) {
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
      }).catch(function () {
        $("#adminGate").text("Connection error while loading registrations.");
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
        "<td>" + esc(date) + "</td>" +
        "<td>" + esc(x.registration_status) + "</td>" +
        "</tr>";
    }).join(""));
  }

  // Admin login
  $("#loginForm").on("submit", function (e) {
    e.preventDefault();

    var email = $(this).find('[name="email"]').val().trim();
    var password = $(this).find('[name="password"]').val();

    $("#loginBtn").prop("disabled", true);
    $("#loginMsg").prop("hidden", true);

    client.auth.signInWithPassword({
      email: email,
      password: password
    }).then(function (result) {
      if (result.error) {
        showMessage("Login failed. Check your email and password.");
        $("#loginBtn").prop("disabled", false);
        return;
      }

      var user = result.data.user;

      return client.from("admin_users")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle()
        .then(function (adminResult) {
          if (adminResult.error || !adminResult.data) {
            client.auth.signOut();
            showMessage("This account is not authorized as an administrator.");
            $("#loginBtn").prop("disabled", false);
            return;
          }

          window.location.href = "registered-students.html";
        });
    }).catch(function () {
      showMessage("Unable to log in. Please try again.");
      $("#loginBtn").prop("disabled", false);
    });
  });

  // Logout
  $("#logoutBtn, #logoutBtn2").on("click", function () {
    client.auth.signOut().then(function () {
      window.location.href = "admin-login.html";
    });
  });

  // Search and course filter
  $("#stuSearch").on("input", draw);
  $("#stuCourse").on("change", draw);

  if ($("#adminArea").length) {
    checkAdmin();
  }

  if ($("#loginForm").length) {
    client.auth.getSession().then(function (result) {
      if (result.data && result.data.session) {
        $("#logoutBtn2").prop("hidden", false);
      }
    });
  }
});
