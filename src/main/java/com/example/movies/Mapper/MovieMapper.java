package com.example.movies.Mapper;

import com.example.movies.Entity.Movie;
import com.example.movies.Entity.MovieDto;

public class MovieMapper {
    public static Movie mapToMovie(MovieDto movieDto){
        Movie movie = new Movie(
                movieDto.getId(),
                movieDto.getTitle(),
                movieDto.getGenre(),
                movieDto.getReleaseYear(),
                movieDto.getRating(),
                movieDto.getStatus(),
                movieDto.getDirector(),
                movieDto.getDescription()
        );
        return movie;
    }

    public static MovieDto mapToMovieDto(Movie movie){
        MovieDto movieDto = new MovieDto(
                movie.getId(),
                movie.getTitle(),
                movie.getGenre(),
                movie.getReleaseYear(),
                movie.getRating(),
                movie.getStatus(),
                movie.getDirector(),
                movie.getDescription()
        );
        return movieDto;
    }
}
