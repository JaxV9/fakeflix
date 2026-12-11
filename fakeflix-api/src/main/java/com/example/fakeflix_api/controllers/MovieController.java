package com.example.fakeflix_api.controllers;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.fakeflix_api.dtos.ImageWidth;
import com.example.fakeflix_api.dtos.Lang;
import com.example.fakeflix_api.dtos.MoviesSumListDto;
import com.example.fakeflix_api.dtos.MoviesSumTmdbListDto;
import com.example.fakeflix_api.dtos.Period;
import com.example.fakeflix_api.services.MovieService;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequestMapping("/api/movies")
public class MovieController {

    private final MovieService movieService;

    public MovieController(MovieService movieService) {
        this.movieService = movieService;
    }

    @GetMapping("/trend/{period}/{lang}")
    public MoviesSumListDto getWeekTrendingMovies(
            @PathVariable Period period,
            @PathVariable Lang lang) {
        return movieService.getWeekTrendingMovies(period, lang);
    }

}
