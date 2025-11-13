import React from 'react';
import {NavLink} from "react-router";
import {getSignInRoute, getSignUpRoute} from "../../app/providers/RoutesProvider/config/routesConfig";
import styles from "./LimiterPage.module.scss";

const LimiterPage = () => {
  return (
    <div className={styles.LimiterPage}>
      <h3>You have no access to this page</h3>
      <NavLink to={getSignInRoute()} className={styles.signUp}>
        Sign In
      </NavLink>
      <span>or</span>
      <NavLink to={getSignUpRoute()} className={styles.signIn}>
        Sign Up
      </NavLink>
    </div>
  );
};

export default LimiterPage;