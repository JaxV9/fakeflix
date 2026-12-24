package com.example.fakeflix_api.dtos;

import java.util.List;

public record MoviesAndTvSumListDto(
        int page,
        List<MovieAndTvSumDto> results) {
}