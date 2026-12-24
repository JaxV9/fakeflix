package com.example.fakeflix_api.external_clients;

import com.example.fakeflix_api.dtos.Lang;
import com.example.fakeflix_api.dtos.MovieDetailsTmdbDto;
import com.example.fakeflix_api.dtos.MoviesAndTvSumTmdbListDto;
import com.example.fakeflix_api.dtos.MoviesTypeListTmdbDto;
import com.example.fakeflix_api.dtos.Period;

import java.util.List;

import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class TmdbClient {

    private final RestClient tmdbRestClient;

    public TmdbClient(RestClient tmdbRestClient) {
        this.tmdbRestClient = tmdbRestClient;
    }

    public MoviesAndTvSumTmdbListDto getWeekTrendingMovies(Period period, Lang lang) {
        String choosenLang = (lang == Lang.fr) ? "fr-FR" : "en-EN";
        return tmdbRestClient.get()
                .uri("/trending/movie/" + period + "?language=" + choosenLang)
                .retrieve()
                .body(MoviesAndTvSumTmdbListDto.class);
    }

    public List<MoviesTypeListTmdbDto.Genres> getMoviesType(Lang lang) {
        String choosenLang = (lang == Lang.fr) ? "fr-FR" : "en-EN";
        return tmdbRestClient.get()
                .uri("/genre/movie/list" + "?language=" + choosenLang)
                .retrieve()
                .body(MoviesTypeListTmdbDto.class).genres();
    }

    public MovieDetailsTmdbDto getMovieDetails(int id, Lang lang) {
        String choosenLang = (lang == Lang.fr) ? "fr-FR" : "en-EN";
        return tmdbRestClient.get()
                .uri("/movie/" + String.valueOf(id) + "?language=" + choosenLang)
                .retrieve()
                .body(MovieDetailsTmdbDto.class);
    }

    public MoviesAndTvSumTmdbListDto getDiscoverMovies(int typeId, int page, Lang lang) {
        String choosenLang = (lang == Lang.fr) ? "fr-FR" : "en-EN";
        String params = "?language=" + choosenLang +
                "&with_genres=" + String.valueOf(typeId) +
                "&page=" + String.valueOf(page);
        return tmdbRestClient.get()
                .uri("/discover/movie" + params)
                .retrieve()
                .body(MoviesAndTvSumTmdbListDto.class);
    }

    public MoviesAndTvSumTmdbListDto getAllMovies(int page, Lang lang) {
        String choosenLang = (lang == Lang.fr) ? "fr-FR" : "en-EN";
        String params = "?language=" + choosenLang +
                "&page=" + String.valueOf(page);
        return tmdbRestClient.get()
                .uri("/movie/popular" + params)
                .retrieve()
                .body(MoviesAndTvSumTmdbListDto.class);
    }

    public MoviesAndTvSumTmdbListDto getAllTv(int page, Lang lang) {
        String choosenLang = (lang == Lang.fr) ? "fr-FR" : "en-EN";
        String params = "?language=" + choosenLang +
                "&page=" + String.valueOf(page);
        return tmdbRestClient.get()
                .uri("/tv/popular" + params)
                .retrieve()
                .body(MoviesAndTvSumTmdbListDto.class);
    }

    public MoviesAndTvSumTmdbListDto searchMovieOrTV(String content, Lang lang) {
        String choosenLang = (lang == Lang.fr) ? "fr-FR" : "en-EN";

        return tmdbRestClient.get()
                .uri("/search/multi?language={language}&query={query}", choosenLang, content)
                .retrieve()
                .body(MoviesAndTvSumTmdbListDto.class);
    }
}
