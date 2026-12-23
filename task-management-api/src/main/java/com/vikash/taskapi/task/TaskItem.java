package com.vikash.taskapi.task;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.vikash.taskapi.project.Project;
import jakarta.persistence.*;

@Entity
public class TaskItem {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    private String description;

    @Enumerated(EnumType.STRING)
    private TaskStatus status = TaskStatus.TODO;

    @ManyToOne(optional = false)
    @JoinColumn(name = "project_id")
    @JsonBackReference
    private Project project;

    public TaskItem() {}
    public TaskItem(String title, String description, Project project) {
        this.title = title;
        this.description = description;
        this.project = project;
    }
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public TaskStatus getStatus() { return status; }
    public void setStatus(TaskStatus status) { this.status = status; }
    public Project getProject() { return project; }
}
