const profile = window.PORTFOLIO_PROFILE || {};

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll("[data-profile]").forEach((element) => {
  const field = element.dataset.profile;
  if (field === "name") element.textContent = profile.name || "";
  if (field === "intro") element.textContent = profile.intro || "";
  if (field === "initials") {
    element.replaceChildren(document.createTextNode(profile.initials || ""), Object.assign(document.createElement("span"), { textContent: "." }));
  }
});

if (profile.name) {
  document.title = `${profile.name} | Java Developer`;
  document.querySelector('meta[name="description"]').content = `Portfolio of ${profile.name}, Java developer.`;
}

const codeName = document.querySelector(".code-card .green");
if (codeName && profile.name) codeName.textContent = `"${profile.name.split(" ")[0]}"`;

const contactLink = document.getElementById("contact-link");
if (profile.email) {
  contactLink.href = `mailto:${profile.email}`;
  contactLink.replaceChildren(document.createTextNode(profile.email), Object.assign(document.createElement("span"), { textContent: " ↗" }));
}

const socialLinks = document.getElementById("social-links");
["github", "linkedin"].forEach((network) => {
  if (!profile[network]) return;
  const link = document.createElement("a");
  link.href = profile[network];
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = network === "github" ? "GitHub" : "LinkedIn";
  link.setAttribute("aria-label", `${network} profile (opens in a new tab)`);
  socialLinks.append(link);
});

const skillsGrid = document.getElementById("skills-grid");
skillsGrid.replaceChildren();
(profile.skills || []).forEach((skill, index) => {
  const article = document.createElement("article");
  const number = document.createElement("span");
  const title = document.createElement("h3");
  const description = document.createElement("p");
  number.textContent = String(index + 1).padStart(2, "0");
  title.textContent = skill.name;
  description.textContent = skill.description;
  article.append(number, title, description);
  skillsGrid.append(article);
});

const projectsGrid = document.getElementById("projects-grid");
projectsGrid.replaceChildren();
(profile.projects || []).forEach((project, index) => {
  const article = document.createElement("article");
  article.className = "project-card";

  const number = document.createElement("div");
  number.className = "project-number";
  number.textContent = String(index + 1).padStart(2, "0");

  const content = document.createElement("div");
  const type = document.createElement("p");
  type.className = "project-type";
  type.textContent = project.type;
  const title = document.createElement("h3");
  title.textContent = project.title;
  const summary = document.createElement("p");
  summary.textContent = project.summary;

  const tags = document.createElement("div");
  tags.className = "tags";
  project.technologies.forEach((technology) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.tech = technology;
    button.textContent = technology;
    tags.append(button);
  });

  const details = document.createElement("button");
  details.type = "button";
  details.className = "project-button";
  details.dataset.title = project.title;
  details.dataset.description = project.description;
  details.dataset.tech = project.technologies.join(" · ");
  details.textContent = "View details ↗";

  content.append(type, title, summary, tags, details);
  article.append(number, content);
  projectsGrid.append(article);
});

const projectDialog = document.getElementById("project-dialog");
const dialogTitle = document.getElementById("dialog-title");
const dialogDescription = document.getElementById("dialog-description");
const dialogTech = document.getElementById("dialog-tech");

projectsGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".project-button");
  if (!button) return;
  dialogTitle.textContent = button.dataset.title;
  dialogDescription.textContent = button.dataset.description;
  dialogTech.textContent = button.dataset.tech;
  projectDialog.showModal();
});

document.querySelector(".dialog-close").addEventListener("click", () => projectDialog.close());
projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) projectDialog.close();
});

const techDialog = document.getElementById("tech-dialog");
const techDialogTitle = document.getElementById("tech-dialog-title");
const techDialogCode = document.getElementById("tech-dialog-code");
const copyCodeButton = document.getElementById("copy-code-button");
const technologyCode = {
  "Java": `public record Task(Long id, String title, String status) {
    public boolean isCompleted() {
        return "DONE".equals(status);
    }
}`,
  "Spring": `@Component
public class TaskService {
    public String welcome() {
        return "Task management service is ready";
    }
}`,
  "Spring Boot": `@RestController
@RequestMapping("/api/tasks")
public class TaskController {
    @GetMapping
    public List<Task> all() {
        return taskRepository.findAll();
    }
}`,
  "PostgreSQL": `CREATE TABLE tasks (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'TODO'
);

INSERT INTO tasks (title)
VALUES ('Create README');`,
  "Spring MVC": `@Controller
@RequestMapping("/tasks")
public class TaskViewController {
    @GetMapping
    public String tasks(Model model) {
        model.addAttribute("tasks", taskRepository.findAll());
        return "tasks";
    }
}`,
  "MySQL": `CREATE TABLE tasks (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  status VARCHAR(20) DEFAULT 'TODO'
);

INSERT INTO tasks (title) VALUES ('Create README');`,
  "Thymeleaf": `<table>
  <tr th:each="task : \${tasks}">
    <td th:text="\${task.title}"></td>
    <td th:text="\${task.status}"></td>
  </tr>
</table>`,
  "REST": `GET    /api/tasks
POST   /api/tasks
PATCH  /api/tasks/{id}/status
DELETE /api/tasks/{id}

GET /api/tasks/1
Accept: application/json`,
  "Docker": `FROM eclipse-temurin:17-jre
WORKDIR /app
COPY target/task-management-api.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]`,
  "JUnit": `@Test
void taskIsCompleted() {
    var task = new Task(1L, "Write tests", "DONE");
    assertTrue(task.isCompleted());
}`
};

projectsGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".tags button");
  if (!button) return;
  const technology = button.dataset.tech;
  techDialogTitle.textContent = technology;
  techDialogCode.textContent = technologyCode[technology] || `// Example code for ${technology}\n// Replace this with project-specific implementation.`;
  techDialog.showModal();
});

copyCodeButton.addEventListener("click", async () => {
  await navigator.clipboard.writeText(techDialogCode.textContent);
  copyCodeButton.textContent = "Copied!";
  setTimeout(() => { copyCodeButton.textContent = "Copy code"; }, 1500);
});

document.querySelector(".tech-dialog-close").addEventListener("click", () => techDialog.close());
techDialog.addEventListener("click", (event) => {
  if (event.target === techDialog) techDialog.close();
});
