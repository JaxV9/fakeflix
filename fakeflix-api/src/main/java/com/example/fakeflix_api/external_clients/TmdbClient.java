package com.example.fakeflix_api.external_clients;

import com.example.fakeflix_api.dtos.MoviesSumTmdbListDto;

import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class TmdbClient {

    private final RestClient tmdbRestClient;

    public TmdbClient(RestClient tmdbRestClient) {
        this.tmdbRestClient = tmdbRestClient;
    }

    public MoviesSumTmdbListDto getWeekTrendingMovies(String lang) {
        String choosenLang = ("fr".equals(lang)) ? "fr-FR" : "en-EN";
        return tmdbRestClient.get()
                .uri("/trending/movie/week?language=" + choosenLang)
                .retrieve()
                .body(MoviesSumTmdbListDto.class);
    }
}
