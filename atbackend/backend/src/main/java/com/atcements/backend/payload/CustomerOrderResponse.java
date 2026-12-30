package com.atcements.backend.payload;

import com.atcements.backend.model.CustomerOrder;
import com.atcements.backend.model.CustomerOrderItem;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

public class CustomerOrderResponse {

    private Long id;
    private String orderNumber;
    private String customerName;
    private String emailAddress;
    private String phoneNumber;
    private String addressLine;
    private String pincode;
    private String country;
    private String paymentMethod;
    private String status;
    private Integer totalBags;
    private BigDecimal subtotal;
    private BigDecimal discountAmount;
    private BigDecimal shippingCharge;
    private BigDecimal totalAmount;
    private LocalDateTime createdAt;
    private List<ItemResponse> items;

    public static class ItemResponse {
        private Long id;
        private Integer productId;
        private String productName;
        private String categoryName;
        private String image;
        private BigDecimal unitPrice;
        private Integer quantity;
        private BigDecimal lineTotal;

        public static ItemResponse fromEntity(CustomerOrderItem item) {
            ItemResponse r = new ItemResponse();
            r.id = item.getId();
            r.productId = item.getProductId();
            r.productName = item.getProductName();
            r.categoryName = item.getCategoryName();
            r.image = item.getImage();
            r.unitPrice = item.getUnitPrice();
            r.quantity = item.getQuantity();
            r.lineTotal = item.getLineTotal();
            return r;
        }

        public Long getId() { return id; }
        public Integer getProductId() { return productId; }
        public String getProductName() { return productName; }
        public String getCategoryName() { return categoryName; }
        public String getImage() { return image; }
        public BigDecimal getUnitPrice() { return unitPrice; }
        public Integer getQuantity() { return quantity; }
        public BigDecimal getLineTotal() { return lineTotal; }
    }

    public static CustomerOrderResponse fromEntity(CustomerOrder order) {
        CustomerOrderResponse r = new CustomerOrderResponse();
        r.id = order.getId();
        r.orderNumber = order.getOrderNumber();
        r.customerName = order.getCustomerName();
        r.emailAddress = order.getEmailAddress();
        r.phoneNumber = order.getPhoneNumber();
        r.addressLine = order.getAddressLine();
        r.pincode = order.getPincode();
        r.country = order.getCountry();
        r.paymentMethod = order.getPaymentMethod();
        r.status = order.getStatus();
        r.totalBags = order.getTotalBags();
        r.subtotal = order.getSubtotal();
        r.discountAmount = order.getDiscountAmount();
        r.shippingCharge = order.getShippingCharge();
        r.totalAmount = order.getTotalAmount();
        r.createdAt = order.getCreatedAt();
        r.items = order.getItems().stream()
                .map(ItemResponse::fromEntity)
                .collect(Collectors.toList());
        return r;
    }

    public Long getId() { return id; }
    public String getOrderNumber() { return orderNumber; }
    public String getCustomerName() { return customerName; }
    public String getEmailAddress() { return emailAddress; }
    public String getPhoneNumber() { return phoneNumber; }
    public String getAddressLine() { return addressLine; }
    public String getPincode() { return pincode; }
    public String getCountry() { return country; }
    public String getPaymentMethod() { return paymentMethod; }
    public String getStatus() { return status; }
    public Integer getTotalBags() { return totalBags; }
    public BigDecimal getSubtotal() { return subtotal; }
    public BigDecimal getDiscountAmount() { return discountAmount; }
    public BigDecimal getShippingCharge() { return shippingCharge; }
    public BigDecimal getTotalAmount() { return totalAmount; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public List<ItemResponse> getItems() { return items; }
}
