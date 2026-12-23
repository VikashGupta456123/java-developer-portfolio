const authorization = sessionStorage.getItem("demoAuthorization");
const username = sessionStorage.getItem("demoUsername");

if (!authorization || !username) {
  window.location.href = "login.html";
}

document.getElementById("username").textContent = username;

document.getElementById("logout").addEventListener("click", () => {
  sessionStorage.clear();
  window.location.href = "login.html";
});

fetch("/api/projects", { headers: { Authorization: authorization } })
  .then((response) => {
    if (!response.ok) throw new Error("API request failed");
    return response.json();
  })
  .then((projects) => {
    const container = document.getElementById("projects");
    if (!projects.length) {
      container.textContent = "No projects available.";
      return;
    }

    container.replaceChildren();
    projects.forEach((project) => {
      const card = document.createElement("article");
      const title = document.createElement("h3");
      const description = document.createElement("p");
      title.textContent = project.name;
      description.textContent = project.description || "No description";
      card.append(title, description);

      if (project.tasks && project.tasks.length) {
        const taskList = document.createElement("ul");
        project.tasks.forEach((task) => {
          const item = document.createElement("li");
          item.textContent = `${task.title} — ${task.status}`;
          taskList.append(item);
        });
        card.append(taskList);
      }
      container.append(card);
    });
  })
  .catch(() => {
    document.getElementById("projects").textContent = "Projects could not be loaded.";
  });
