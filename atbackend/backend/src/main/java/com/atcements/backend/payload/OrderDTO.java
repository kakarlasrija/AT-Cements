package com.atcements.backend.payload;

import java.math.BigDecimal;
import java.util.List;

public class OrderDTO {

    private List<OrderItemDTO> orderItems;

    private BigDecimal total;

    private BigDecimal amount;

    public List<OrderItemDTO> getOrderItems() {
        return orderItems;
    }

    public void setOrderItems(List<OrderItemDTO> orderItems) {
        this.orderItems = orderItems;
    }

    public BigDecimal getTotal() {
        return total;
    }

    public void setTotal(BigDecimal total) {
        this.total = total;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public void setAmount(BigDecimal amount) {
        this.amount = amount;
    }

    public OrderDTO() {
    }

    public OrderDTO(List<OrderItemDTO> orderItems, BigDecimal total, BigDecimal amount) {
        this.orderItems = orderItems;
        this.total = total;
        this.amount = amount;
    }

}
