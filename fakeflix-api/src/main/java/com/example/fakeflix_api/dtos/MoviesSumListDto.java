package com.example.fakeflix_api.dtos;

import java.util.List;

public record MoviesSumListDto(
        int page,
        List<MovieSumDto> results) {
}