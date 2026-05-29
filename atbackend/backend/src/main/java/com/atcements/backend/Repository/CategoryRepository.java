package com.atcements.backend.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import com.atcements.backend.model.Category;

public interface CategoryRepository extends JpaRepository<Category, Integer> {
    Optional<Category> findByName(String name);
}
