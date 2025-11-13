import {type StateSchema} from "../../../../app/providers/StoreProvider/config/StateSchema";

export const getUserIsAuth = (state: StateSchema) => state.user.isAuth || false
export const getUserInited = (state: StateSchema) => state.user._inited || false
export const getUserData = (state: StateSchema) => state.user.user || null