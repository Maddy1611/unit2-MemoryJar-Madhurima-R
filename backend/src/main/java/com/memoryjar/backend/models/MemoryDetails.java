package com.memoryjar.backend.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

import java.time.LocalDate;

@Entity
public class MemoryDetails {
    @Id
    @GeneratedValue
    private Long id;
    private String title;
    private String description;
    private LocalDate date;
    private String feeling;
    private String imageUrl;
    private String emotion;
    private Boolean idFavorite;
    public MemoryDetails() {

    }


}
