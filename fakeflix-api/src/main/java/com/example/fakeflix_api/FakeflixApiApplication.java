package com.example.fakeflix_api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class FakeflixApiApplication {

	public static void main(String[] args) {
		SpringApplication.run(FakeflixApiApplication.class, args);
	}

}
