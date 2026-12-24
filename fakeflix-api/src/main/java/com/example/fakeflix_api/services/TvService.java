package com.example.fakeflix_api.services;

import java.util.List;

import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import com.example.fakeflix_api.dtos.Lang;
import com.example.fakeflix_api.dtos.MovieAndTvSumDto;
import com.example.fakeflix_api.dtos.MoviesAndTvSumListDto;
import com.example.fakeflix_api.dtos.MoviesAndTvSumTmdbListDto;
import com.example.fakeflix_api.external_clients.TmdbClient;

@Service
public class TvService {
    private TmdbClient tmdbClient;
    private final FormatTmdb formatTmdb;

    public TvService(TmdbClient tmdbClient, FormatTmdb formatTmdb) {
        this.tmdbClient = tmdbClient;
        this.formatTmdb = formatTmdb;
    }

    @Cacheable("AllTv")
    public MoviesAndTvSumListDto getAllTv(int page, Lang lang) {
        MoviesAndTvSumTmdbListDto response = tmdbClient.getAllTv(page, lang);
        List<MovieAndTvSumDto> updatedResults = formatTmdb.transormMovieAndTvTmdbToClassic(response);
        return new MoviesAndTvSumListDto(response.page(), updatedResults);
    }
}
