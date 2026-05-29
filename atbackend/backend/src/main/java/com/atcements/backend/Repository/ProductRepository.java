package com.atcements.backend.Repository;

import com.atcements.backend.model.Product;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ProductRepository extends JpaRepository<Product, Integer> {
  Product findById(long id);

  @Query("Select pro FROM Product pro WHERE pro.category.id = :cat_id")
  List<Product> getProductByCategory(@Param("cat_id") Integer cat_id);

  @Query("Select pro FROM Product pro WHERE pro.name = :name")
  Optional<Product> findByIdName(@Param("name") String name);
}
