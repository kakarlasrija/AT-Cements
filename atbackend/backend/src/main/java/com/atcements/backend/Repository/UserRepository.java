package com.atcements.backend.Repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;


import com.atcements.backend.model.User;


public interface UserRepository extends JpaRepository<User, Long> {
  Optional<User> findByUsername(String username);

  Boolean existsByUsername(String username);

  Boolean existsByEmail(String email);
}
