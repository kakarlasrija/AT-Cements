package com.atcements.backend.security.service;

import com.atcements.backend.model.Category;
import com.atcements.backend.model.Product;
import com.atcements.backend.payload.ProductDTO;
import com.atcements.backend.payload.ProductsResponse;

import java.util.List;
import org.springframework.stereotype.Service;

@Service
public interface ProductService {
  public ProductsResponse getAllProducts(int pageNo, int pageSize, String sortBy, String sortDir);

  public Product save(Product product);

  public ProductDTO findOne(Integer id);

  public List<Product> getProductByCategory(Integer cat_id);

  public void createProduct(ProductDTO productDto, Category category);

  public ProductDTO getProductDTO(Product product);

  public List<ProductDTO> getListProductDTO(List<Product> products);

  public void updateProduct(ProductDTO productDTO, Integer id) throws Exception;
}
