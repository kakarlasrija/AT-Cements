package com.atcements.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;

@Entity
@Table(name = "product", uniqueConstraints = {
    @UniqueConstraint(columnNames = "id"),
    @UniqueConstraint(columnNames = "name"),
})
public class Product {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Integer id;

  @NotNull
  @Column(name = "name", nullable = false)
  private String name;

  @Column(name = "description")
  private String description;

  @NotNull
  @DecimalMin(value = "0")
  @Column(name = "price", precision = 21, scale = 2, nullable = false)
  private BigDecimal price;

  @Column(name = "image")
  private String image;

  @Column(name = "bag_quantity")
  private Integer BagQuantity;

  @JsonIgnore
  @ManyToOne(fetch = FetchType.LAZY, cascade = CascadeType.ALL)
  @JoinColumn(name = "category_id")
  Category category;

  public Integer getId() {
    return id;
  }

  public void setId(Integer id) {
    this.id = id;
  }

  public String getName() {
    return name;
  }

  public void setName(String name) {
    this.name = name;
  }

  public String getDescription() {
    return description;
  }

  public void setDescription(String description) {
    this.description = description;
  }

  public BigDecimal getPrice() {
    return price;
  }

  public void setPrice(BigDecimal price) {
    this.price = price;
  }

  public String getImage() {
    return image;
  }

  public void setImage(String image) {
    this.image = image;
  }

  public Integer getBagQuantity() {
    return BagQuantity;
  }

  public void setBagQuantity(Integer bagQuantity) {
    BagQuantity = bagQuantity;
  }

  public Category getCategory() {
    return category;
  }

  public void setCategory(Category category) {
    this.category = category;
  }

  public Product() {
  }

  public Product(
      Integer id,
      @NotNull String name,
      String description,
      @NotNull @DecimalMin("0") BigDecimal price,
      String image,
      Integer bagQuantity,
      Category category) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.price = price;
    this.image = image;
    this.BagQuantity = bagQuantity;
    this.category = category;
  }

  @Override
  public String toString() {
    return ("Product [id=" +
        id +
        ", name=" +
        name +
        ", description=" +
        description +
        ", price=" +
        price +
        ", image=" +
        image +
        ", BagQuantity=" +
        BagQuantity +
        ", Category=" +
        category +
        "]");
  }

}
