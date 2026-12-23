package com.vikash.taskapi.project;

import com.vikash.taskapi.task.TaskItem;
import com.vikash.taskapi.task.TaskRequest;
import com.vikash.taskapi.task.TaskRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {
    private final ProjectRepository projects;
    private final TaskRepository tasks;

    public ProjectController(ProjectRepository projects, TaskRepository tasks) {
        this.projects = projects;
        this.tasks = tasks;
    }

    @GetMapping
    public List<Project> all() { return projects.findAll(); }

    @GetMapping("/{id}")
    public Project one(@PathVariable Long id) {
        return projects.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Project create(@Valid @RequestBody ProjectRequest request) {
        return projects.save(new Project(request.name(), request.description()));
    }

    @PutMapping("/{id}")
    public Project update(@PathVariable Long id, @Valid @RequestBody ProjectRequest request) {
        var project = projects.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        project.setName(request.name());
        project.setDescription(request.description());
        return projects.save(project);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        projects.deleteById(id);
    }

    @PostMapping("/{id}/tasks")
    @ResponseStatus(HttpStatus.CREATED)
    public TaskItem createTask(@PathVariable Long id, @Valid @RequestBody TaskRequest request) {
        var project = projects.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        var task = new TaskItem(request.title(), request.description(), project);
        project.getTasks().add(task);
        return tasks.save(task);
    }
}
