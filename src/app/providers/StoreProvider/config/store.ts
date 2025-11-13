import {configureStore, type ReducersMapObject} from "@reduxjs/toolkit";
import {type StateSchema} from "./StateSchema.ts";
import {userReducer} from "../../../../entities/User/init/slice/userSlice";
import {filesReducer} from "../../../../entities/File/init/slice/filesSlice";
import {commonReducer} from "../../../../entities/Common/init/slice/commonSlice";
import {uploadFileReducer} from "../../../../entities/UploadFile/init/slice/uploadFileSlice";

export const createStore = (initialState?: StateSchema) => {
  const rootReducers = {
    user: userReducer,
    files: filesReducer,
    common: commonReducer,
    uploadedFiles: uploadFileReducer,
  }

  const store = configureStore({
    reducer: rootReducers as ReducersMapObject<StateSchema>,
    preloadedState: initialState
  })

  return store
}

export type AppDispatch = ReturnType <typeof createStore>['dispatch']