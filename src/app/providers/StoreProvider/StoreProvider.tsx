import React from 'react';
import {Provider} from "react-redux";
import {createStore} from "./config/store";
import type {StateSchema} from "./config/StateSchema.ts";

interface StoreProviderProps {
  initialState?: StateSchema
  children?: React.ReactNode
}

const StoreProvider = (props: StoreProviderProps) => {
  const store = createStore(props.initialState)
  return (
    <Provider store={store}>
      {props.children}
    </Provider>
  );
};

export default StoreProvider;