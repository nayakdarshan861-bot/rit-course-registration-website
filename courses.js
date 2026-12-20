
window.CATEGORIES = [
  "Programming Languages",
  "Web & Software Development",
  "AI & Data",
  "CS & Emerging Technologies"
];

window.COURSES = [
  {
    id: "c-programming",
    name: "C Programming",
    cat: "Programming Languages",
    level: "Beginner",
    duration: "6 Weeks",
    short: "Learn the foundation of programming: syntax, control flow, arrays, pointers and file handling.",
    skills: ["Problem solving", "Pointers", "Memory handling"],
    syllabus: ["Data types and operators", "Control statements and loops", "Functions and recursion", "Arrays and strings", "Pointers, structures and file handling"],
    outcomes: ["Write structured C programs", "Use pointers confidently", "Debug and test code"],
    eligibility: "Any 1st/2nd year student; no coding experience needed"
  },
  {
    id: "cpp-programming",
    name: "C++ Programming",
    cat: "Programming Languages",
    level: "Intermediate",
    duration: "8 Weeks",
    short: "Object-oriented programming in C++ with classes, inheritance, templates and the STL.",
    skills: ["OOP", "STL", "Templates"],
    syllabus: ["Basics and I/O", "Classes and objects", "Inheritance and polymorphism", "Templates and STL containers", "Exception and file handling"],
    outcomes: ["Design object-oriented programs", "Use STL effectively", "Solve competitive problems"],
    eligibility: "Basic knowledge of C programming"
  },
  {
    id: "python-programming",
    name: "Python Programming",
    cat: "Programming Languages",
    level: "Beginner",
    duration: "8 Weeks",
    short: "Start coding with Python: data structures, functions, modules, file handling and automation scripts.",
    skills: ["Python syntax", "Automation", "Data structures"],
    syllabus: ["Syntax and variables", "Lists, tuples, dicts and sets", "Functions and modules", "File handling and exceptions", "OOP and mini project"],
    outcomes: ["Write clean Python scripts", "Automate everyday tasks", "Build a small console project"],
    eligibility: "Open to all students"
  },
  {
    id: "java-programming",
    name: "Java Programming",
    cat: "Programming Languages",
    level: "Intermediate",
    duration: "10 Weeks",
    short: "Core Java with OOP principles, collections, multithreading and JDBC for database access.",
    skills: ["OOP", "Collections", "Multithreading", "JDBC"],
    syllabus: ["Java basics and OOP", "Packages and interfaces", "Collections framework", "Exceptions and multithreading", "JDBC and mini project"],
    outcomes: ["Build object-oriented Java applications", "Use collections and threads", "Connect Java to databases"],
    eligibility: "Basic programming knowledge"
  },
  {
    id: "javascript-programming",
    name: "JavaScript Programming",
    cat: "Programming Languages",
    level: "Beginner",
    duration: "6 Weeks",
    short: "Learn modern JavaScript (ES6+), DOM manipulation, events, async code and working with APIs.",
    skills: ["ES6+", "DOM", "Async/Await", "APIs"],
    syllabus: ["Variables and functions", "Arrays, objects and ES6", "DOM and events", "Promises and async/await", "Fetch API and project"],
    outcomes: ["Make web pages interactive", "Consume REST APIs", "Write modern JavaScript"],
    eligibility: "Basic HTML knowledge recommended"
  },
  {
    id: "html-css-web-development",
    name: "HTML & CSS Web Development",
    cat: "Web & Software Development",
    level: "Beginner",
    duration: "5 Weeks",
    short: "Design responsive, good-looking web pages with semantic HTML5, Flexbox, Grid and CSS animations.",
    skills: ["HTML5", "CSS3", "Flexbox", "Responsive design"],
    syllabus: ["HTML5 structure and forms", "CSS selectors and box model", "Flexbox and Grid", "Responsive design and media queries", "Animations and a portfolio page"],
    outcomes: ["Build responsive websites", "Style pages professionally", "Publish a site on GitHub Pages"],
    eligibility: "Open to all students"
  },
  {
    id: "full-stack-web-development",
    name: "Full Stack Web Development",
    cat: "Web & Software Development",
    level: "Advanced",
    duration: "16 Weeks",
    short: "End-to-end web development: front-end, Node.js back-end, REST APIs, databases and deployment.",
    skills: ["Frontend", "Node.js", "REST APIs", "Deployment"],
    syllabus: ["HTML, CSS and JavaScript", "Node.js and Express", "REST API design", "Database integration", "Authentication and deployment"],
    outcomes: ["Build complete web applications", "Design and secure APIs", "Deploy apps to the cloud"],
    eligibility: "Knowledge of HTML, CSS and JavaScript"
  },
  {
    id: "react-js-development",
    name: "React JS Development",
    cat: "Web & Software Development",
    level: "Intermediate",
    duration: "8 Weeks",
    short: "Create fast single-page applications with React components, hooks, routing and state management.",
    skills: ["Components", "Hooks", "Routing", "State management"],
    syllabus: ["JSX and components", "Props and state", "Hooks (useEffect, useContext)", "React Router", "API integration and project"],
    outcomes: ["Build SPAs with React", "Manage state effectively", "Structure scalable front-ends"],
    eligibility: "Good knowledge of JavaScript"
  },
  {
    id: "php-and-mysql",
    name: "PHP and MySQL",
    cat: "Web & Software Development",
    level: "Intermediate",
    duration: "8 Weeks",
    short: "Server-side scripting with PHP and MySQL: forms, sessions, CRUD operations and secure login systems.",
    skills: ["PHP", "MySQL", "CRUD", "Sessions"],
    syllabus: ["PHP syntax and forms", "MySQL queries", "CRUD applications", "Sessions and authentication", "Security basics and project"],
    outcomes: ["Build dynamic database-driven sites", "Implement login systems", "Prevent common vulnerabilities"],
    eligibility: "Basic HTML knowledge"
  },
  {
    id: "software-engineering",
    name: "Software Engineering",
    cat: "Web & Software Development",
    level: "Intermediate",
    duration: "6 Weeks",
    short: "Understand how real software is built: SDLC, requirements, UML design, Agile, Git and testing.",
    skills: ["SDLC", "UML", "Agile", "Git", "Testing"],
    syllabus: ["SDLC models", "Requirements and UML diagrams", "Agile and Scrum", "Version control with Git", "Testing and quality assurance"],
    outcomes: ["Plan and document projects", "Work in Agile teams", "Write test cases"],
    eligibility: "Open to all engineering students"
  },
  {
    id: "artificial-intelligence",
    name: "Artificial Intelligence",
    cat: "AI & Data",
    level: "Intermediate",
    duration: "10 Weeks",
    short: "Foundations of AI: search algorithms, knowledge representation, reasoning, NLP and intelligent agents.",
    skills: ["Search algorithms", "Reasoning", "NLP basics"],
    syllabus: ["Intelligent agents", "Search strategies", "Knowledge and reasoning", "Natural language processing intro", "AI applications and mini project"],
    outcomes: ["Explain core AI concepts", "Implement search algorithms", "Apply AI to simple problems"],
    eligibility: "Python basics and mathematics fundamentals"
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    cat: "AI & Data",
    level: "Advanced",
    duration: "12 Weeks",
    short: "Build predictive models with regression, classification, clustering and neural networks using scikit-learn.",
    skills: ["scikit-learn", "Model evaluation", "Neural networks"],
    syllabus: ["Data preprocessing", "Regression and classification", "Clustering", "Neural networks basics", "Model evaluation and project"],
    outcomes: ["Train and tune ML models", "Evaluate model performance", "Complete an end-to-end ML project"],
    eligibility: "Python, statistics and linear algebra basics"
  },
  {
    id: "data-science",
    name: "Data Science",
    cat: "AI & Data",
    level: "Intermediate",
    duration: "12 Weeks",
    short: "Turn raw data into insight with Python, NumPy, Pandas, statistics and visualization.",
    skills: ["NumPy", "Pandas", "Statistics", "Visualization"],
    syllabus: ["Python for data", "NumPy and Pandas", "Statistics and probability", "Data visualization", "Capstone case study"],
    outcomes: ["Clean and analyse datasets", "Visualize findings clearly", "Draw data-driven conclusions"],
    eligibility: "Basic Python knowledge"
  },
  {
    id: "data-analytics",
    name: "Data Analytics",
    cat: "AI & Data",
    level: "Beginner",
    duration: "6 Weeks",
    short: "Practical analytics with Excel, SQL and Power BI to build reports and business dashboards.",
    skills: ["Excel", "SQL", "Power BI", "Dashboards"],
    syllabus: ["Excel for analysis", "SQL queries", "Data cleaning", "Power BI dashboards", "Reporting project"],
    outcomes: ["Build interactive dashboards", "Query data with SQL", "Present insights to stakeholders"],
    eligibility: "Open to all students"
  },
  {
    id: "generative-ai-prompt-engineering",
    name: "Generative AI and Prompt Engineering",
    cat: "AI & Data",
    level: "Beginner",
    duration: "4 Weeks",
    short: "Learn how large language models work and how to write effective prompts and build simple AI apps.",
    skills: ["Prompt design", "LLM APIs", "AI tools", "Responsible AI"],
    syllabus: ["How LLMs work", "Prompt patterns and techniques", "Using AI tools productively", "Calling LLM APIs", "Responsible and ethical AI"],
    outcomes: ["Write effective prompts", "Build a simple AI-powered app", "Use AI responsibly"],
    eligibility: "Open to all students"
  },
  {
    id: "dbms",
    name: "Database Management System (DBMS)",
    cat: "CS & Emerging Technologies",
    level: "Intermediate",
    duration: "8 Weeks",
    short: "Design and manage databases using ER modelling, normalization, SQL, transactions and indexing.",
    skills: ["ER modelling", "SQL", "Normalization", "Transactions"],
    syllabus: ["ER and relational models", "SQL DDL and DML", "Normalization", "Transactions and concurrency", "Indexing and mini project"],
    outcomes: ["Design normalized databases", "Write complex SQL queries", "Understand transaction control"],
    eligibility: "Basic programming knowledge"
  },
  {
    id: "cyber-security",
    name: "Cyber Security",
    cat: "CS & Emerging Technologies",
    level: "Advanced",
    duration: "12 Weeks",
    short: "Learn to defend systems: cryptography, network security, ethical hacking basics and incident response.",
    skills: ["Cryptography", "Network security", "Ethical hacking"],
    syllabus: ["Security fundamentals", "Cryptography", "Network security", "Web application vulnerabilities", "Ethical hacking labs and incident response"],
    outcomes: ["Identify common vulnerabilities", "Apply encryption techniques", "Follow secure practices"],
    eligibility: "Knowledge of networking basics"
  },
  {
    id: "cloud-computing",
    name: "Cloud Computing",
    cat: "CS & Emerging Technologies",
    level: "Intermediate",
    duration: "8 Weeks",
    short: "Understand cloud models and deploy applications using virtual machines, storage, containers and serverless.",
    skills: ["AWS basics", "Virtualization", "Docker", "Serverless"],
    syllabus: ["Cloud concepts and models", "Virtualization", "Storage and networking", "Containers with Docker", "Serverless and deployment"],
    outcomes: ["Deploy apps on the cloud", "Use containers", "Compare IaaS, PaaS and SaaS"],
    eligibility: "Basic networking and OS knowledge"
  },
  {
    id: "internet-of-things",
    name: "Internet of Things (IoT)",
    cat: "CS & Emerging Technologies",
    level: "Intermediate",
    duration: "8 Weeks",
    short: "Connect sensors and devices using Arduino, ESP32 and MQTT, and send data to cloud dashboards.",
    skills: ["Arduino", "ESP32", "Sensors", "MQTT"],
    syllabus: ["IoT architecture", "Sensors and actuators", "Arduino and ESP32", "MQTT and communication", "Cloud dashboard project"],
    outcomes: ["Build connected devices", "Collect and visualize sensor data", "Prototype a smart system"],
    eligibility: "Basic electronics or programming interest"
  },
  {
    id: "android-app-development",
    name: "Android App Development",
    cat: "CS & Emerging Technologies",
    level: "Intermediate",
    duration: "10 Weeks",
    short: "Create Android apps with Kotlin, layouts, activities, Room database and Firebase integration.",
    skills: ["Kotlin", "UI layouts", "Room DB", "Firebase"],
    syllabus: ["Kotlin basics", "Activities and layouts", "RecyclerView and navigation", "Room database", "Firebase and publishing"],
    outcomes: ["Build functional Android apps", "Store data locally and online", "Prepare apps for release"],
    eligibility: "Basic programming knowledge"
  }
];

