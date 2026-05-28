import { useState } from "react";

import API from "../services/api";

import "../styles/dashboard.css";

function Auth() {

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [
    password,
    setPassword,
  ] = useState("");

  const [
    isLogin,
    setIsLogin,
  ] = useState(true);

  const [
    loading,
    setLoading,
  ] = useState(false);

  /* =========================
     HANDLE AUTH
  ========================= */

  const handleAuth =
    async () => {

      try {

        setLoading(true);

        /* =========================
           LOGIN
        ========================= */

        if (isLogin) {

          const response =
            await API.post(

              "/auth/login",

              {

                email,

                password,

              }
            );

          /* SAVE JWT TOKEN */

          localStorage.setItem(

            "token",

            response.data.token
          );

          /* LOGIN SUCCESS */

          window.location.reload();
        }

        /* =========================
           REGISTER
        ========================= */

        else {

          const response =
            await API.post(

              "/auth/register",

              {

                name,

                email,

                password,

              }
            );

          /* SAVE JWT TOKEN */

          localStorage.setItem(

            "token",

            response.data.token
          );

          /* REGISTER SUCCESS */

          window.location.reload();
        }

      } catch (error) {

        console.error(error);

        alert(

          error.response?.data?.message ||

          "Authentication failed"
        );

      } finally {

        setLoading(false);
      }
    };

  return (

    <div className="auth-page">

      <div className="auth-card">

        <h1>
          💸 Expense Tracker
        </h1>

        <p className="auth-subtitle">

          Smart Personal
          Finance Dashboard

        </p>

        <h2>

          {
            isLogin
              ? "Welcome Back"
              : "Create Account"
          }

        </h2>

        {/* NAME */}

        {!isLogin && (

          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) =>
              setName(
                e.target.value
              )
            }
          />
        )}

        {/* EMAIL */}

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
        />

        {/* PASSWORD */}

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        {/* BUTTON */}

        <button
          className="auth-btn"
          onClick={handleAuth}
        >

          {
            loading
              ? "Loading..."
              : isLogin
              ? "Login"
              : "Create Account"
          }

        </button>

        {/* SWITCH */}

        <p
          className="switch-auth"
          onClick={() =>
            setIsLogin(
              !isLogin
            )
          }
        >

          {
            isLogin
              ? "Don't have an account? Sign Up"
              : "Already have an account? Login"
          }

        </p>

      </div>

    </div>
  );
}

export default Auth;