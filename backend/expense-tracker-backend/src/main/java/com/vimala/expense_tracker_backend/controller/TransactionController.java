package com.vimala.expense_tracker_backend.controller;

import com.vimala.expense_tracker_backend.entity.Transaction;
import com.vimala.expense_tracker_backend.repository.TransactionRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.HashMap;


@RestController
@CrossOrigin(origins = "http://localhost:5173") // Allow requests from the React frontend
@RequestMapping("/transactions")
public class TransactionController {

    @Autowired
    private TransactionRepository transactionRepository;

    // CREATE TRANSACTION
    @PostMapping
    public Transaction createTransaction(
            @RequestBody Transaction transaction) {

        return transactionRepository.save(transaction);
    }

    // GET ALL TRANSACTIONS
    @GetMapping
    public List<Transaction> getAllTransactions() {

        return transactionRepository.findAll();
    }

    // DELETE TRANSACTION
    @DeleteMapping("/{id}")
    public String deleteTransaction(
            @PathVariable Long id) {

        transactionRepository.deleteById(id);

        return "Transaction deleted successfully!";
    }

    //DASHBOARD SUMMARY
    @GetMapping("/summary")
    public Map<String, Double> getSummary() {

        Double income = transactionRepository.getTotalIncome();
        Double expense = transactionRepository.getTotalExpense();
        Double balance = income - expense;

        Map<String, Double> summary = new HashMap<>();
        summary.put("income", income);
        summary.put("expense", expense);    
        summary.put("balance", balance);


        return summary;
    }

    // UPDATE TRANSACTION
    @PutMapping("/{id}")
    public Transaction updateTransaction(
            @PathVariable Long id,
            @RequestBody Transaction updatedTransaction) {

        Transaction transaction = transactionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Transaction not found with id " + id));

        transaction.setAmount(updatedTransaction.getAmount());
        transaction.setCategory(updatedTransaction.getCategory());
        transaction.setType(updatedTransaction.getType());
        transaction.setTitle(updatedTransaction.getTitle());
        transaction.setDate(updatedTransaction.getDate());

        return transactionRepository.save(transaction);
    }
}