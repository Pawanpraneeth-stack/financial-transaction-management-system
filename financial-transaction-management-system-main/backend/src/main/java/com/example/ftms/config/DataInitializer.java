package com.example.ftms.config;

import com.example.ftms.model.Account;
import com.example.ftms.repository.AccountRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;

@Configuration
public class DataInitializer {
    @Bean
    CommandLineRunner seedAccounts(AccountRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.save(new Account("ACC1001", "Pawan", new BigDecimal("10000.00")));
                repository.save(new Account("ACC1002", "Praneeth", new BigDecimal("5000.00")));
            }
        };
    }
}
