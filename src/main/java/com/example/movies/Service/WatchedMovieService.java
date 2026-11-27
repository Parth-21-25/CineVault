package com.example.movies.Service;

import com.example.movies.Entity.Movie;
import com.example.movies.Entity.Users;
import com.example.movies.Entity.WatchedMovie;
import com.example.movies.Repository.MovieRepository;
import com.example.movies.Repository.UsersRepo;
import com.example.movies.Repository.WatchedMovieRepo;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class WatchedMovieService {

    private final WatchedMovieRepo watchedRepo;
    private final UsersRepo usersRepo;
    private final MovieRepository movieRepo;

    public WatchedMovieService(WatchedMovieRepo watchedRepo,
                               UsersRepo usersRepo,
                               MovieRepository movieRepo) {
        this.watchedRepo = watchedRepo;
        this.usersRepo = usersRepo;
        this.movieRepo = movieRepo;
    }

    @Transactional
    public void markWatched(String email, Long movieId) {
        if (watchedRepo.existsByUserEmailAndMovieId(email, movieId)) {
            return; // already marked, nothing to do
        }
        Users user = usersRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Movie movie = movieRepo.findById(movieId)
                .orElseThrow(() -> new RuntimeException("Movie not found"));

        WatchedMovie watched = new WatchedMovie();
        watched.setUser(user);
        watched.setMovie(movie);
        watchedRepo.save(watched);
    }

    @Transactional
    public void unmarkWatched(String email, Long movieId) {
        watchedRepo.findByUserEmailAndMovieId(email, movieId)
                .ifPresent(watchedRepo::delete);
    }

    public List<Long> getWatchedMovieIds(String email) {
        return watchedRepo.findWatchedMovieIdsByUserEmail(email);
    }
}
