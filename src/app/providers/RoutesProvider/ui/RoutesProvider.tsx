import {Route, Routes} from "react-router";
import {allRoutes, type AppRouteProps} from "../config/routesConfig";
import AuthChecker from "./AuthChecker";
import NotFoundPage from "../../../../pages/NotFoundPage/NotFoundPage";

const RoutesProvider = () => {
  const renderRoutes = (route: AppRouteProps) => {
    return (
      <Route path={route.path} key={route.path}
             element={<AuthChecker authOnly={route.authOnly}>{route.element}</AuthChecker>}/>
    )
  }

  return (
    <Routes>
      {Object.values(allRoutes).map(renderRoutes)}
      <Route path='*' element={<NotFoundPage />}/>
    </Routes>
  );
};

export default RoutesProvider;