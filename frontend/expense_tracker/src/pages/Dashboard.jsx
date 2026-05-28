import { useEffect, useState } from "react";

import API from "../services/api";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import SummaryCard from "../components/SummaryCard";

import "../styles/dashboard.css";

function Dashboard({
  transactions,
  darkMode,
  preferences,
  user,
}) {

  /* =========================
     BACKEND SUMMARY
  ========================= */

  const [summary,
    setSummary] = useState({

      income: 0,
      expense: 0,
      balance: 0,

    });

  /* =========================
     FETCH SUMMARY
  ========================= */

  useEffect(() => {

    fetchSummary();

  }, []);

  const fetchSummary =
    async () => {

      try {

        const response =
          await API.get(
            "/transactions/summary"
          );

        console.log(
          response.data
        );

        setSummary(
          response.data
        );

      } catch (error) {

        console.error(error);
      }
    };

  /* =========================
     LOCAL CALCULATIONS
  ========================= */

  const income =
    summary.income;

  const expenses =
    summary.expense;

  const balance =
    summary.balance;

  /* =========================
     SAVINGS
  ========================= */

  const savingsGoal =
    Number(
      preferences?.savingsGoal || 0
    );

  const plannedSavings =
    Number(
      preferences?.plannedSavings || 0
    );

  const savings =
    plannedSavings;

  /* =========================
     CURRENCY SYMBOLS
  ========================= */

  const currencySymbols = {

    USD: "$",

    INR: "₹",

    EUR: "€",

    GBP: "£",

  };

  /* =========================
     CATEGORY WARNINGS
  ========================= */

  const categoryWarnings = [];

  const categoryBudgets =
    preferences?.categoryBudgets || {};

  Object.keys(categoryBudgets).forEach(
    (category) => {

      const budget =
        Number(
          categoryBudgets[
            category
          ]
        );

      if (!budget) return;

      const spent = transactions
        .filter(
          (transaction) =>
            transaction.type ===
              "Expense" &&
            transaction.category ===
              category
        )
        .reduce(
          (acc, transaction) =>
            acc +
            Number(
              transaction.amount
            ),
          0
        );

      if (spent > budget) {

        categoryWarnings.push({

          category,

          exceeded:
            spent - budget,

        });
      }
    }
  );

  /* =========================
     NEEDS VS WANTS
  ========================= */

  const needsWantCategories =
    preferences?.needsWantCategories ||
    {};

  const needsTotal =
    transactions
      .filter(
        (transaction) => {

          const type =
            needsWantCategories[
              transaction.category
            ];

          return (
            transaction.type ===
              "Expense" &&
            type === "Need"
          );
        }
      )
      .reduce(
        (acc, transaction) =>
          acc +
          Number(
            transaction.amount
          ),
        0
      );

  const wantsTotal =
    transactions
      .filter(
        (transaction) => {

          const type =
            needsWantCategories[
              transaction.category
            ];

          return (
            transaction.type ===
              "Expense" &&
            type === "Want"
          );
        }
      )
      .reduce(
        (acc, transaction) =>
          acc +
          Number(
            transaction.amount
          ),
        0
      );

  const totalSpending =
    needsTotal + wantsTotal;

  const needsPercentage =
    totalSpending > 0
      ? (
          (needsTotal /
            totalSpending) *
          100
        ).toFixed(1)
      : "0.0";

  const wantsPercentage =
    totalSpending > 0
      ? (
          (wantsTotal /
            totalSpending) *
          100
        ).toFixed(1)
      : "0.0";

  /* =========================
     AI INSIGHTS
  ========================= */

  let highestCategory = "";

  let highestAmount = 0;

  const expenseCategories = {};

  transactions
    .filter(
      (transaction) =>
        transaction.type ===
        "Expense"
    )
    .forEach(
      (transaction) => {

        const category =
          transaction.category;

        if (
          expenseCategories[
            category
          ]
        ) {

          expenseCategories[
            category
          ] += Number(
            transaction.amount
          );

        } else {

          expenseCategories[
            category
          ] = Number(
            transaction.amount
          );
        }
      }
    );

  Object.keys(
    expenseCategories
  ).forEach((category) => {

    if (
      expenseCategories[
        category
      ] > highestAmount
    ) {

      highestAmount =
        expenseCategories[
          category
        ];

      highestCategory =
        category;
    }
  });

  const expensePercentage =
    income > 0
      ? (
          (expenses / income) *
          100
        ).toFixed(1)
      : "0.0";

  /* =========================
     JSX
  ========================= */

  return (

    <div
      className={
        darkMode
          ? "dashboard-container dark"
          : "dashboard-container"
      }
    >

      {/* SIDEBAR */}

      <Sidebar user={user} />

      {/* MAIN CONTENT */}

      <div className="main-content">

        <Navbar />

        {/* WELCOME */}

        <div className="dashboard-heading">

          <h1>

            Welcome back

            {user?.name
              ? `, ${user.name}`
              : ""}

            👋

          </h1>

          <p>
            Track your finances
            smarter today.
          </p>

        </div>

        {/* SUMMARY CARDS */}

        <div className="cards-container">

          <SummaryCard
            title="Balance"
            amount={summary.balance}
            currency={
              preferences?.currency
            }
          />

          <SummaryCard
            title="Income"
            amount={summary.income}
            currency={
              preferences?.currency
            }
          />

          <SummaryCard
            title="Expenses"
            amount={summary.expense}
            currency={
              preferences?.currency
            }
          />

          <SummaryCard
            title="Savings"
            amount={savings}
            currency={
              preferences?.currency
            }
          />

        </div>

        {/* SAVINGS STATUS */}

        {savingsGoal > 0 && (

          <div
            className={
              savings >= savingsGoal
                ? "success-warning"
                : "warning-card"
            }
          >

            {savings >= savingsGoal ? (

              <h3>

                🎉 Congratulations

                {user?.name
                  ? `, ${user.name}`
                  : ""}

                ! You achieved your
                savings goal.

              </h3>

            ) : (

              <h3>

                ⚠️ Your savings are
                below your goal of{" "}

                {
                  currencySymbols[
                    preferences?.currency
                  ]
                }

                {savingsGoal}

              </h3>

            )}

          </div>

        )}

      </div>

    </div>
  );
}

export default Dashboard;