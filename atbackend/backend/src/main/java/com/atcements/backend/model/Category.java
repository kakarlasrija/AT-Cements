package com.atcements.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(
  name = "category",
  uniqueConstraints = { @UniqueConstraint(columnNames = "category_name") }
)
public class Category {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Integer id;

  @NotNull
  @Column(name = "category_name", nullable = false)
  private String name;


  @JsonIgnore
  @OneToMany(fetch = FetchType.LAZY, mappedBy = "category", cascade = CascadeType.ALL)
  private Set<Product> product = new HashSet<Product>();

  

  public String getName() {
    return name;
  }

  public void setName(String name) {
    this.name = name;
  }

  public Integer getId() {
    return id;
  }

  public void setId(Integer id) {
    this.id = id;
  }

  public Set<Product> getProduct() {
    return product;
  }

  public void setProduct(Set<Product> product) {
    this.product = product;
  }

  public Set<Product> getProducts() {
    return product;
  }

  public void setProducts(Set<Product> product) {
    this.product = product;
  }

  @Override
  public int hashCode() {
    final int prime = 31;
    int result = 1;
    result = prime * result + ((id == null) ? 0 : id.hashCode());
    result = prime * result + ((name == null) ? 0 : name.hashCode());
    result = prime * result + ((product == null) ? 0 : product.hashCode());
    return result;
  }

  @Override
  public boolean equals(Object obj) {
    if (this == obj) return true;
    if (obj == null) return false;
    if (getClass() != obj.getClass()) return false;
    Category other = (Category) obj;
    if (id == null) {
      if (other.id != null) return false;
    } else if (!id.equals(other.id)) return false;
    if (name == null) {
      if (other.name != null) return false;
    } else if (!name.equals(other.name)) return false;
    if (product == null) {
      if (other.product != null) return false;
    } else if (!product.equals(other.product)) return false;
    return true;
  }

  public Category(Integer id, @NotNull String name, Set<Product> products) {
    this.id = id;
    this.name = name;
    this.product = products;
  }

  public Category() {}
}
