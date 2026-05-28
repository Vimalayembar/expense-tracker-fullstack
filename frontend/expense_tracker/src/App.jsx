import { useEffect, useState } from "react";

import {
  Routes,
  Route,
} from "react-router-dom";

/* =========================
   AUTH PAGE
========================= */

import Auth from "./pages/Auth";

/* =========================
   BACKEND API
========================= */

import API from "./services/api";

/* =========================
   PAGES
========================= */

import Dashboard
from "./pages/Dashboard";

import Transactions
from "./pages/Transactions";

import Analytics
from "./pages/Analytics";

import Settings
from "./pages/Settings";

import NeedsWants
from "./pages/NeedsWants";

import Reports
from "./pages/Reports";

function App() {

  /* =========================
     JWT AUTH
  ========================= */

  const token =
    localStorage.getItem(
      "token"
    );

  /* =========================
     DARK MODE
  ========================= */

  const [
    darkMode,
    setDarkMode,
  ] = useState(() => {

    const savedTheme =
      localStorage.getItem(
        "darkMode"
      );

    return (
      savedTheme === "true"
    );
  });

  useEffect(() => {

    localStorage.setItem(
      "darkMode",
      darkMode
    );

  }, [darkMode]);

  const toggleDarkMode = () => {

    setDarkMode(!darkMode);
  };

  /* =========================
     USER PROFILE
  ========================= */

  const [
    user,
    setUser,
  ] = useState(() => {

    const savedUser =
      localStorage.getItem(
        "user"
      );

    return savedUser
      ? JSON.parse(savedUser)
      : {

          name: "",
          email: "",

        };
  });

  useEffect(() => {

    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

  }, [user]);

  const updateUser = (
    newUser
  ) => {

    setUser(newUser);
  };

  /* =========================
     PREFERENCES
  ========================= */

  const [
    preferences,
    setPreferences,
  ] = useState(() => {

    const savedPreferences =
      localStorage.getItem(
        "preferences"
      );

    return savedPreferences
      ? JSON.parse(
          savedPreferences
        )
      : {

          currency: "USD",

          monthlyBudget: "",

          savingsGoal: "",

          plannedSavings: "",

          categoryBudgets: {

            Food: "",
            Transport: "",
            Entertainment: "",
            Utilities: "",
            Healthcare: "",
            Shopping: "",
            Dining: "",
            Travel: "",
            Education: "",
            Subscriptions: "",
            Groceries: "",
            Rent: "",
            Other: "",

          },

          categoryTypes: {},

          needsWantCategories: {},

          customCategories: [],

        };
  });

  useEffect(() => {

    localStorage.setItem(
      "preferences",
      JSON.stringify(
        preferences
      )
    );

  }, [preferences]);

  const updatePreferences = (
    newPreferences
  ) => {

    setPreferences(
      newPreferences
    );
  };

  /* =========================
     BACKEND TRANSACTIONS
  ========================= */

  const [
    transactions,
    setTransactions,
  ] = useState([]);

  /* =========================
     FETCH TRANSACTIONS
  ========================= */

  useEffect(() => {

    fetchTransactions();

  }, []);

  const fetchTransactions =
    async () => {

      try {

        const response =
          await API.get(
            "/transactions"
          );

        setTransactions(
          response.data
        );

      } catch (error) {

        console.error(error);
      }
    };

  /* =========================
     ADD TRANSACTION
  ========================= */

  const addTransaction =
    async (
      newTransaction
    ) => {

      try {

        await API.post(
          "/transactions",
          newTransaction
        );

        fetchTransactions();

      } catch (error) {

        console.error(error);
      }
    };

  /* =========================
     DELETE TRANSACTION
  ========================= */

  const deleteTransaction =
    async (
      id
    ) => {

      try {

        await API.delete(
          `/transactions/${id}`
        );

        fetchTransactions();

      } catch (error) {

        console.error(error);
      }
    };

  /* =========================
     UPDATE TRANSACTION
  ========================= */

  const updateTransaction =
    async (
      updatedTransaction
    ) => {

      try {

        await API.put(

          `/transactions/${updatedTransaction.id}`,

          updatedTransaction
        );

        fetchTransactions();

      } catch (error) {

        console.error(error);
      }
    };

  /* =========================
     AUTH PROTECTION
  ========================= */

  if (!token) {

    return <Auth />;
  }

  /* =========================
     ROUTES
  ========================= */

  return (

    <Routes>

      {/* DASHBOARD */}

      <Route
        path="/"
        element={
          <Dashboard
            transactions={
              transactions
            }
            darkMode={
              darkMode
            }
            user={user}
            preferences={
              preferences
            }
          />
        }
      />

      {/* TRANSACTIONS */}

      <Route
        path="/transactions"
        element={
          <Transactions
            transactions={
              transactions
            }
            addTransaction={
              addTransaction
            }
            deleteTransaction={
              deleteTransaction
            }
            updateTransaction={
              updateTransaction
            }
            darkMode={
              darkMode
            }
            user={user}
            preferences={
              preferences
            }
          />
        }
      />

      {/* ANALYTICS */}

      <Route
        path="/analytics"
        element={
          <Analytics
            transactions={
              transactions
            }
            darkMode={
              darkMode
            }
            user={user}
            preferences={
              preferences
            }
          />
        }
      />

      {/* NEEDS & WANTS */}

      <Route
        path="/needs-wants"
        element={
          <NeedsWants
            darkMode={
              darkMode
            }
            user={user}
            preferences={
              preferences
            }
            updatePreferences={
              updatePreferences
            }
          />
        }
      />

      {/* REPORTS */}

      <Route
        path="/reports"
        element={
          <Reports
            transactions={
              transactions
            }
            darkMode={
              darkMode
            }
            user={user}
            preferences={
              preferences
            }
          />
        }
      />

      {/* SETTINGS */}

      <Route
        path="/settings"
        element={
          <Settings
            darkMode={
              darkMode
            }
            toggleDarkMode={
              toggleDarkMode
            }
            user={user}
            updateUser={
              updateUser
            }
            preferences={
              preferences
            }
            updatePreferences={
              updatePreferences
            }
          />
        }
      />

    </Routes>
  );
}

export default App;