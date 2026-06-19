package com.banking.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.List;

@Configuration
public class CorsConfig {

    /**
     * Single source of truth for CORS rules.
     * Used by both Spring Security (.cors()) and the servlet filter layer.
     *
     * Allows the Vite dev server (localhost:5173) and any production origin
     * you add to the list.
     */
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();

        // Allowed origins — add your production URL here when deploying
        config.setAllowedOrigins(List.of(
                "http://localhost:5173",
                "http://localhost:5174"   // Vite sometimes shifts to 5174 when 5173 is taken
        ));

        config.setAllowedMethods(Arrays.asList(
                "GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"
        ));

        config.setAllowedHeaders(Arrays.asList(
                "Origin", "Content-Type", "Accept", "Authorization"
        ));

        // Required when sending Authorization header with credentials
        config.setAllowCredentials(true);

        // Cache the preflight response for 30 minutes (reduces OPTIONS round-trips)
        config.setMaxAge(1800L);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }
}
