package com.example.movies.Service;

import com.example.movies.Entity.Movie;
import com.example.movies.Entity.MovieDto;
import com.example.movies.Mapper.MovieMapper;
import com.example.movies.Repository.MovieRepository;
import com.example.movies.Repository.WatchedMovieRepo;
import com.example.movies.specification.MovieSpecification;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class MovieService {
    private MovieRepository movieRepository;
    private WatchedMovieRepo watchedMovieRepo;

    public MovieService(MovieRepository movieRepository, WatchedMovieRepo watchedMovieRepo) {
        this.movieRepository = movieRepository;
        this.watchedMovieRepo = watchedMovieRepo;
    }

    // get all movies
    public List<MovieDto> getAllMovies(){
        List<Movie> movies = movieRepository.findAll();
        List<MovieDto> movieDtos = movies.stream().map((Movie)-> MovieMapper.mapToMovieDto(Movie)).collect(Collectors.toList());
        return movieDtos;
    }

    // get movie by id
    public MovieDto getMovieById(Long movieId) {
        Movie movie = movieRepository.findById(movieId).orElseThrow();
        MovieDto movieDto = MovieMapper.mapToMovieDto(movie);
        return movieDto;
    }

    // add a movie
    public Movie addNewMovie(MovieDto movieDto){
        Movie movie = MovieMapper.mapToMovie(movieDto);
        return movieRepository.save(movie);
    }

    // edit a movie
    public Movie editMovie(MovieDto movieDto,Long movieId) {
        Movie movie = movieRepository.findById(movieId).orElseThrow(()->new RuntimeException("Movie not found"));
        movie.setTitle(movieDto.getTitle());
        movie.setGenre(movieDto.getGenre());
        movie.setRating(movieDto.getRating());
        movie.setReleaseYear(movieDto.getReleaseYear());
        movie.setStatus(movieDto.getStatus());
        movie.setDirector(movieDto.getDirector());
        movie.setDescription(movieDto.getDescription());
        return movieRepository.save(movie);
    }

    // delete a movie
    public void deleteMovie(Long movieId) {
        watchedMovieRepo.deleteByMovieId(movieId);
        Movie movie = movieRepository.findById(movieId).orElseThrow(()->new RuntimeException("movie not found"));
        movieRepository.delete(movie);
    }

    // search a movie
    public List<MovieDto> searchMovie(String movietitle, String movieGenre) {
       List<Movie> movies =  movieRepository.findByTitleContainingIgnoreCaseAndGenreContainingIgnoreCase(movietitle,movieGenre);
       List<MovieDto> movieDtos = movies.stream().map((Movie)->MovieMapper.mapToMovieDto(Movie)).collect(Collectors.toList());
       return movieDtos;
    }

    // filtering
    public List<MovieDto> filterMovie(String moviegenre, String moviestatus) {
        List<Movie> movies =  movieRepository.findByGenreContainingIgnoreCaseAndStatusContainingIgnoreCase(moviegenre,moviestatus);
        List<MovieDto> movieDtos = movies.stream().map((Movie)->MovieMapper.mapToMovieDto(Movie)).collect(Collectors.toList());
        return movieDtos;
    }

    // sorting
    public List<MovieDto> sortedMovies(String sort, String direction) {
        List<Movie> movies;
        if(direction.equalsIgnoreCase("asc")){
            movies = movieRepository.findAllByOrderByRatingAsc();
        }else{
            movies = movieRepository.findAllByOrderByRatingDesc();
        }
        List<MovieDto> movieDtos = movies.stream().map((Movie)->MovieMapper.mapToMovieDto(Movie)).collect(Collectors.toList());
        return movieDtos;
    }

    // get movies using all conditions -> JpaSpecification -> dynamic query
    public List<MovieDto> getMoviesUsingAllConditions(String title, String genre, String status) {
        Specification<Movie> specification = Specification.allOf(
                MovieSpecification.hasTitle(title),
                MovieSpecification.hasGenre(genre),
                MovieSpecification.hasStatus(status)
        );
        List<Movie> movies = movieRepository.findAll(specification);
        return movies.stream().map((Movie)->MovieMapper.mapToMovieDto(Movie)).collect(Collectors.toList());
    }
}
