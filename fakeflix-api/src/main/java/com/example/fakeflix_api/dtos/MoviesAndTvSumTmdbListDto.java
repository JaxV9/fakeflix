package com.example.fakeflix_api.dtos;

import java.util.List;

public record MoviesAndTvSumTmdbListDto(
        int page,
        List<MovieAndTvSumTmdbDto> results) {
}