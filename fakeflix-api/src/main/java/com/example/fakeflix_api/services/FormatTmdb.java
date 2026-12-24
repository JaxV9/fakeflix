package com.example.fakeflix_api.services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.fakeflix_api.dtos.MovieAndTvSumDto;
import com.example.fakeflix_api.dtos.MoviesAndTvSumTmdbListDto;

@Service
public class FormatTmdb {
    public List<MovieAndTvSumDto> transormMovieAndTvTmdbToClassic(MoviesAndTvSumTmdbListDto MoviesAndTvSumTmdbListDto) {
        return MoviesAndTvSumTmdbListDto.results().stream()
                .filter(res -> res.posterPath() != null)
                .map(movie -> new MovieAndTvSumDto(
                        movie.adult(),
                        "https://image.tmdb.org/t/p/w300" + movie.backdropPath(),
                        "https://image.tmdb.org/t/p/w780" + movie.backdropPath(),
                        "https://image.tmdb.org/t/p/w1280" + movie.backdropPath(),
                        "https://image.tmdb.org/t/p/original" + movie.backdropPath(),
                        movie.genreIds(),
                        movie.id(),
                        movie.title() == null ? movie.name() : movie.title(),
                        movie.originalLanguage(),
                        movie.originalTitle(),
                        movie.overview(),
                        movie.popularity(),
                        "https://image.tmdb.org/t/p/w300" + movie.posterPath(),
                        "https://image.tmdb.org/t/p/w780" + movie.posterPath(),
                        "https://image.tmdb.org/t/p/w1280" + movie.posterPath(),
                        "https://image.tmdb.org/t/p/original" + movie.posterPath(),
                        movie.releaseDate() == null ? movie.firstAirDate() : movie.releaseDate(),
                        movie.softcore(),
                        movie.video(),
                        movie.voteAverage(),
                        movie.voteCount(),
                        movie.mediaType() == null ? "tv" : movie.mediaType()))
                .toList();
    }

}