(function ($) {
  function esc(value) {
    return $("<div>").text(value == null ? "" : value).html();
  }

  function card(c) {
    return '<article class="card">' +
      '<div class="imgw"><img loading="lazy" src="' + esc(c.id) + '.svg" alt="' + esc(c.name) + ' course"></div>' +
      '<div class="cb">' +
      '<span class="cat">' + esc(c.cat) + '</span>' +
      '<h3>' + esc(c.name) + '</h3>' +
      '<p>' + esc(c.short) + '</p>' +
      '<div class="meta"><span class="pill">' + esc(c.duration) + '</span><span class="pill ' + esc(c.level) + '">' + esc(c.level) + '</span></div>' +
      '<div class="skills"><b>Skills:</b> ' + esc(c.skills.join(", ")) + '</div>' +
      '<div class="cbtn">' +
      '<a class="btn out" href="course-details.html?id=' + encodeURIComponent(c.id) + '">View Details</a>' +
      '<a class="btn gold-b" href="registration.html?course=' + encodeURIComponent(c.id) + '">Register Now</a>' +
      '</div></div></article>';
  }

  window.getCourse = function (id) {
    return COURSES.find(function (c) {
      return c.id === id;
    });
  };

  $(function () {
    $("#statCourses").text(COURSES.length);

    var featured = [
      "python-programming",
      "full-stack-web-development",
      "machine-learning",
      "cyber-security",
      "generative-ai-prompt-engineering",
      "cloud-computing"
    ];

    $("#featured").html(
      featured.map(function (id) {
        return card(getCourse(id));
      }).join("")
    );

    var $grid = $("#courseGrid");

    if ($grid.length) {
      var category = "All";
      var query = "";

      $("#catFilters").html(
        ["All"].concat(CATEGORIES).map(function (c) {
          return '<button type="button" data-c="' + esc(c) + '" class="' +
            (c === "All" ? "on" : "") + '">' + esc(c) + '</button>';
        }).join("")
      );

      function renderCourses() {
        var list = COURSES.filter(function (c) {
          return (category === "All" || c.cat === category) &&
            c.name.toLowerCase().includes(query);
        });

        $grid.html(list.map(card).join(""));
        $("#noCourses").prop("hidden", list.length > 0);
        $("#courseCount").text(
          "Showing " + list.length + " of " + COURSES.length + " courses"
        );
      }

      $("#catFilters").on("click", "button", function () {
        category = $(this).data("c");
        $("#catFilters button").removeClass("on");
        $(this).addClass("on");
        renderCourses();
      });

      $("#courseSearch").on("input", function () {
        query = $.trim(this.value).toLowerCase();
        renderCourses();
      });

      renderCourses();
    }

    var $detail = $("#detail");

    if ($detail.length) {
      var course = getCourse(
        new URLSearchParams(location.search).get("id")
      );

      if (!course) {
        $detail.html(
          '<p class="empty">Course not found. <a href="courses.html">Browse all courses</a></p>'
        );
        return;
      }

      document.title = course.name + " | RIT Hassan";
      $("#dTitle").text(course.name);
      $("#dMeta").text(course.cat);

      function listItems(items) {
        return "<ul>" + items.map(function (item) {
          return "<li>" + esc(item) + "</li>";
        }).join("") + "</ul>";
      }

      $detail.html(
        '<div class="detail">' +
        '<div>' +
        '<img src="' + esc(course.id) + '.svg" alt="' + esc(course.name) + '">' +
        '<div class="info">' +
        '<div><small>Duration</small>' + esc(course.duration) + '</div>' +
        '<div><small>Level</small>' + esc(course.level) + '</div>' +
        '<div><small>Eligibility</small>' + esc(course.eligibility) + '</div>' +
        '<div><small>Category</small>' + esc(course.cat) + '</div>' +
        '</div>' +
        '<a class="btn gold-b" href="registration.html?course=' + encodeURIComponent(course.id) + '">Register Now</a> ' +
        '<a class="btn out" href="courses.html">All Courses</a>' +
        '</div>' +
        '<div>' +
        '<h2>Course Description</h2><p>' + esc(course.short) + '</p>' +
        '<h2>Syllabus</h2>' + listItems(course.syllabus) +
        '<h2>Learning Outcomes</h2>' + listItems(course.outcomes) +
        '<h2>Skills You Will Learn</h2>' +
        '<div class="meta">' + course.skills.map(function (skill) {
          return '<span class="pill">' + esc(skill) + '</span>';
        }).join("") + '</div>' +
        '</div></div>'
      );
    }
  });
})(jQuery);
