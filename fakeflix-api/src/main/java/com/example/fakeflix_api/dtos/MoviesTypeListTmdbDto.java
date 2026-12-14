package com.example.fakeflix_api.dtos;

import java.util.List;

public record MoviesTypeListTmdbDto(List<Genres> genres) {
    public record Genres(
            int id,
            String name) {
    }
}