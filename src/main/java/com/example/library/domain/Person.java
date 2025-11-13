package com.example.library.domain;

// Parent class demonstrating inheritance; could hold common attributes for future types (e.g., Librarian)
public class Person {
    private final String id;
    private String name;

    public Person(String id, String name) {
        this.id = id;
        this.name = name;
    }

    public String getId() { return id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
}
