package com.vikash.taskapi.project;

import jakarta.validation.constraints.NotBlank;

public record ProjectRequest(@NotBlank String name, String description) {}
