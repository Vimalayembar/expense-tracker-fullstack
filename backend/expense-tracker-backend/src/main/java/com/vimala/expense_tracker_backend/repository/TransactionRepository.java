package com.vimala.expense_tracker_backend.repository;

import com.vimala.expense_tracker_backend.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface TransactionRepository
        extends JpaRepository<Transaction, Long> {

    // TOTAL INCOME
    @Query("SELECT COALESCE(SUM(t.amount),0) " +
            "FROM Transaction t " +
            "WHERE t.type='Income'")
    Double getTotalIncome();

    // TOTAL EXPENSE
    @Query("SELECT COALESCE(SUM(t.amount),0) " +
            "FROM Transaction t " +
            "WHERE t.type='Expense'")
    Double getTotalExpense();
}