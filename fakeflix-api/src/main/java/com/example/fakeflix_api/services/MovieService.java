package com.example.fakeflix_api.services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.fakeflix_api.dtos.ImageWidth;
import com.example.fakeflix_api.dtos.Lang;
import com.example.fakeflix_api.dtos.MovieSumTmdbDto;
import com.example.fakeflix_api.dtos.MoviesSumTmdbListDto;
import com.example.fakeflix_api.dtos.Period;
import com.example.fakeflix_api.external_clients.TmdbClient;

@Service
public class MovieService {
    private final TmdbClient tmdbClient;

    public MovieService(TmdbClient tmdbClient) {
        this.tmdbClient = tmdbClient;
    }

    public MoviesSumTmdbListDto getWeekTrendingMovies(Period period, ImageWidth width, Lang lang) {
        MoviesSumTmdbListDto response = tmdbClient.getWeekTrendingMovies(period, lang);
        List<MovieSumTmdbDto> updatedResults = response.results().stream()
                .map(movie -> new MovieSumTmdbDto(
                        movie.adult(),
                        "https://image.tmdb.org/t/p/" + width + movie.backdropPath(),
                        movie.genreIds(),
                        movie.id(),
                        movie.title(),
                        movie.originalLanguage(),
                        movie.originalTitle(),
                        movie.overview(),
                        movie.popularity(),
                        "https://image.tmdb.org/t/p/" + width + movie.posterPath(),
                        movie.releaseDate(),
                        movie.softcore(),
                        movie.video(),
                        movie.voteAverage(),
                        movie.voteCount(),
                        movie.mediaType()))
                .toList();

        return new MoviesSumTmdbListDto(response.page(), updatedResults);
    }
}
