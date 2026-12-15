package com.example.fakeflix_api.dtos;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;

public record MovieDetailsTmdbDto(
                boolean adult,
                @JsonProperty("backdrop_path") String backdropPath,
                @JsonProperty("belongs_to_collection") Object belongsToCollection,
                int budget,
                List<MoviesTypeListTmdbDto.Genres> genres,
                String homepage,
                int id,
                @JsonProperty("imdb_id") String imdbId,
                @JsonProperty("original_language") String originalLanguage,
                @JsonProperty("original_title") String originalTitle,
                String overview,
                Double popularity,
                @JsonProperty("poster_path") String posterPath,
                @JsonProperty("release_date") String releaseDate,
                int runtime,
                String title,
                @JsonProperty("vote_average") double voteAverage,
                @JsonProperty("vote_count") int voteCount

) {
}