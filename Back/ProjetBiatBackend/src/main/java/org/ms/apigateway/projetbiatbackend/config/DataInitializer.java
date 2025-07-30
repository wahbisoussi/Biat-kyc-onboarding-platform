package org.ms.apigateway.projetbiatbackend.config;

import org.ms.apigateway.projetbiatbackend.entity.Admin;
import org.ms.apigateway.projetbiatbackend.repository.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private AdminRepository adminRepository;

    @Override
    public void run(String... args) throws Exception {
        // Create default admin if it doesn't exist
                        if (adminRepository.findByEmail("soussi.wahbi@life.fr").isEmpty()) {
                    Admin defaultAdmin = Admin.builder()
                            .nom("Soussi")
                            .prenom("Wahbi")
                            .email("soussi.wahbi@life.fr")
                            .motDePasse("biat123+")
                            .telephone("+216")
                            .build();
            
            adminRepository.save(defaultAdmin);
            System.out.println("Default admin user created successfully!");
        }
    }
} 