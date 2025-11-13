import {type RouteProps} from "react-router";
import MainPage from "../../../../pages/MainPage/MainPage";
import SignUpPage from "../../../../pages/SignUpSignInPage/SignUpSignInPage";
import SignUpSignInPage from "../../../../pages/SignUpSignInPage/SignUpSignInPage";
import LimiterPage from "../../../../pages/LimiterPage/LimiterPage";
import CloudPage from "../../../../pages/CloudPage/ui/CloudPage/CloudPage";
import ProfilePage from "../../../../pages/ProfilePage/ProfilePage";

enum RouteName {
  SIGN_UP = "Sign up",
  SIGN_IN = "Sign in",
  PROFILE = "Profile",
  USER_CLOUD = "User cloud",
  MAIN = "Main",
  LIMITER = "Limiter",
  NOT_FOUND = "Not Found",
}

export type AppRouteProps = RouteProps &  {
  roles?: null
  authOnly?: boolean
}

type AllRoutesType = Record<RouteName, AppRouteProps>

export const getMainRoute = () => '/'
export const getSignUpRoute = () => '/sign-up'
export const getSignInRoute = () => '/sign-in'
export const getProfileRoute = () => `/profile`
// export const getUserCloudRoute = (id: string) => `/cloud/${id}`
export const getUserCloudRoute = (deepPath: string | undefined) => `/cloud/${deepPath}`
export const getLimiterRoute = () => `/limiter`
export const getNotFoundRoute = () => `/404`

export const allRoutes: AllRoutesType = {
  [RouteName.MAIN]: {
    path: getMainRoute(),
    element: <MainPage />
  },
  [RouteName.SIGN_UP]: {
    path: getSignUpRoute(),
    element: <SignUpPage />
  },
  [RouteName.SIGN_IN]: {
    path: getSignInRoute(),
    element: <SignUpSignInPage />
  },
  [RouteName.PROFILE]: {
    path: getProfileRoute(),
    element: <ProfilePage />,
    authOnly: true
  },
  [RouteName.USER_CLOUD]: {
    path: getUserCloudRoute('*'),
    element: <CloudPage />,
    authOnly: true
  },
  [RouteName.LIMITER]: {
    path: getLimiterRoute(),
    element: <LimiterPage />,
  },
  [RouteName.NOT_FOUND]: {
    path: getNotFoundRoute(),
    element: <div>Not Found</div>,
  },
}

