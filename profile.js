window.PORTFOLIO_PROFILE = {
  name: "Vikash Gupta",
  initials: "VG",
  email: "agrahariv753@gmail.com",
  intro: "I am Vikash Gupta, a Java developer focused on creating scalable backend systems and practical web applications.",
  github: "",
  linkedin: "",
  skills: [
    { name: "Java", description: "Core Java, OOP, collections, concurrency, and JVM fundamentals." },
    { name: "Spring", description: "Spring Boot, REST APIs, Security, Data JPA, and microservices." },
    { name: "Databases", description: "MySQL, PostgreSQL, SQL, indexing, and database design." },
    { name: "Tools", description: "Git, Maven, Docker, Postman, Linux, and CI/CD workflows." }
  ],
  projects: [
    {
      type: "Backend Application",
      title: "Task Management API",
      summary: "A secure REST API for managing projects and tasks, with role-based access and real-time status updates.",
      description: "A secure REST API for managing projects and tasks. Includes authentication, role-based access, project and task CRUD operations, status updates, and PostgreSQL persistence.",
      technologies: ["Java", "Spring Boot", "PostgreSQL"]
    },
    {
      type: "Full Stack Application",
      title: "Library Management System",
      summary: "A complete system for catalog management, member accounts, issue tracking, and overdue reports.",
      description: "A complete library system for managing book catalogs, member accounts, issue and return records, reservations, and overdue reports.",
      technologies: ["Spring MVC", "MySQL", "Thymeleaf"]
    },
    {
      type: "Microservice",
      title: "Inventory Service",
      summary: "An inventory microservice featuring stock alerts, audit logs, Docker deployment, and API documentation.",
      description: "An inventory microservice for tracking stock levels, recording audit logs, generating low-stock alerts, and exposing documented REST APIs.",
      technologies: ["REST", "Docker", "JUnit"]
    }
  ]
};
