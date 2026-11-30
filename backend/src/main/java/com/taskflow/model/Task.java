package com.taskflow.model;

import jakarta.validation.constraints.NotBlank;

/**
 * WHY a record: the model is just data. Records are immutable, give us
 * constructor/getters/equals/toString for free, and serialize to JSON
 * automatically. Immutability also makes it thread-safe.
 * WHY @NotBlank: validation lives on the model so every endpoint reuses it.
 */
public record Task(Long id, @NotBlank(message = "Title is required") String title, boolean done) {}
