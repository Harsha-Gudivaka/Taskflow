package com.taskflow.controller;

import com.taskflow.model.Task;
import com.taskflow.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

/**
 * WHY a Controller: it is the HTTP boundary. It maps URLs/verbs to service calls
 * and returns JSON; no business logic here.
 * WHY @RestController: every return value is written as JSON (no HTML views).
 * WHY @CrossOrigin: lets the React dev server (port 5173) call this API (8080)
 * from the browser. In production, restrict this to your real domain.
 */
@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "http://localhost:5173")
public class TaskController {
    private final TaskService service;

    public TaskController(TaskService service) { this.service = service; }

    @GetMapping                       // GET /api/tasks
    public List<Task> list() { return service.list(); }

    @PostMapping                      // POST /api/tasks  {"title":"..."}
    @ResponseStatus(HttpStatus.CREATED)
    public Task create(@Valid @RequestBody Task task) { return service.create(task); }

    @PutMapping("/{id}/toggle")       // PUT /api/tasks/1/toggle
    public Task toggle(@PathVariable Long id) { return service.toggle(id); }

    @DeleteMapping("/{id}")           // DELETE /api/tasks/1
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { service.delete(id); }
}
