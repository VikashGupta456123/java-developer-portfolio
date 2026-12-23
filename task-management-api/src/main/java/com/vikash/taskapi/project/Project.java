package com.vikash.taskapi.project;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import com.vikash.taskapi.task.TaskItem;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
public class Project {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String description;

    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonManagedReference
    private List<TaskItem> tasks = new ArrayList<>();

    public Project() {}
    public Project(String name, String description) { this.name = name; this.description = description; }
    public Long getId() { return id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public List<TaskItem> getTasks() { return tasks; }
}
