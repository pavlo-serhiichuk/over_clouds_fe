import React from 'react';
import s from './PageLoader.module.scss'
import Loader from "../../shared/ui/Loader/Loader";

const PageLoader = () => {
  return (
    <div className={s.PageLoader}>
      <Loader />
    </div>
  );
};

export default PageLoader;