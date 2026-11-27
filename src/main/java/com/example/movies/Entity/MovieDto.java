package com.example.movies.Entity;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
public class MovieDto {
   private Long id;
   @NotEmpty(message = "title should not be empty")
   private String title;
   @NotEmpty(message = "genre should not be empty")
   private String genre;
   @NotNull(message = "year should not be empty")
   private Integer releaseYear;
   @NotNull
   @DecimalMin("0.0")
   @DecimalMax("10.0")
   private double rating;
//   @NotEmpty(message = "status should not be empty")
   private String status;
   @NotEmpty(message = "director should not be empty")
   private String director;
   @NotEmpty(message = "description should not be empty")
   private String description;
}
