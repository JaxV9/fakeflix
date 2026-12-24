package com.example.fakeflix_api.external_clients;

import com.example.fakeflix_api.dtos.Lang;
import com.example.fakeflix_api.dtos.MovieDetailsTmdbDto;
import com.example.fakeflix_api.dtos.MovieSumTmdbDto;
import com.example.fakeflix_api.dtos.MoviesSumTmdbListDto;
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

    public MoviesSumTmdbListDto getWeekTrendingMovies(Period period, Lang lang) {
        String choosenLang = (lang == Lang.fr) ? "fr-FR" : "en-EN";
        return tmdbRestClient.get()
                .uri("/trending/movie/" + period + "?language=" + choosenLang)
                .retrieve()
                .body(MoviesSumTmdbListDto.class);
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

    public MoviesSumTmdbListDto getDiscoverMovies(int typeId, int page, Lang lang) {
        String choosenLang = (lang == Lang.fr) ? "fr-FR" : "en-EN";
        String params = "?language=" + choosenLang +
                "&with_genres=" + String.valueOf(typeId) +
                "&page=" + String.valueOf(page);
        return tmdbRestClient.get()
                .uri("/discover/movie" + params)
                .retrieve()
                .body(MoviesSumTmdbListDto.class);
    }

    public MoviesSumTmdbListDto getAllMovies(int page, Lang lang) {
        String choosenLang = (lang == Lang.fr) ? "fr-FR" : "en-EN";
        String params = "?language=" + choosenLang +
                "&page=" + String.valueOf(page);
        return tmdbRestClient.get()
                .uri("/movie/popular" + params)
                .retrieve()
                .body(MoviesSumTmdbListDto.class);
    }

    public MoviesSumTmdbListDto searchMovieOrTV(String content, Lang lang) {
        String choosenLang = (lang == Lang.fr) ? "fr-FR" : "en-EN";

        return tmdbRestClient.get()
                .uri("/search/multi?language={language}&query={query}", choosenLang, content)
                .retrieve()
                .body(MoviesSumTmdbListDto.class);
    }
}
