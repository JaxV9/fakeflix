package com.example.fakeflix_api.controllers;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.fakeflix_api.dtos.Lang;
import com.example.fakeflix_api.dtos.SearchContentDto;
import com.example.fakeflix_api.services.MovieService;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequestMapping("/api/all")
public class MovieAndTvController {
    private final MovieService movieService;

    public MovieAndTvController(MovieService movieService) {
        this.movieService = movieService;
    }

    @GetMapping("/search/{lang}")
    public List<SearchContentDto> getMethodName(
            @RequestParam("content") String content,
            @PathVariable Lang lang) {
        return movieService.searchMovieOrTV(content, lang);
    }

}
