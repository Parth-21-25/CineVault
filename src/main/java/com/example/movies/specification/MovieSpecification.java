package com.example.movies.specification;

import com.example.movies.Entity.Movie;
import org.springframework.data.jpa.domain.Specification;

public class MovieSpecification {

    public static Specification<Movie> hasTitle(String title) {

        if (title == null || title.isBlank()) {
            return (root, query, criteriaBuilder) ->
                    criteriaBuilder.conjunction();
        }

        String pattern = "%" + title.trim().toLowerCase() + "%";

        return (root, query, criteriaBuilder) ->
                criteriaBuilder.like(
                        criteriaBuilder.lower(root.get("title")),
                        pattern);
    }

    public static Specification<Movie> hasGenre(String genre){

        if(genre == null || genre.isBlank()){
            return (root, query, criteriaBuilder) ->
                    criteriaBuilder.conjunction();
        }

        return ((root, query, criteriaBuilder) ->
                criteriaBuilder.equal(root.get("genre"),genre));
    }

    public static Specification<Movie> hasStatus(String status){

        if(status == null || status.isBlank())
        {
            return (root, query, criteriaBuilder) ->
                    criteriaBuilder.conjunction();
        }

        return ((root, query, criteriaBuilder) ->
                criteriaBuilder.equal(root.get("status"),status));
    }


}
