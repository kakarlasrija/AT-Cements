package com.atcements.backend.model;

import java.math.BigDecimal;
import java.util.HashSet;
import java.util.Set;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
// import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "Orders")
public class OrderPayment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "Total", nullable = false)
    private BigDecimal total;

    @Column(name = "Amount", nullable = false)
    private BigDecimal amount;

    @JsonIgnore
    @OneToMany(fetch = FetchType.LAZY, cascade = CascadeType.ALL)
    @JoinColumn(name = "cart_id")
    // Cart cart;
    private Set<Cart> orderItems = new HashSet<>();

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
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

    // public OrderPayment(Integer id, BigDecimal total, BigDecimal amount) {
    // this.id = id;
    // this.total = total;
    // this.amount = amount;
    // }

    public OrderPayment() {
    }

    public Set<Cart> getOrderItems() {
        return orderItems;
    }

    public void setOrderItems(Set<Cart> orderItems) {
        this.orderItems = orderItems;
    }

    public OrderPayment(Integer id, BigDecimal total, BigDecimal amount, Set<Cart> orderItems) {
        this.id = id;
        this.total = total;
        this.amount = amount;
        this.orderItems = orderItems;
    }

}
