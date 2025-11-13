package com.example.library.domain;

public abstract class LibraryItem {
    protected final String id;
    private String title;
    private String author;

    protected LibraryItem(String id, String title, String author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }

    public String getId() { return id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getAuthor() { return author; }
    public void setAuthor(String author) { this.author = author; }

    public abstract String getType(); // Abstraction

    public String info() { // Polymorphism via override
        return String.format("[%s] %s by %s", getType(), title, author);
    }
}
