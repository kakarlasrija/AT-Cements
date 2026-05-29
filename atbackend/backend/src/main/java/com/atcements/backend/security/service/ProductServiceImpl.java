package com.atcements.backend.security.service;

import com.atcements.backend.Exception.ResourceNotFoundException;
import com.atcements.backend.Repository.ProductRepository;
import com.atcements.backend.model.Category;
import com.atcements.backend.model.Product;
import com.atcements.backend.payload.ProductDTO;
import com.atcements.backend.payload.ProductsResponse;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
public class ProductServiceImpl implements ProductService {

  private final Logger log = LoggerFactory.getLogger(ProductServiceImpl.class);

  @Autowired
  private ProductRepository productRepository;

  @Override
  public ProductsResponse getAllProducts(
      int pageNo,
      int pageSize,
      String sortBy,
      String sortDir) {
    log.debug("Request to get all Products");

    Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name())
        ? Sort.by(sortBy).ascending()
        : Sort.by(sortBy).descending();

    // create Pageable instance
    Pageable pageable = PageRequest.of(pageNo, pageSize, sort);

    Page<Product> allProducts = productRepository.findAll(pageable);

    // get content for page object
    List<Product> listOfProducts = allProducts.getContent();

    List<ProductDTO> content = listOfProducts.stream().map(product -> getProductDTO(product))
        .collect(Collectors.toList());

    ProductsResponse productResponse = new ProductsResponse();
    productResponse.setContent(content);
    productResponse.setPageNo(allProducts.getNumber());
    productResponse.setPageSize(allProducts.getSize());
    productResponse.setTotalElements(allProducts.getTotalElements());
    productResponse.setTotalPages(allProducts.getTotalPages());
    productResponse.setLast(allProducts.isLast());

    return productResponse;

    // List<ProductDTO> productDtos = new ArrayList<>();

    // for (Product product : allProducts) {
    // productDtos.add(getProductDTO(product));
    // }

    // return productDtos;
  }

  @Override
  public ProductDTO findOne(Integer id) {
    log.debug("Request to get Product : {}", id);
    Product product = productRepository
        .findById(id)
        .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id));
    ProductDTO dto = getProductDTO(product);
    return dto;
  }

  @Override
  public Product save(Product product) {
    log.debug("Request to save Product : {}", product);
    return productRepository.save(product);
  }

  @Override
  public List<Product> getProductByCategory(Integer cat_id) {
    return productRepository.getProductByCategory(cat_id);
  }

  public void createProduct(ProductDTO productDto, Category category) {
    Product product = new Product();
    product.setBagQuantity(productDto.getBagQuantity());
    product.setImage(productDto.getImage());
    product.setDescription(productDto.getDescription());
    product.setCategory(category);
    product.setName(productDto.getName());
    product.setPrice(productDto.getPrice());
    productRepository.save(product);
  }

  public ProductDTO getProductDTO(Product product) {
    // ProductDTO productDto = mapper.map(product, ProductDTO.class);
    ProductDTO productDto = new ProductDTO();
    productDto.setBagQuantity(product.getBagQuantity());
    productDto.setImage(product.getImage());
    productDto.setDescription(product.getDescription());
    productDto.setCategoryId(product.getCategory().getId());
    productDto.setCategoryName(product.getCategory().getName());
    productDto.setName(product.getName());
    productDto.setPrice(product.getPrice());
    productDto.setId(product.getId());
    return productDto;
  }

  public List<ProductDTO> getListProductDTO(List<Product> products) {
    List<ProductDTO> productDtos = new ArrayList<>();

    for (Product product : products) {
      productDtos.add(getProductDTO(product));
    }
    return productDtos;
  }

  public void updateProduct(ProductDTO productDTO, Integer id)
      throws Exception {
    Optional<Product> optionalProduct = productRepository.findById(id);
    if (!optionalProduct.isPresent()) {
      throw new Exception("Product not Present");
    }
    Product product = optionalProduct.get();
    product.setDescription(productDTO.getDescription());
    product.setBagQuantity(productDTO.getBagQuantity());
    product.setImage(productDTO.getImage());
    product.setName(productDTO.getName());
    product.setPrice(productDTO.getPrice());
    productRepository.save(product);
  }
}
