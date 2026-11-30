package com.taskflow.repository;

import com.taskflow.model.Task;
import org.springframework.stereotype.Repository;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

/**
 * WHY a Repository layer: it is the ONLY class that knows how data is stored.
 * Today it is an in-memory map; to move to MySQL/Postgres you swap this class
 * for a Spring Data JPA interface and nothing else changes.
 * WHY @Repository: registers it as a Spring bean so it can be injected.
 * WHY ConcurrentHashMap/AtomicLong: many HTTP requests run in parallel threads.
 */
@Repository
public class TaskRepository {
    private final Map<Long, Task> store = new ConcurrentHashMap<>();
    private final AtomicLong sequence = new AtomicLong();

    public List<Task> findAll() {
        return store.values().stream().sorted(Comparator.comparing(Task::id)).toList();
    }

    public Task save(Task t) {
        Long id = t.id() == null ? sequence.incrementAndGet() : t.id();
        Task saved = new Task(id, t.title(), t.done());
        store.put(id, saved);
        return saved;
    }

    public Optional<Task> findById(Long id) { return Optional.ofNullable(store.get(id)); }

    public void deleteById(Long id) { store.remove(id); }
}
