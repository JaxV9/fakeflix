package com.example.fakeflix_api.services;

import java.util.List;

import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import com.example.fakeflix_api.dtos.Lang;
import com.example.fakeflix_api.dtos.MovieDetailsTmdbDto;
import com.example.fakeflix_api.dtos.MovieAndTvSumDto;
import com.example.fakeflix_api.dtos.MoviesAndTvSumListDto;
import com.example.fakeflix_api.dtos.MoviesAndTvSumTmdbListDto;
import com.example.fakeflix_api.dtos.MoviesTypeListTmdbDto;
import com.example.fakeflix_api.dtos.Period;
import com.example.fakeflix_api.dtos.SearchContentDto;
import com.example.fakeflix_api.external_clients.TmdbClient;

@Service
public class MovieService {
    private final TmdbClient tmdbClient;
    private final FormatTmdb formatTmdb;

    public MovieService(TmdbClient tmdbClient, FormatTmdb formatTmdb) {
        this.tmdbClient = tmdbClient;
        this.formatTmdb = formatTmdb;
    }

    @Cacheable("MoviesList")
    public MoviesAndTvSumListDto getWeekTrendingMovies(Period period, Lang lang) {
        MoviesAndTvSumTmdbListDto response = tmdbClient.getWeekTrendingMovies(period, lang);
        List<MovieAndTvSumDto> updatedResults = formatTmdb.transormMovieAndTvTmdbToClassic(response);
        return new MoviesAndTvSumListDto(response.page(), updatedResults);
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
    public MoviesAndTvSumListDto getDiscoverMovies(int typeId, int page, Lang lang) {
        MoviesAndTvSumTmdbListDto response = tmdbClient.getDiscoverMovies(typeId, page, lang);
        MoviesAndTvSumTmdbListDto filteredResponse = new MoviesAndTvSumTmdbListDto(response.page(), response.results());
        List<MovieAndTvSumDto> updatedResults = formatTmdb.transormMovieAndTvTmdbToClassic(filteredResponse);
        return new MoviesAndTvSumListDto(response.page(), updatedResults);
    }

    @Cacheable("AllMovies")
    public MoviesAndTvSumListDto getAllMovies(int page, Lang lang) {
        MoviesAndTvSumTmdbListDto response = tmdbClient.getAllMovies(page, lang);
        List<MovieAndTvSumDto> updatedResults = formatTmdb.transormMovieAndTvTmdbToClassic(response);
        return new MoviesAndTvSumListDto(response.page(), updatedResults);
    }

    @Cacheable("SearchMovieOrTV")
    public List<SearchContentDto> searchMovieOrTV(String content, Lang lang) {
        MoviesAndTvSumTmdbListDto response = tmdbClient.searchMovieOrTV(content, lang);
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
