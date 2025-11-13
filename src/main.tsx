import { createRoot } from 'react-dom/client'
import './app/styles/index.scss'
import App from "./app/App.tsx";
import StoreProvider from "./app/providers/StoreProvider/StoreProvider.tsx";
import {BrowserRouter} from "react-router";

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <StoreProvider>
      <App/>
    </StoreProvider>
  </BrowserRouter>
)
