package com.atcements.backend.controller;

import com.atcements.backend.Repository.CategoryRepository;
import com.atcements.backend.Repository.ProductRepository;
import com.atcements.backend.model.Category;
import com.atcements.backend.model.Product;
import com.atcements.backend.payload.ApiResponse;
import com.atcements.backend.payload.AppConstants;
import com.atcements.backend.payload.ProductDTO;
import com.atcements.backend.payload.ProductsResponse;
import com.atcements.backend.security.service.ProductServiceImpl;
import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/Products")
public class ProductController {

  @Autowired
  private ProductServiceImpl productService;

  @Autowired
  private CategoryRepository categoryRepository;

  @Autowired
  private ProductRepository productRepository;

  @PostMapping(value = "/add")
  public ResponseEntity<ApiResponse> createProduct(
    @RequestBody ProductDTO productDto
  ) {
    Optional<Category> optionalCategory = categoryRepository.findById(
      productDto.getCategoryId()
    );
    if (!optionalCategory.isPresent()) {
      return new ResponseEntity<ApiResponse>(
        new ApiResponse(false, "category does not exist"),
        HttpStatus.BAD_REQUEST
      );
    }
    Optional<Product> productExists = productRepository.findByIdName(
      productDto.getName()
    );
    if (productExists.isPresent()) {
      return new ResponseEntity<ApiResponse>(
        new ApiResponse(false, "Product already exist"),
        HttpStatus.BAD_REQUEST
      );
    } else {
      productService.createProduct(productDto, optionalCategory.get());
      return new ResponseEntity<ApiResponse>(
        new ApiResponse(true, "product has been added "),
        HttpStatus.CREATED
      );
    }
  }

  @GetMapping(value = "/")
  public ResponseEntity<ProductsResponse> getAllProducts(
    @RequestParam(
      value = "pageNo",
      defaultValue = AppConstants.DEFAULT_PAGE_NUMBER,
      required = false
    ) int pageNo,
    @RequestParam(
      value = "pageSize",
      defaultValue = AppConstants.DEFAULT_PAGE_SIZE,
      required = false
    ) int pageSize,
    @RequestParam(
      value = "sortBy",
      defaultValue = AppConstants.DEFAULT_SORT_BY,
      required = false
    ) String sortBy,
    @RequestParam(
      value = "sortDir",
      defaultValue = AppConstants.DEFAULT_SORT_DIRECTION,
      required = false
    ) String sortDir
  ) {
    ProductsResponse products = productService.getAllProducts(pageNo, pageSize, sortBy, sortDir);
    return new ResponseEntity<>(products, HttpStatus.OK);
  }

  @GetMapping(value = "/category/{cat_id}")
  public ResponseEntity<List<ProductDTO>> getProductByCategory(
    @PathVariable Integer cat_id
  ) {
    List<Product> products = productService.getProductByCategory(cat_id);
    List<ProductDTO> categoryProducts = productService.getListProductDTO(
      products
    );
    return new ResponseEntity<>(categoryProducts, HttpStatus.FOUND);
  }

  @GetMapping("/find/{id}")
  public ProductDTO get(@PathVariable Integer id) throws Exception {
    ProductDTO product = productService.findOne(id);
    return product;
  }

  @PostMapping("/update/{id}")
  public ResponseEntity<ApiResponse> updateProduct(
    @PathVariable("id") Integer id,
    @RequestBody ProductDTO productDTO
  ) throws Exception {
    Optional<Category> optionalCategory = categoryRepository.findById(
      productDTO.getCategoryId()
    );
    if (!optionalCategory.isPresent()) {
      return new ResponseEntity<ApiResponse>(
        new ApiResponse(false, "category does not exist"),
        HttpStatus.BAD_REQUEST
      );
    }
    productService.updateProduct(productDTO, id);
    return new ResponseEntity<ApiResponse>(
      new ApiResponse(true, "product has been added "),
      HttpStatus.CREATED
    );
  }
}
