package com.example.fakeflix_api.controllers;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.fakeflix_api.dtos.Lang;
import com.example.fakeflix_api.dtos.MovieDetailsTmdbDto;
import com.example.fakeflix_api.dtos.MoviesAndTvSumListDto;
import com.example.fakeflix_api.dtos.MoviesTypeListTmdbDto;
import com.example.fakeflix_api.dtos.Period;
import com.example.fakeflix_api.services.MovieService;
import com.example.fakeflix_api.services.TvService;

import java.util.List;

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
    public MoviesAndTvSumListDto getWeekTrendingMovies(
            @PathVariable Period period,
            @PathVariable Lang lang) {
        return movieService.getWeekTrendingMovies(period, lang);
    }

    @GetMapping("/types/{lang}")
    public List<MoviesTypeListTmdbDto.Genres> getMoviesType(@PathVariable Lang lang) {
        return movieService.getMoviesType(lang);
    }

    @GetMapping("/movie/{id}/{lang}")
    public MovieDetailsTmdbDto getMovieDetails(
            @PathVariable int id,
            @PathVariable Lang lang) {
        return movieService.getMovieDetails(id, lang);
    }

    @GetMapping("/{page}/{lang}")
    public MoviesAndTvSumListDto getAllMovies(
            @PathVariable int page,
            @PathVariable Lang lang) {
        return movieService.getAllMovies(page, lang);
    }

    @GetMapping("/discover/{typeId}/{page}/{lang}")
    public MoviesAndTvSumListDto getMethodName(
            @PathVariable int typeId,
            @PathVariable int page,
            @PathVariable Lang lang) {
        return movieService.getDiscoverMovies(typeId, page, lang);
    }

}
