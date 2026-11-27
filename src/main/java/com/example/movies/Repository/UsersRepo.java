package com.example.movies.Repository;

import com.example.movies.Entity.Users;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UsersRepo extends JpaRepository<Users,Long> {
    Optional<Users> findByEmail(String username);
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);


}
