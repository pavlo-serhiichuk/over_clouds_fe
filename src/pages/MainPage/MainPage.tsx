import React from 'react'
import styles from './MainPage.module.scss'
import {NavLink} from "react-router";
import {
  getSignInRoute,
  getSignUpRoute,
  getUserCloudRoute
} from "../../app/providers/RoutesProvider/config/routesConfig";
import {useSelector} from "react-redux";
import {getUserData, getUserIsAuth} from "../../entities/User/init/selectors/userSelectors";
import {useAppDispatch} from "../../shared/hooks/useAppDispatch";
import {userActions} from "../../entities/User/init/slice/userSlice";

const MainPage: React.FC = () => {
  const isAuth = useSelector(getUserIsAuth)
  const user = useSelector(getUserData)
  const dispatch = useAppDispatch()

  const onSignOut = () => {
    localStorage.removeItem("token")
    dispatch(userActions.setIsAuth(false))
  }

  return (
    <main className={styles.MainPage}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            <span>Over Clouds</span>
            , Simplified</h1>
          <p className={styles.subtitle}>
            Upload, organize, and access your files instantly — from anywhere.
          </p>
          {isAuth ?
            <>
              <NavLink to={getUserCloudRoute(user?.id)} className={styles.signUp}>Open Your Cloud</NavLink>
              <span>or</span>
              <button className={styles.signIn} onClick={onSignOut}>Sign Out</button>
            </>
            :
            <>
              <NavLink to={getSignUpRoute()} className={styles.signUp}>
                Sign Up
              </NavLink>
              <span>or</span>
              <NavLink to={getSignInRoute()} className={styles.signIn}>
                Sign In
              </NavLink>
            </>
          }
        </div>
      </section>

      <section className={styles.features}>
        <h2 className={styles.sectionTitle}>Why Choose Our Cloud</h2>
        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <h3>⚡ Lightning Fast</h3>
            <p>
              Experience upload and download speeds optimized for any device and
              connection.
            </p>
          </div>
          <div className={styles.featureCard}>
            <h3>🔒 Secure Storage</h3>
            <p>
              All your files are encrypted and safely stored in isolated
              containers.
            </p>
          </div>
          <div className={styles.featureCard}>
            <h3>🌍 Access Anywhere</h3>
            <p>
              Access your files securely from any device — desktop, tablet, or
              mobile.
            </p>
          </div>
          <div className={styles.featureCard}>
            <h3>🧩 Smart Structure</h3>
            <p>
              Create folders, rename, move or delete items easily with
              drag-and-drop support.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.info}>
        <div className={styles.infoContent}>
          <h2>Data You Control</h2>
          <p>
            We don’t track or sell your information. You own your data — always.
            Our servers are built for transparency and speed, giving you a
            reliable experience every time.
          </p>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} CloudBox. All rights reserved.</p>
      </footer>
    </main>
  );
}

export default MainPage
