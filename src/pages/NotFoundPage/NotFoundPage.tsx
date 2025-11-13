import React from 'react';
import {NavLink} from "react-router";
import {getMainRoute} from "../../app/providers/RoutesProvider/config/routesConfig";
import styles from "./NotFoundPage.module.scss";

const NotFoundPage = () => {
  return (
    <div className={styles.LimiterPage}>
      <h3>Not Found Page</h3>
      <NavLink to={getMainRoute()}>Go to main</NavLink>
    </div>
  );
};

export default NotFoundPage;