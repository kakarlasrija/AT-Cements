package com.atcements.backend.config;

import com.atcements.backend.Repository.CategoryRepository;
import com.atcements.backend.Repository.ProductRepository;
import com.atcements.backend.Repository.RoleRepository;
import com.atcements.backend.model.*;
import java.math.BigDecimal;
import java.util.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private com.atcements.backend.Repository.UserRepository userRepository;

    @Autowired
    private org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        // 1. Seed Roles
        if (roleRepository.count() == 0) {
            roleRepository.save(new Role(ERole.ROLE_USER));
            roleRepository.save(new Role(ERole.ROLE_ADMIN));
            System.out.println("Seeded database roles: ROLE_USER and ROLE_ADMIN");
        }

        // 1b. Seed default User (admin/password123)
        if (userRepository.count() == 0) {
            Role adminRole = roleRepository.findByName(ERole.ROLE_ADMIN).orElseThrow();
            Role userRole = roleRepository.findByName(ERole.ROLE_USER).orElseThrow();
            Set<Role> roles = new HashSet<>();
            roles.add(adminRole);
            roles.add(userRole);

            User adminUser = new User(
                null,
                "admin",
                "admin@atcements.com",
                passwordEncoder.encode("password123"),
                9876543210L,
                "AT Cements Corporate Office, Hyderabad",
                roles
            );
            userRepository.save(adminUser);
            System.out.println("Seeded default admin user: admin / password123");
        }

        // 2. Seed Categories
        if (categoryRepository.count() == 0) {
            categoryRepository.save(new Category(null, "OPC Grade 53", new HashSet<>()));
            categoryRepository.save(new Category(null, "OPC Grade 43", new HashSet<>()));
            categoryRepository.save(new Category(null, "PPC", new HashSet<>()));
            categoryRepository.save(new Category(null, "PSC", new HashSet<>()));
            categoryRepository.save(new Category(null, "White Cement", new HashSet<>()));
            categoryRepository.save(new Category(null, "Specialty Cement", new HashSet<>()));
            System.out.println("Seeded product categories");
        }

        // 3. Seed Products if empty
        if (productRepository.count() == 0) {
            Category opc53 = categoryRepository.findByName("OPC Grade 53").orElseThrow();
            Category opc43 = categoryRepository.findByName("OPC Grade 43").orElseThrow();
            Category ppc = categoryRepository.findByName("PPC").orElseThrow();
            Category psc = categoryRepository.findByName("PSC").orElseThrow();
            Category white = categoryRepository.findByName("White Cement").orElseThrow();
            Category specialty = categoryRepository.findByName("Specialty Cement").orElseThrow();

            List<Product> products = new ArrayList<>();

            products.add(new Product(null, "UltraTech Cement OPC Grade 53",
                "Heavy structural casting (Beams, Slabs). High initial compressive strength.",
                new BigDecimal("455.00"), "Ultrabag.jpg", 100, opc53));
            products.add(new Product(null, "UltraTech Cement PPC (Premium Blend)",
                "General residential framing & masonry. High durability fly-ash blend.",
                new BigDecimal("350.00"), "Ultrabag.jpg", 100, ppc));
            products.add(new Product(null, "Ambuja Cements Kawach (Waterproof PPC)",
                "Foundations, basements, water-shielding. Specially formulated water-repellent cement.",
                new BigDecimal("390.00"), "ambuja.jpg", 100, ppc));
            products.add(new Product(null, "Ambuja Cements OPC Grade 53",
                "High-load reinforcement concrete (RCC). Outstanding strength and durability.",
                new BigDecimal("435.00"), "ambuja.jpg", 100, opc53));
            products.add(new Product(null, "ACC Limited Gold Water Shield",
                "Moisture-prone wall plastering & roofing. Water shielding composition.",
                new BigDecimal("400.00"), "acc.jpg", 100, ppc));
            products.add(new Product(null, "ACC Limited Concrete+ (Premium PPC)",
                "High-density structural foundation work.",
                new BigDecimal("360.00"), "acc.jpg", 100, ppc));
            products.add(new Product(null, "Shree Cement Roofon",
                "Specialized roof slab casting. High performance builder grade.",
                new BigDecimal("390.00"), "aboutcement1.jpg", 100, ppc));
            products.add(new Product(null, "Shree Cement Jung Rodhak (PPC)",
                "Corrosion-resistant coastal building. Ideal for damp atmospheres.",
                new BigDecimal("330.00"), "aboutcement.jpg", 100, ppc));
            products.add(new Product(null, "Dalmia Bharat Dalmia Infra (OPC 53)",
                "Massive infrastructure, highways, bridges. Available in bulk or loose format.",
                new BigDecimal("6600.00"), "plant_bright.jpg", 50, opc53));
            products.add(new Product(null, "Dalmia Bharat Dalmia Supreme",
                "Eco-friendly multi-story housing structural blend.",
                new BigDecimal("340.00"), "mill_operations.jpg", 100, ppc));
            products.add(new Product(null, "JK Cement Super OPC Grade 53",
                "Commercial high-rises and pre-cast blocks.",
                new BigDecimal("420.00"), "lab_testing.jpg", 100, opc53));
            products.add(new Product(null, "JK Cement White Cement",
                "Architectural wall finishes, tile grouting, and exposed concrete surfaces.",
                new BigDecimal("900.00"), "arch_bright.jpg", 100, white));
            products.add(new Product(null, "JK Lakshmi Cement Pro+ Eco Cement",
                "Low-carbon environmental concrete framing.",
                new BigDecimal("345.00"), "mill_operations.jpg", 100, ppc));
            products.add(new Product(null, "The Ramco Cements Ramco Supergrade (PPC)",
                "Coastal brickwork and outer wall plaster.",
                new BigDecimal("370.00"), "RamcoBag.jpg", 100, ppc));
            products.add(new Product(null, "India Cements Coromandel OPC 53",
                "Heavy industrial load-bearing walls.",
                new BigDecimal("410.00"), "coromandel.jpg", 100, opc53));
            products.add(new Product(null, "Nuvoco Vistas Concreto (Premium)",
                "High-finish decorative & smooth architectural concrete.",
                new BigDecimal("380.00"), "arch_bright.jpg", 100, ppc));
            products.add(new Product(null, "Nuvoco Vistas Duraguard (PPC)",
                "General damp-proof residential masonry.",
                new BigDecimal("325.00"), "aboutcement1.jpg", 100, ppc));
            products.add(new Product(null, "Birla Corporation Birla Samrat Ultimate",
                "Fly-ash blended concrete roofs and slabs.",
                new BigDecimal("360.00"), "birla.jpg", 100, ppc));
            products.add(new Product(null, "Orient Cement Birla A1 (PPC)",
                "Standard concrete block masonry and framing.",
                new BigDecimal("320.00"), "birla.jpg", 100, ppc));
            products.add(new Product(null, "My Home Industries Maha Solid HD (PSC)",
                "Chemical and sulfate-resistant underground work.",
                new BigDecimal("335.00"), "mahabag.jpg", 100, psc));
            products.add(new Product(null, "Penna Cement Penna Premium (OPC 53)",
                "Heavy structural column installations.",
                new BigDecimal("400.00"), "penna-cement.jpg", 100, opc53));
            products.add(new Product(null, "JSW Cement Portland Slag (PSC)",
                "Marine infrastructure, dams, sewage plants.",
                new BigDecimal("310.00"), "jsw.jpg", 100, psc));
            products.add(new Product(null, "Heidelberg Materials India mycem Power (PPC)",
                "Rapid-setting structural columns.",
                new BigDecimal("350.00"), "lab_testing.jpg", 100, ppc));
            products.add(new Product(null, "Wonder Cement OPC Grade 43",
                "Internal floor leveling and basic brick mortar.",
                new BigDecimal("300.00"), "aboutcement.jpg", 100, opc43));
            products.add(new Product(null, "Prism Johnson Prism Champion (PPC)",
                "Rural housing and general brickwork.",
                new BigDecimal("315.00"), "aboutcement1.jpg", 100, ppc));

            products.add(new Product(null, "Amrize OneCem (Portland Limestone)",
                "Low-carbon retail and commercial building.",
                new BigDecimal("19.00"), "mill_operations.jpg", 100, specialty));
            products.add(new Product(null, "Amrize Type I/II Portland Bulk",
                "Highway concrete paving, airport runways.",
                new BigDecimal("150.00"), "plant_bright.jpg", 100, specialty));
            products.add(new Product(null, "Heidelberg Materials NA EcoCem (Low-Carbon)",
                "High-durability sustainable foundations.",
                new BigDecimal("19.50"), "mill_operations.jpg", 100, specialty));
            products.add(new Product(null, "Heidelberg Materials NA Type III (High Early)",
                "Cold weather casting, fast-track highway construction.",
                new BigDecimal("165.00"), "lab_testing.jpg", 100, specialty));
            products.add(new Product(null, "Cemex USA Vertua (Low-CO2)",
                "Environmentally-certified green building applications.",
                new BigDecimal("20.50"), "mill_operations.jpg", 100, specialty));
            products.add(new Product(null, "Cemex USA Type I/II Portland",
                "General high-rise structural skeletons.",
                new BigDecimal("145.00"), "arch_bright.jpg", 100, specialty));
            products.add(new Product(null, "Ash Grove Cement Duracem (Slag Blended)",
                "Marine piers, aggressive chemical soil applications.",
                new BigDecimal("18.00"), "aboutcement.jpg", 100, psc));
            products.add(new Product(null, "Ash Grove Cement Type I/II General Utility",
                "Residential driveways, sidewalks, stairs.",
                new BigDecimal("17.50"), "aboutcement1.jpg", 100, specialty));
            products.add(new Product(null, "Buzzi Unicem USA Type I/II General Purpose",
                "Large civil engineering infrastructure projects.",
                new BigDecimal("142.50"), "plant_bright.jpg", 100, specialty));
            products.add(new Product(null, "Argos Superwool Masonry (Type N)",
                "High-yield mortar mix for professional bricklaying.",
                new BigDecimal("14.75"), "aboutcement1.jpg", 100, specialty));
            products.add(new Product(null, "Eagle Materials Texas Lehigh Type I/II",
                "Structural regional framing (Texas hub).",
                new BigDecimal("137.50"), "plant_bright.jpg", 100, specialty));
            products.add(new Product(null, "Martin Marietta Type I/II General Portland",
                "Commercial ready-mix batching feed.",
                new BigDecimal("145.00"), "mill_operations.jpg", 100, specialty));
            products.add(new Product(null, "National Cement Company Type I/II Low-Alkali",
                "West Coast structural road framing.",
                new BigDecimal("155.00"), "aboutcement.jpg", 100, specialty));
            products.add(new Product(null, "Monarch Cement Company General Purpose Portland",
                "Midwest residential structural builds.",
                new BigDecimal("17.00"), "aboutcement1.jpg", 100, specialty));
            products.add(new Product(null, "St. Marys Cement Type V (Sulfate Resistant)",
                "High-alkali soil foundation structures.",
                new BigDecimal("170.00"), "lab_testing.jpg", 100, specialty));
            products.add(new Product(null, "CalPortland PLC Type IL (Limestone)",
                "West Coast LEED-certified green framing.",
                new BigDecimal("19.75"), "arch_bright.jpg", 100, specialty));
            products.add(new Product(null, "Roanoke Cement Type I/II Portland",
                "Mid-Atlantic residential concrete pouring.",
                new BigDecimal("18.00"), "aboutcement1.jpg", 100, specialty));
            products.add(new Product(null, "Giant Cement Type I/II General Purpose",
                "East Coast urban structural framework.",
                new BigDecimal("147.50"), "plant_bright.jpg", 100, specialty));
            products.add(new Product(null, "Federal White Cement White Portland",
                "Architectural casting, decorative finishes.",
                new BigDecimal("37.00"), "arch_bright.jpg", 100, white));
            products.add(new Product(null, "Continental Cement Type IL Blended Cement",
                "Low-carbon state transport project works.",
                new BigDecimal("147.50"), "mill_operations.jpg", 100, specialty));
            products.add(new Product(null, "GCC (Chihuahua) Type I/II General Portland",
                "Arid Southwest structural masonry.",
                new BigDecimal("17.50"), "aboutcement.jpg", 100, specialty));
            products.add(new Product(null, "Nevada Cement Company Type II/V",
                "Desert foundations and drainage canals.",
                new BigDecimal("160.00"), "plant_bright.jpg", 100, specialty));
            products.add(new Product(null, "Alamo Cement Company Type I/II Portland",
                "South Texas municipal concrete systems.",
                new BigDecimal("137.50"), "mill_operations.jpg", 100, specialty));
            products.add(new Product(null, "QUIKRETE Portland Cement Type I/II",
                "General DIY batching, structural patching.",
                new BigDecimal("18.50"), "lab_testing.jpg", 100, specialty));
            products.add(new Product(null, "Sublime Systems Sublime Cement (Zero-Carbon)",
                "Zero-clinker low-carbon specialty cement.",
                new BigDecimal("260.00"), "arch_bright.jpg", 100, specialty));

            productRepository.saveAll(products);
            System.out.println("Successfully seeded 50 cement products with matched imagery!");
        }

        // 4. Repair any mismatched / unrelated images in existing MySQL rows
        fixProductImages();
    }

    private void fixProductImages() {
        List<Product> existing = productRepository.findAll();
        int updated = 0;
        Set<String> badImages = Set.of("c1.jpg", "c3.jpg", "h1.jpg", "Cement-scaled.jpg", "ultratech.jpg");

        for (Product p : existing) {
            String name = p.getName() != null ? p.getName().toLowerCase() : "";
            String current = p.getImage() != null ? p.getImage() : "";
            String target = resolveCorrectImage(name, current, badImages, p.getCategory());
            if (target != null && !target.equals(current)) {
                p.setImage(target);
                productRepository.save(p);
                updated++;
            }
        }
        if (updated > 0) {
            System.out.println("Updated " + updated + " product images to matched cement photos.");
        }
    }

    private String resolveCorrectImage(String name, String current, Set<String> badImages, Category category) {
        if (name.contains("ultratech")) return "Ultrabag.jpg";
        if (name.contains("ramco")) return "RamcoBag.jpg";
        if (name.contains("maha")) return "mahabag.jpg";
        if (name.contains("ambuja")) return "ambuja.jpg";
        if (name.contains("acc ")) return "acc.jpg";
        if (name.contains("coromandel")) return "coromandel.jpg";
        if (name.contains("penna")) return "penna-cement.jpg";
        if (name.contains("jsw")) return "jsw.jpg";
        if (name.contains("sagar")) return "SagarBag.jpg";
        if (name.contains("birla")) return "birla.jpg";

        // For JK, Dalmia, Shree, Nuvoco, Wonder, Prism, and NA brands: replace wrong/generic images
        if (name.contains("white") || name.contains("concreto") || name.contains("calportland") || name.contains("sublime") || name.contains("cemex usa type")) {
            return "arch_bright.jpg";
        }
        if (name.contains("roofon") || name.contains("duraguard") || name.contains("champion") || name.contains("utility") || name.contains("masonry") || name.contains("monarch") || name.contains("roanoke")) {
            return "aboutcement1.jpg";
        }
        if (name.contains("bulk") || name.contains("infra") || name.contains("buzzi") || name.contains("eagle") || name.contains("giant") || name.contains("nevada")) {
            return "plant_bright.jpg";
        }
        if (name.contains("eco") || name.contains("vertua") || name.contains("onecem") || name.contains("blended") || name.contains("martin") || name.contains("alamo") || name.contains("supreme")) {
            return "mill_operations.jpg";
        }
        if (name.contains("type iii") || name.contains("type v") || name.contains("quikrete") || name.contains("mycem") || name.contains("jk cement super")) {
            return "lab_testing.jpg";
        }
        if (badImages.contains(current) || current.isBlank() || name.contains("jk ")) {
            if (category != null && "White Cement".equalsIgnoreCase(category.getName())) {
                return "arch_bright.jpg";
            }
            return "aboutcement.jpg";
        }
        return current;
    }
}
