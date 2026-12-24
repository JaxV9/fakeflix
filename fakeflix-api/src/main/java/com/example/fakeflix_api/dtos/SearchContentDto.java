package com.example.fakeflix_api.dtos;

import com.fasterxml.jackson.annotation.JsonProperty;

public record SearchContentDto(
        long id,
        String title,
        @JsonProperty("release_date") String releaseDate,
        @JsonProperty("media_type") String mediaType,
        String posterMediumPath) {
}