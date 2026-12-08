package com.example.fakeflix_api.dtos;

import java.util.List;

public record MoviesSumTmdbListDto(
        int page,
        List<MovieSumTmdbDto> results) {
}