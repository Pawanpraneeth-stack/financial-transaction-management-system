package com.example.ftms.repository;

import com.example.ftms.model.FinancialTransaction;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TransactionRepository extends JpaRepository<FinancialTransaction, Long> {
    List<FinancialTransaction> findAllByOrderByCreatedAtDesc();
}
