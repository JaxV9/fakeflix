package com.example.fakeflix_api.dtos;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;

public record MovieAndTvSumTmdbDto(
                boolean adult,
                @JsonProperty("backdrop_path") String backdropPath,
                @JsonProperty("genre_ids") List<Integer> genreIds,
                long id,
                String title,
                String name,
                @JsonProperty("original_language") String originalLanguage,
                @JsonProperty("original_title") String originalTitle,
                String overview,
                double popularity,
                @JsonProperty("poster_path") String posterPath,
                @JsonProperty("release_date") String releaseDate,
                @JsonProperty("first_air_date") String firstAirDate,
                Boolean softcore,
                Boolean video,
                // nullable for multi type of search
                @JsonProperty("vote_average") Double voteAverage,
                @JsonProperty("vote_count") Integer voteCount,
                @JsonProperty("media_type") String mediaType) {
}
