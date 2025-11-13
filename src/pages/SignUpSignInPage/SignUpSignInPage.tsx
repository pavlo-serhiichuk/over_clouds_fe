import React, {useEffect, useState} from 'react'
import {NavLink, useLocation, useNavigate} from 'react-router'
import s from './SignUpSignInPage.module.scss'
import {getSignInRoute, getUserCloudRoute} from "../../app/providers/RoutesProvider/config/routesConfig";
import {fetchSignUp} from "../../entities/User/init/thunks/fetchSignUp";
import {useAppDispatch} from "../../shared/hooks/useAppDispatch";
import {useSelector} from "react-redux";
import {getUserData, getUserIsAuth} from "../../entities/User/init/selectors/userSelectors";
import {fetchSignIn} from "../../entities/User/init/thunks/fetchSignIn";

const SignUpSignInPage: React.FC = () => {
  const location = useLocation()
  const dispatch = useAppDispatch()
  const isAuth = useSelector(getUserIsAuth)
  const user = useSelector(getUserData)
  const navigate = useNavigate();
  const isSignUpPage = location.pathname === '/sign-up'
  const [email, setEmail] = useState('12@mail.com')
  const [password, setPassword] = useState('111')

  useEffect(() => {
    if (isAuth && user?.id) {
      navigate(getUserCloudRoute(user?.id),{replace: true})
    }
  }, [isAuth, navigate, user?.id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isSignUpPage) {
      dispatch(fetchSignUp({email, password}))
    } else {
      dispatch(fetchSignIn({email, password}))
    }
  }

  return (
    <div className={s.SignUpPage}>
      <form className={s.form} onSubmit={handleSubmit}>
        <h2 className={s.title}>{isSignUpPage ? 'Sign Up': 'Sign In'}</h2>

        <label className={s.label}>
          Email:
          <input
            className={s.input}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
        </label>

        <label className={s.label}>
          Password:
          <input
            className={s.input}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </label>

        <div className={s.footer}>
          <button type="submit" className={s.submitBtn}>
            {isSignUpPage ? 'Sign Up': 'Sign In'}
          </button>
          <NavLink to={getSignInRoute()} className={s.signInLink}>
            {isSignUpPage ? 'Sign In': 'Sign Up'}
          </NavLink>
        </div>
      </form>
    </div>
  )
}

export default SignUpSignInPage
