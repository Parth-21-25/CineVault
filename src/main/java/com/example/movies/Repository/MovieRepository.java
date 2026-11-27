package com.example.movies.Repository;

import com.example.movies.Entity.Movie;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MovieRepository extends JpaRepository<Movie,Long> , JpaSpecificationExecutor<Movie> {
    public List<Movie> findByTitleContainingIgnoreCaseAndGenreContainingIgnoreCase(String title, String genre);
    public List<Movie> findByGenreContainingIgnoreCaseAndStatusContainingIgnoreCase(String title, String status);
    public List<Movie> findAllByOrderByRatingDesc();
    public List<Movie> findAllByOrderByRatingAsc();
}
