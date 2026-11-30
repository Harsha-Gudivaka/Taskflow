package com.taskflow.service;

import com.taskflow.model.Task;
import com.taskflow.repository.TaskRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

/**
 * WHY a Service layer: business rules live here, not in controllers (HTTP)
 * or repositories (storage). Keeps each layer small and easy to test.
 * WHY constructor injection: dependencies are explicit, final, and mockable in tests.
 */
@Service
public class TaskService {
    private final TaskRepository repo;

    public TaskService(TaskRepository repo) { this.repo = repo; }

    public List<Task> list() { return repo.findAll(); }

    public Task create(Task t) { return repo.save(new Task(null, t.title().trim(), false)); }

    public Task toggle(Long id) {
        Task t = repo.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));
        return repo.save(new Task(t.id(), t.title(), !t.done()));
    }

    public void delete(Long id) { repo.deleteById(id); }
}
