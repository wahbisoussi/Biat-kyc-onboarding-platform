package org.ms.apigateway.projetbiatbackend.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class FileServerConfig implements WebMvcConfigurer {
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        String uploadDir = "D:/ProjetBIAT/Back/ProjetBiatBackend/uploads/documents/";
        registry.addResourceHandler("/documents/**")
                .addResourceLocations("file:" + uploadDir)
                .setCachePeriod(0);
    }
}