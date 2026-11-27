package com.example.movies.Controller;

import com.example.movies.Entity.Movie;
import com.example.movies.Entity.MovieDto;
import com.example.movies.Service.MovieService;
import jakarta.validation.Valid;
import jdk.dynalink.linker.LinkerServices;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping
public class MovieController {
    private MovieService movieService;

    public MovieController(MovieService movieService) {
        this.movieService = movieService;
    }

    // get all movies
//    @GetMapping("/api/movies")
//    public List<MovieDto> getAllMovies() {
//        return movieService.getAllMovies();
//    }

    // get movie by id
    @GetMapping("/api/movies/{MovieId}")
    public MovieDto getMovieById(@PathVariable Long MovieId) {
        return movieService.getMovieById(MovieId);
    }

    // add a movie
    @PostMapping("/api/movies/add")
    public Movie addNewMovie(@RequestBody MovieDto movieDto) {
        return movieService.addNewMovie(movieDto);
    }

    // edit a movie
    @PutMapping("/api/movies/edit/{movieId}")
    public Movie editMovie(@Valid @RequestBody MovieDto movieDto, @PathVariable Long movieId) {
        return movieService.editMovie(movieDto, movieId);
    }

    // delete a movie
    @DeleteMapping("/api/movies/delete/{movieId}")
    public void deleteMovie(@PathVariable Long movieId) {
        movieService.deleteMovie(movieId);
    }

    // search the movie using title
    @GetMapping("/api/movies/search")
    public List<MovieDto> searchMovie(@RequestParam String movieTitle, @RequestParam(required = false) String movieGenre) {
        return movieService.searchMovie(movieTitle,movieGenre);
    }

    // filtering using genre and status
    @GetMapping("/api/movies/filter")
    public List<MovieDto> filterMovie(@RequestParam(required = false) String movieGenre, @RequestParam(required = false) String movieStatus) {
        return movieService.filterMovie(movieGenre, movieStatus);
    }

    // sorting movie using rating
    @GetMapping("/api/movies/sort")
    public List<MovieDto> sortedMovies(@RequestParam String sort, @RequestParam String direction){
        return movieService.sortedMovies(sort,direction);
    }

    // single method for all searching, filtering, sorting, -> dynamic query
    @GetMapping("/api/movies")
    public List<MovieDto> getMoviesUsingAllConditions(@RequestParam(required = false) String title,
                                                      @RequestParam(required = false) String genre,
                                                      @RequestParam(required = false) String status)
    {
        return movieService.getMoviesUsingAllConditions(title,genre,status);
    }
}
