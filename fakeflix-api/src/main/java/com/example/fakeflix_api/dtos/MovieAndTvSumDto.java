package com.example.fakeflix_api.dtos;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;

public record MovieAndTvSumDto(
        boolean adult,
        String backdropSmallPath,
        String backdropMediumPath,
        String backdropHightPath,
        String backdropOriginalPath,
        @JsonProperty("genre_ids") List<Integer> genreIds,
        long id,
        String title,
        @JsonProperty("original_language") String originalLanguage,
        @JsonProperty("original_title") String originalTitle,
        String overview,
        double popularity,
        String posterSmallPath,
        String posterMediumPath,
        String posterHightPath,
        String posterOriginalPath,
        @JsonProperty("release_date") String releaseDate,
        boolean softcore,
        Boolean video,
        @JsonProperty("vote_average") double voteAverage,
        @JsonProperty("vote_count") int voteCount,
        @JsonProperty("media_type") String mediaType) {
}
