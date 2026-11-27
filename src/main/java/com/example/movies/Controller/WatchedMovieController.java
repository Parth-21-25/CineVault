package com.example.movies.Controller;

import com.example.movies.Service.WatchedMovieService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/watched")
public class WatchedMovieController {

    private final WatchedMovieService watchedService;

    public WatchedMovieController(WatchedMovieService watchedService) {
        this.watchedService = watchedService;
    }

    @PostMapping("/{movieId}")
    public void markWatched(@PathVariable Long movieId, Authentication auth) {
        watchedService.markWatched(auth.getName(), movieId);
    }

    @DeleteMapping("/{movieId}")
    public void unmarkWatched(@PathVariable Long movieId, Authentication auth) {
        watchedService.unmarkWatched(auth.getName(), movieId);
    }

    @GetMapping
    public List<Long> getMyWatchedIds(Authentication auth) {
        return watchedService.getWatchedMovieIds(auth.getName());
    }
}
