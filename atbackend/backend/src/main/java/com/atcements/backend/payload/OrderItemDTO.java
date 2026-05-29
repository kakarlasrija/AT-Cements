package com.atcements.backend.payload;

import java.util.List;

import jakarta.validation.constraints.NotNull;

public class OrderItemDTO {

    private List<ProductDTO> product;

    @NotNull
    private Integer quantity;

    public List<ProductDTO> getProduct() {
        return product;
    }

    public void setProduct(List<ProductDTO> product) {
        this.product = product;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public OrderItemDTO() {
    }

    public OrderItemDTO(List<ProductDTO> product, @NotNull Integer quantity) {
        this.product = product;
        this.quantity = quantity;
    }

}
