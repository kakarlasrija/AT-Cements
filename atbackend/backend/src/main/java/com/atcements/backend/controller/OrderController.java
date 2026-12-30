package com.atcements.backend.controller;

import com.atcements.backend.Repository.CustomerOrderRepository;
import com.atcements.backend.Repository.ProductRepository;
import com.atcements.backend.Repository.UserRepository;
import com.atcements.backend.model.CustomerOrder;
import com.atcements.backend.model.CustomerOrderItem;
import com.atcements.backend.model.Product;
import com.atcements.backend.model.User;
import com.atcements.backend.payload.CreateOrderRequest;
import com.atcements.backend.payload.CustomerOrderResponse;
import com.atcements.backend.payload.MessageResponse;
import com.atcements.backend.security.service.UserDetailsImpl;
import jakarta.validation.Valid;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.time.Year;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = { "http://localhost:8085", "http://localhost:3000" }, allowCredentials = "true", maxAge = 3600)
@RestController
@RequestMapping("/api/Orders")
public class OrderController {

    private static final BigDecimal FREE_SHIPPING_THRESHOLD = new BigDecimal("20000.00");
    private static final BigDecimal FLAT_SHIPPING_CHARGE = new BigDecimal("300.00");

    @Autowired
    private CustomerOrderRepository orderRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping
    @Transactional
    public ResponseEntity<?> createOrder(
            @Valid @RequestBody CreateOrderRequest request,
            Authentication authentication) {

        User user = resolveAuthenticatedUser(authentication);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new MessageResponse("Authentication required to place an order"));
        }

        CustomerOrder order = new CustomerOrder();
        order.setUser(user);
        order.setOrderNumber(generateOrderNumber());
        order.setCustomerName(request.getName().trim());
        order.setEmailAddress(request.getEmailAddress().trim());
        order.setPhoneNumber(request.getPhoneNumber().trim());
        order.setAddressLine(request.getAddress1().trim());
        order.setPincode(request.getPincode().trim());
        order.setCountry(request.getCountry().trim());
        order.setPaymentMethod(request.getPayment().trim().toUpperCase());
        order.setStatus("CONFIRMED");
        order.setCreatedAt(LocalDateTime.now());

        BigDecimal subtotal = BigDecimal.ZERO;
        int totalBags = 0;

        for (CreateOrderRequest.OrderLineRequest line : request.getItems()) {
            Optional<Product> productOpt = productRepository.findById(line.getProductId());
            if (productOpt.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(new MessageResponse("Product not found for ID: " + line.getProductId()));
            }

            Product product = productOpt.get();
            int qty = line.getQuantity();
            BigDecimal unitPrice = product.getPrice();
            BigDecimal lineTotal = unitPrice.multiply(BigDecimal.valueOf(qty)).setScale(2, RoundingMode.HALF_UP);

            CustomerOrderItem item = new CustomerOrderItem();
            item.setProductId(product.getId());
            item.setProductName(product.getName());
            item.setCategoryName(product.getCategory() != null ? product.getCategory().getName() : "Cement");
            item.setImage(product.getImage());
            item.setUnitPrice(unitPrice);
            item.setQuantity(qty);
            item.setLineTotal(lineTotal);

            order.addItem(item);
            subtotal = subtotal.add(lineTotal);
            totalBags += qty;
        }

        BigDecimal discountRate = BigDecimal.ZERO;
        if (totalBags >= 500) {
            discountRate = new BigDecimal("0.05");
        } else if (totalBags >= 200) {
            discountRate = new BigDecimal("0.02");
        }

        BigDecimal discountAmount = subtotal.multiply(discountRate).setScale(2, RoundingMode.HALF_UP);
        BigDecimal discountedSubtotal = subtotal.subtract(discountAmount);
        BigDecimal shippingCharge = discountedSubtotal.compareTo(FREE_SHIPPING_THRESHOLD) >= 0
                ? BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP)
                : FLAT_SHIPPING_CHARGE;
        BigDecimal totalAmount = discountedSubtotal.add(shippingCharge).setScale(2, RoundingMode.HALF_UP);

        order.setTotalBags(totalBags);
        order.setSubtotal(subtotal.setScale(2, RoundingMode.HALF_UP));
        order.setDiscountAmount(discountAmount);
        order.setShippingCharge(shippingCharge);
        order.setTotalAmount(totalAmount);

        CustomerOrder saved = orderRepository.save(order);
        return ResponseEntity.status(HttpStatus.CREATED).body(CustomerOrderResponse.fromEntity(saved));
    }

    @GetMapping("/my")
    public ResponseEntity<?> getMyOrders(Authentication authentication) {
        User user = resolveAuthenticatedUser(authentication);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new MessageResponse("Authentication required"));
        }

        List<CustomerOrderResponse> responses = orderRepository
                .findByUserIdOrderByCreatedAtDesc(user.getId())
                .stream()
                .map(CustomerOrderResponse::fromEntity)
                .collect(Collectors.toList());

        return ResponseEntity.ok(responses);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getOrderById(@PathVariable Long id, Authentication authentication) {
        User user = resolveAuthenticatedUser(authentication);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new MessageResponse("Authentication required"));
        }

        Optional<CustomerOrder> orderOpt = orderRepository.findByIdAndUserId(id, user.getId());
        if (orderOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new MessageResponse("Order not found"));
        }

        return ResponseEntity.ok(CustomerOrderResponse.fromEntity(orderOpt.get()));
    }

    @PatchMapping("/{id}/cancel")
    @Transactional
    public ResponseEntity<?> cancelOrder(@PathVariable Long id, Authentication authentication) {
        User user = resolveAuthenticatedUser(authentication);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new MessageResponse("Authentication required"));
        }

        Optional<CustomerOrder> orderOpt = orderRepository.findByIdAndUserId(id, user.getId());
        if (orderOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new MessageResponse("Order not found"));
        }

        CustomerOrder order = orderOpt.get();
        if ("CANCELLED".equalsIgnoreCase(order.getStatus())) {
            return ResponseEntity.badRequest().body(new MessageResponse("Order is already cancelled"));
        }
        if ("DELIVERED".equalsIgnoreCase(order.getStatus()) || "DISPATCHED".equalsIgnoreCase(order.getStatus())) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Cannot cancel an order that has already shipped"));
        }

        order.setStatus("CANCELLED");
        CustomerOrder saved = orderRepository.save(order);
        return ResponseEntity.ok(CustomerOrderResponse.fromEntity(saved));
    }

    private User resolveAuthenticatedUser(Authentication authentication) {
        if (authentication == null || !(authentication.getPrincipal() instanceof UserDetailsImpl details)) {
            return null;
        }
        return userRepository.findById(details.getId()).orElse(null);
    }

    private String generateOrderNumber() {
        String shortId = UUID.randomUUID().toString().replace("-", "").substring(0, 6).toUpperCase();
        return "ATC-" + Year.now().getValue() + "-" + shortId;
    }
}
