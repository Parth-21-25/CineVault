package com.example.movies.Repository;

import com.example.movies.Entity.WatchedMovie;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

public interface WatchedMovieRepo extends JpaRepository<WatchedMovie, Long> {

    boolean existsByUserEmailAndMovieId(String email, Long movieId);

    Optional<WatchedMovie> findByUserEmailAndMovieId(String email, Long movieId);

    @Query("SELECT w.movie.id FROM WatchedMovie w WHERE w.user.email = :email")
    List<Long> findWatchedMovieIdsByUserEmail(String email);

    List<WatchedMovie> findByUserEmail(String email);

    @Transactional
    void deleteByMovieId(Long movieId);
}
