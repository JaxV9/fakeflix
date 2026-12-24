package com.example.fakeflix_api.services;

import java.util.List;

import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import com.example.fakeflix_api.dtos.Lang;
import com.example.fakeflix_api.dtos.MovieDetailsTmdbDto;
import com.example.fakeflix_api.dtos.MovieSumDto;
import com.example.fakeflix_api.dtos.MoviesSumListDto;
import com.example.fakeflix_api.dtos.MoviesSumTmdbListDto;
import com.example.fakeflix_api.dtos.MoviesTypeListTmdbDto;
import com.example.fakeflix_api.dtos.Period;
import com.example.fakeflix_api.dtos.SearchContentDto;
import com.example.fakeflix_api.external_clients.TmdbClient;

@Service
public class MovieService {
    private final TmdbClient tmdbClient;

    public MovieService(TmdbClient tmdbClient) {
        this.tmdbClient = tmdbClient;
    }

    private List<MovieSumDto> transormMovieTmdbToClassic(MoviesSumTmdbListDto moviesSumTmdbListDto) {
        return moviesSumTmdbListDto.results().stream()
                .filter(res -> res.posterPath() != null)
                .map(movie -> new MovieSumDto(
                        movie.adult(),
                        "https://image.tmdb.org/t/p/w300" + movie.backdropPath(),
                        "https://image.tmdb.org/t/p/w780" + movie.backdropPath(),
                        "https://image.tmdb.org/t/p/w1280" + movie.backdropPath(),
                        "https://image.tmdb.org/t/p/original" + movie.backdropPath(),
                        movie.genreIds(),
                        movie.id(),
                        movie.title(),
                        movie.originalLanguage(),
                        movie.originalTitle(),
                        movie.overview(),
                        movie.popularity(),
                        "https://image.tmdb.org/t/p/w300" + movie.posterPath(),
                        "https://image.tmdb.org/t/p/w780" + movie.posterPath(),
                        "https://image.tmdb.org/t/p/w1280" + movie.posterPath(),
                        "https://image.tmdb.org/t/p/original" + movie.posterPath(),
                        movie.releaseDate(),
                        movie.softcore(),
                        movie.video(),
                        movie.voteAverage(),
                        movie.voteCount(),
                        movie.mediaType()))
                .toList();
    }

    @Cacheable("MoviesList")
    public MoviesSumListDto getWeekTrendingMovies(Period period, Lang lang) {
        MoviesSumTmdbListDto response = tmdbClient.getWeekTrendingMovies(period, lang);
        List<MovieSumDto> updatedResults = transormMovieTmdbToClassic(response);
        return new MoviesSumListDto(response.page(), updatedResults);
    }

    @Cacheable("MoviesType")
    public List<MoviesTypeListTmdbDto.Genres> getMoviesType(Lang lang) {
        return tmdbClient.getMoviesType(lang);
    }

    @Cacheable("MovieDetails")
    public MovieDetailsTmdbDto getMovieDetails(int id, Lang lang) {
        return tmdbClient.getMovieDetails(id, lang);
    }

    @Cacheable("DiscoverMovies")
    public MoviesSumListDto getDiscoverMovies(int typeId, int page, Lang lang) {
        MoviesSumTmdbListDto response = tmdbClient.getDiscoverMovies(typeId, page, lang);
        MoviesSumTmdbListDto filteredResponse = new MoviesSumTmdbListDto(response.page(), response.results());
        List<MovieSumDto> updatedResults = transormMovieTmdbToClassic(filteredResponse);
        return new MoviesSumListDto(response.page(), updatedResults);
    }

    @Cacheable("AllMovies")
    public MoviesSumListDto getAllMovies(int page, Lang lang) {
        MoviesSumTmdbListDto response = tmdbClient.getAllMovies(page, lang);
        MoviesSumTmdbListDto filteredResponse = new MoviesSumTmdbListDto(response.page(), response.results());
        List<MovieSumDto> updatedResults = transormMovieTmdbToClassic(filteredResponse);
        return new MoviesSumListDto(response.page(), updatedResults);
    }

    @Cacheable("SearchMovieOrTV")
    public List<SearchContentDto> searchMovieOrTV(String content, Lang lang) {
        MoviesSumTmdbListDto response = tmdbClient.searchMovieOrTV(content, lang);
        List<SearchContentDto> responseFormated = response.results().stream()
                .filter(res -> res.posterPath() != null)
                .map(res -> new SearchContentDto(
                        res.id(),
                        res.title() == null ? res.name() : res.title(),
                        res.releaseDate() == null ? res.firstAirDate() : res.releaseDate(),
                        res.mediaType(),
                        res.posterPath() == null ? null : "https://image.tmdb.org/t/p/w780" + res.posterPath()))
                .toList();

        return responseFormated;
    }
}
