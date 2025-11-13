import React from 'react';
import {Navigate} from "react-router";
import {getLimiterRoute} from "../config/routesConfig";
import {useSelector} from "react-redux";
import {getUserIsAuth} from "../../../../entities/User/init/selectors/userSelectors";

interface AuthCheckerProps {
  children: React.ReactNode;
  authOnly?: boolean
}

const AuthChecker = (props: AuthCheckerProps) => {
  const {children, authOnly} = props
  const isAuth = useSelector(getUserIsAuth)
  const isLimitPage = authOnly && !isAuth

  if (isLimitPage) {
    return <Navigate to={getLimiterRoute()} replace />
  }

  return (
    <div>
      {children}
    </div>
  );
};

export default AuthChecker;