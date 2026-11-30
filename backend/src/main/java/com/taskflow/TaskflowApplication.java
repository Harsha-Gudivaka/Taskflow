package com.taskflow;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * WHY @SpringBootApplication: one annotation enables auto-configuration,
 * component scanning (finds our @RestController/@Service/@Repository classes)
 * and config. Run this class to start the server on port 8080.
 */
@SpringBootApplication
public class TaskflowApplication {
    public static void main(String[] args) {
        SpringApplication.run(TaskflowApplication.class, args);
    }
}
