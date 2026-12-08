package com.example.fakeflix_api.dtos;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;

public record MovieSumTmdbDto(
                boolean adult,
                @JsonProperty("backdrop_path") String backdropPath,
                @JsonProperty("genre_ids") List<Integer> genreIds,
                long id,
                String title,
                @JsonProperty("original_language") String originalLanguage,
                @JsonProperty("original_title") String originalTitle,
                String overview,
                double popularity,
                @JsonProperty("poster_path") String posterPath,
                @JsonProperty("release_date") String releaseDate,
                boolean softcore,
                boolean video,
                @JsonProperty("vote_average") double voteAverage,
                @JsonProperty("vote_count") int voteCount,
                @JsonProperty("media_type") String mediaType) {
}
