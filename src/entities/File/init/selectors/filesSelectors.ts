import {type StateSchema} from "../../../../app/providers/StoreProvider/config/StateSchema";

export const getFiles = (state: StateSchema) => state.files.files
export const getFoldersHistory = (state: StateSchema) => state.files.foldersHistory || []
export const getCurrentFolderId = (state: StateSchema) => state.files.currentFolderId
export const getIsFilesLoading = (state: StateSchema) => state.files.isLoading