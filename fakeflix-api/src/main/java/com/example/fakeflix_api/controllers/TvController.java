package com.example.fakeflix_api.controllers;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.fakeflix_api.dtos.Lang;
import com.example.fakeflix_api.dtos.MoviesAndTvSumListDto;
import com.example.fakeflix_api.services.TvService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequestMapping("/api/tv")
public class TvController {

    TvService tvService;

    public TvController(TvService tvService) {
        this.tvService = tvService;
    }

    @GetMapping("/{page}/{lang}")
    public MoviesAndTvSumListDto getMethodName(
            @PathVariable int page,
            @PathVariable Lang lang) {
        return tvService.getAllTv(page, lang);
    }

}
