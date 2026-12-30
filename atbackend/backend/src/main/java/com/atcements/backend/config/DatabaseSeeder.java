package com.atcements.backend.config;

import com.atcements.backend.Repository.CategoryRepository;
import com.atcements.backend.Repository.ProductRepository;
import com.atcements.backend.Repository.RoleRepository;
import com.atcements.backend.model.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.*;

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

        // 3. Seed Products
        if (productRepository.count() == 0) {
            Category opc53 = categoryRepository.findByName("OPC Grade 53").orElseThrow();
            Category opc43 = categoryRepository.findByName("OPC Grade 43").orElseThrow();
            Category ppc = categoryRepository.findByName("PPC").orElseThrow();
            Category psc = categoryRepository.findByName("PSC").orElseThrow();
            Category white = categoryRepository.findByName("White Cement").orElseThrow();
            Category specialty = categoryRepository.findByName("Specialty Cement").orElseThrow();

            List<Product> products = new ArrayList<>();

            // 1. UltraTech Cement OPC Grade 53
            products.add(new Product(null, "UltraTech Cement OPC Grade 53", 
                "Heavy structural casting (Beams, Slabs). Premium high initial strength cement.", 
                new BigDecimal("455.00"), "ultratech.jpg", 100, opc53));

            // 2. UltraTech Cement PPC (Premium Blend)
            products.add(new Product(null, "UltraTech Cement PPC (Premium Blend)", 
                "General residential framing & masonry. High durability fly-ash blend.", 
                new BigDecimal("350.00"), "Ultrabag.jpg", 100, ppc));

            // 3. Ambuja Cements Kawach (Waterproof PPC)
            products.add(new Product(null, "Ambuja Cements Kawach (Waterproof PPC)", 
                "Foundations, basements, water-shielding. Specially formulated water-repellent cement.", 
                new BigDecimal("390.00"), "ambuja.jpg", 100, ppc));

            // 4. Ambuja Cements OPC Grade 53
            products.add(new Product(null, "Ambuja Cements OPC Grade 53", 
                "High-load reinforcement concrete (RCC). Outstanding strength and durability.", 
                new BigDecimal("435.00"), "ambuja.jpg", 100, opc53));

            // 5. ACC Limited Gold Water Shield
            products.add(new Product(null, "ACC Limited Gold Water Shield", 
                "Moisture-prone wall plastering & roofing. Water shielding composition.", 
                new BigDecimal("400.00"), "acc.jpg", 100, ppc));

            // 6. ACC Limited Concrete+ (Premium PPC)
            products.add(new Product(null, "ACC Limited Concrete+ (Premium PPC)", 
                "High-density structural foundation work.", 
                new BigDecimal("360.00"), "acc.jpg", 100, ppc));

            // 7. Shree Cement Roofon
            products.add(new Product(null, "Shree Cement Roofon", 
                "Specialized roof slab casting. High performance builder's grade.", 
                new BigDecimal("390.00"), "Cement-scaled.jpg", 100, ppc));

            // 8. Shree Cement Jung Rodhak (PPC)
            products.add(new Product(null, "Shree Cement Jung Rodhak (PPC)", 
                "Corrosion-resistant coastal building. Ideal for damp atmospheres.", 
                new BigDecimal("330.00"), "Cement-scaled.jpg", 100, ppc));

            // 9. Dalmia Bharat Dalmia Infra (OPC 53)
            products.add(new Product(null, "Dalmia Bharat Dalmia Infra (OPC 53)", 
                "Massive infrastructure, highways, bridges. Available in Bulk/Loose format.", 
                new BigDecimal("6600.00"), "c1.jpg", 50, opc53));

            // 10. Dalmia Bharat Dalmia Supreme
            products.add(new Product(null, "Dalmia Bharat Dalmia Supreme", 
                "Premium eco-friendly multi-story housing.", 
                new BigDecimal("340.00"), "c1.jpg", 100, ppc));

            // 11. JK Cement Super OPC Grade 53
            products.add(new Product(null, "JK Cement Super OPC Grade 53", 
                "Commercial high-rises and pre-cast blocks.", 
                new BigDecimal("420.00"), "birla.jpg", 100, opc53));

            // 12. JK Cement White Cement
            products.add(new Product(null, "JK Cement White Cement", 
                "Architectural wall finishes, tile grouting, and artistic applications.", 
                new BigDecimal("900.00"), "birla.jpg", 100, white));

            // 13. JK Lakshmi Cement Pro+ Eco Cement
            products.add(new Product(null, "JK Lakshmi Cement Pro+ Eco Cement", 
                "Low-carbon environmental concrete framing.", 
                new BigDecimal("345.00"), "birla.jpg", 100, ppc));

            // 14. The Ramco Cements Ramco Supergrade (PPC)
            products.add(new Product(null, "The Ramco Cements Ramco Supergrade (PPC)", 
                "Coastal brickwork and outer wall plaster.", 
                new BigDecimal("370.00"), "RamcoBag.jpg", 100, ppc));

            // 15. India Cements Coromandel OPC 53
            products.add(new Product(null, "India Cements Coromandel OPC 53", 
                "Heavy industrial load-bearing walls.", 
                new BigDecimal("410.00"), "coromandel.jpg", 100, opc53));

            // 16. Nuvoco Vistas Concreto (Premium)
            products.add(new Product(null, "Nuvoco Vistas Concreto (Premium)", 
                "High-finish decorative & mirror concrete.", 
                new BigDecimal("380.00"), "c3.jpg", 100, ppc));

            // 17. Nuvoco Vistas Duraguard (PPC)
            products.add(new Product(null, "Nuvoco Vistas Duraguard (PPC)", 
                "General damp-proof residential masonry.", 
                new BigDecimal("325.00"), "c3.jpg", 100, ppc));

            // 18. Birla Corporation Birla Samrat Ultimate
            products.add(new Product(null, "Birla Corporation Birla Samrat Ultimate", 
                "Premium fly-ash blended concrete roofs.", 
                new BigDecimal("360.00"), "birla.jpg", 100, ppc));

            // 19. Orient Cement Birla A1 (PPC)
            products.add(new Product(null, "Orient Cement Birla A1 (PPC)", 
                "Mass standard concrete block masonry.", 
                new BigDecimal("320.00"), "birla.jpg", 100, ppc));

            // 20. My Home Industries Maha Solid HD (PSC)
            products.add(new Product(null, "My Home Industries Maha Solid HD (PSC)", 
                "Chemical/Sulfate-resistant underground work.", 
                new BigDecimal("335.00"), "mahabag.jpg", 100, psc));

            // 21. Penna Cement Penna Premium (OPC 53)
            products.add(new Product(null, "Penna Cement Penna Premium (OPC 53)", 
                "Heavy structural column installations.", 
                new BigDecimal("400.00"), "penna-cement.jpg", 100, opc53));

            // 22. JSW Cement Portland Slag (PSC)
            products.add(new Product(null, "JSW Cement Portland Slag (PSC)", 
                "Marine infrastructure, dams, sewage plants.", 
                new BigDecimal("310.00"), "jsw.jpg", 100, psc));

            // 23. Heidelberg Materials India mycem Power (PPC)
            products.add(new Product(null, "Heidelberg Materials India mycem Power (PPC)", 
                "Rapid-setting structural columns.", 
                new BigDecimal("350.00"), "h1.jpg", 100, ppc));

            // 24. Wonder Cement OPC Grade 43
            products.add(new Product(null, "Wonder Cement OPC Grade 43", 
                "Internal floor leveling and basic brick mortar.", 
                new BigDecimal("300.00"), "Cement-scaled.jpg", 100, opc43));

            // 25. Prism Johnson Prism Champion (PPC)
            products.add(new Product(null, "Prism Johnson Prism Champion (PPC)", 
                "Rural housing and non-structural brickwork.", 
                new BigDecimal("315.00"), "Cement-scaled.jpg", 100, ppc));

            // US / NA Brands (Prices in USD converted approx, or stored directly as value, e.g. 19.50)
            // 26. Amrize OneCem (Portland Limestone)
            products.add(new Product(null, "Amrize OneCem (Portland Limestone)", 
                "Low-carbon retail/commercial building. Eco-friendly solution.", 
                new BigDecimal("19.00"), "Cement-scaled.jpg", 100, specialty));

            // 27. Amrize Type I/II Portland Bulk
            products.add(new Product(null, "Amrize Type I/II Portland Bulk", 
                "Highway concrete paving, airport runways.", 
                new BigDecimal("150.00"), "Cement-scaled.jpg", 100, specialty));

            // 28. Heidelberg Materials NA EcoCem
            products.add(new Product(null, "Heidelberg Materials NA EcoCem (Low-Carbon)", 
                "High-durability sustainable foundations.", 
                new BigDecimal("19.50"), "Cement-scaled.jpg", 100, specialty));

            // 29. Heidelberg Materials NA Type III
            products.add(new Product(null, "Heidelberg Materials NA Type III (High Early)", 
                "Cold weather casting, fast-track highway construction.", 
                new BigDecimal("165.00"), "Cement-scaled.jpg", 100, specialty));

            // 30. Cemex USA Vertua (Low-CO2 Cement)
            products.add(new Product(null, "Cemex USA Vertua (Low-CO2)", 
                "Environmentally-certified green building applications.", 
                new BigDecimal("20.50"), "Cement-scaled.jpg", 100, specialty));

            // 31. Cemex USA Type I/II Portland
            products.add(new Product(null, "Cemex USA Type I/II Portland", 
                "General high-rise structural skeletons.", 
                new BigDecimal("145.00"), "Cement-scaled.jpg", 100, specialty));

            // 32. Ash Grove Cement Duracem
            products.add(new Product(null, "Ash Grove Cement Duracem (Slag Blended)", 
                "Marine piers, aggressive chemical soil applications.", 
                new BigDecimal("18.00"), "Cement-scaled.jpg", 100, psc));

            // 33. Ash Grove Cement Type I/II General Utility
            products.add(new Product(null, "Ash Grove Cement Type I/II General Utility", 
                "Residential driveways, sidewalks, stairs.", 
                new BigDecimal("17.50"), "Cement-scaled.jpg", 100, specialty));

            // 34. Buzzi Unicem USA Type I/II General Purpose
            products.add(new Product(null, "Buzzi Unicem USA Type I/II General Purpose", 
                "Large civil engineering infrastructure projects.", 
                new BigDecimal("142.50"), "Cement-scaled.jpg", 100, specialty));

            // 35. Argos Superwool Masonry (Type N)
            products.add(new Product(null, "Argos Superwool Masonry (Type N)", 
                "High-yield mortar mix for professional bricklaying.", 
                new BigDecimal("14.75"), "Cement-scaled.jpg", 100, specialty));

            // 36. Eagle Materials Texas Lehigh Type I/II
            products.add(new Product(null, "Eagle Materials Texas Lehigh Type I/II", 
                "Structural regional framing (Texas hub).", 
                new BigDecimal("137.50"), "Cement-scaled.jpg", 100, specialty));

            // 37. Martin Marietta Type I/II General Portland
            products.add(new Product(null, "Martin Marietta Type I/II General Portland", 
                "Commercial ready-mix batching feed.", 
                new BigDecimal("145.00"), "Cement-scaled.jpg", 100, specialty));

            // 38. National Cement Company Type I/II Low-Alkali
            products.add(new Product(null, "National Cement Company Type I/II Low-Alkali", 
                "West Coast structural road framing.", 
                new BigDecimal("155.00"), "Cement-scaled.jpg", 100, specialty));

            // 39. Monarch Cement Company General Purpose Portland
            products.add(new Product(null, "Monarch Cement Company General Purpose Portland", 
                "Midwest residential structural builds.", 
                new BigDecimal("17.00"), "Cement-scaled.jpg", 100, specialty));

            // 40. St. Marys Cement Type V (Sulfate Resistant)
            products.add(new Product(null, "St. Marys Cement Type V (Sulfate Resistant)", 
                "High-alkali soil foundation structures.", 
                new BigDecimal("170.00"), "Cement-scaled.jpg", 100, specialty));

            // 41. CalPortland PLC Type IL (Limestone)
            products.add(new Product(null, "CalPortland PLC Type IL (Limestone)", 
                "West Coast LEED-certified green framing.", 
                new BigDecimal("19.75"), "Cement-scaled.jpg", 100, specialty));

            // 42. Roanoke Cement Type I/II Portland
            products.add(new Product(null, "Roanoke Cement Type I/II Portland", 
                "Mid-Atlantic residential concrete pouring.", 
                new BigDecimal("18.00"), "Cement-scaled.jpg", 100, specialty));

            // 43. Giant Cement Type I/II General Purpose
            products.add(new Product(null, "Giant Cement Type I/II General Purpose", 
                "East Coast urban structural framework.", 
                new BigDecimal("147.50"), "Cement-scaled.jpg", 100, specialty));

            // 44. Federal White Cement White Portland Cement
            products.add(new Product(null, "Federal White Cement White Portland", 
                "Architectural casting, premium decorative finishes.", 
                new BigDecimal("37.00"), "Cement-scaled.jpg", 100, white));

            // 45. Continental Cement Type IL Blended Cement
            products.add(new Product(null, "Continental Cement Type IL Blended Cement", 
                "Low-carbon state transport project works.", 
                new BigDecimal("147.50"), "Cement-scaled.jpg", 100, specialty));

            // 46. GCC (Chihuahua) Type I/II General Portland
            products.add(new Product(null, "GCC (Chihuahua) Type I/II General Portland", 
                "Arid Southwest structural masonry.", 
                new BigDecimal("17.50"), "Cement-scaled.jpg", 100, specialty));

            // 47. Nevada Cement Company Type II/V Sulfate Resistant
            products.add(new Product(null, "Nevada Cement Company Type II/V", 
                "Desert foundations and drainage canals.", 
                new BigDecimal("160.00"), "Cement-scaled.jpg", 100, specialty));

            // 48. Alamo Cement Company Type I/II Portland
            products.add(new Product(null, "Alamo Cement Company Type I/II Portland", 
                "South Texas municipal concrete systems.", 
                new BigDecimal("137.50"), "Cement-scaled.jpg", 100, specialty));

            // 49. QUIKRETE Portland Cement Type I/II
            products.add(new Product(null, "QUIKRETE Portland Cement Type I/II", 
                "General DIY batching, structural patching.", 
                new BigDecimal("18.50"), "Cement-scaled.jpg", 100, specialty));

            // 50. Sublime Systems Sublime Cement (Zero-Carbon)
            products.add(new Product(null, "Sublime Systems Sublime Cement (Zero-Carbon)", 
                "Ultra-premium next-gen zero-clinker pilot.", 
                new BigDecimal("260.00"), "Cement-scaled.jpg", 100, specialty));

            productRepository.saveAll(products);
            System.out.println("Successfully seeded 50 cement products!");
        }
    }
}
