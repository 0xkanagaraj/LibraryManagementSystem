package com.example.library.domain;

public interface Borrowable {
    boolean borrowOne();
    void returnOne();
    int getAvailableCopies();
}
