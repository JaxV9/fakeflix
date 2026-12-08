package com.example.fakeflix_api.controllers;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.fakeflix_api.dtos.MoviesSumTmdbListDto;
import com.example.fakeflix_api.services.MovieService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;

@RestController
@RequestMapping("/api/movies")
public class MovieController {

    private final MovieService movieService;

    public MovieController(MovieService movieService) {
        this.movieService = movieService;
    }

    @GetMapping("/trend/week/{width}/{lang}")
    public MoviesSumTmdbListDto getWeekTrendingMovies(
            @PathVariable String width,
            @PathVariable String lang) {
        return movieService.getWeekTrendingMovies(width, lang);
    }

}
