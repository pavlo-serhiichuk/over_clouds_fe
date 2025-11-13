import React from 'react';
import s from './Header.module.scss';
import {NavLink} from "react-router";
import {getMainRoute, getProfileRoute} from "../../app/providers/RoutesProvider/config/routesConfig";
import {useSelector} from "react-redux";
import {getUserData, getUserIsAuth} from "../../entities/User/init/selectors/userSelectors";
import BrightGradientButton from "../../shared/ui/BrightGradientButton/BrightGradientButton";
import {useDevice} from "../../shared/hooks/useDevice";
import {PhotoIcon} from "@heroicons/react/24/outline";
import {createImageLink} from "../../shared/formaters/linkFormaters/createImageLink";
// import LangSwitcher from "../LangSwitcher/ui/LangSwitcher";
import {getHStack} from "../../shared/ui/Stack";
// import {useTranslation} from "react-i18next";

const Header = () => {
  const isAuth = useSelector(getUserIsAuth)
  const user = useSelector(getUserData)
  const {isMobile} = useDevice()
  // const {t} = useTranslation();


  const userAvatar = user?.avatar ? (
    <img src={createImageLink(user.avatar)} alt="User avatar" className={s.avatar}/>
  ) : (
    <div className={s.placeholder}>
      <PhotoIcon/>
    </div>
  )


  if (isMobile) {
    return (
      <div className={s.Header}>
        <NavLink to={getMainRoute()} className={s.title}>O_C</NavLink>
        {isAuth && <div className={s.profileWrapper}>
          <BrightGradientButton>+ Upgrade</BrightGradientButton>
          <NavLink to={getProfileRoute()} className={s.profile}>
            {userAvatar}
          </NavLink>
        </div>}
      </div>
    );
  }

  return (
    <div className={s.Header}>
      <div className={getHStack({gap: '16'}).join(' ')}>
        <NavLink to={getMainRoute()} className={s.title}>Over clouds</NavLink>
        {/*<LangSwitcher/>*/}
      </div>
      {isAuth && <div className={s.profileWrapper}>
        <BrightGradientButton>+ Upgrade plan</BrightGradientButton>
        <NavLink to={getProfileRoute()} className={s.profile}>
          {userAvatar}
          <span>{user?.email}</span>
        </NavLink>
      </div>}
    </div>
  );
};

export default Header;