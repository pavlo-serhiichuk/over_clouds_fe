import {createSlice, type PayloadAction} from '@reduxjs/toolkit'
import {type FilesSchema} from "../types/FileTypes";
import {fetchFiles} from "../thunks/fetchFiles";
import {type File} from '../types/FileTypes'
import {fetchCreateDir} from "../thunks/fetchCreateDir";
import {deleteFileById} from "../thunks/deleteFileById";
import {searchFiles} from "../thunks/searchFiles";

const initialState: FilesSchema = {
  isLoading: true,
  foldersHistory: [],
  currentFolderId: null,
  files: []
}

export const filesSlice = createSlice({
  name: 'files',
  initialState,
  reducers: {
    setIsLoading: (state, action) => {
      state.isLoading = action.payload
    },
    addFile: (state, action) => {
      state.files?.push(action.payload)
    },
    setCurrentFolderId: (state, action) => {
      state.currentFolderId = action.payload
    },
    addToFoldersHistory: (state, action) => {
      if (state?.foldersHistory) {
        state.foldersHistory.push(action.payload)
      }
    },
    removeFromFoldersHistory: (state) => {
      if (state?.foldersHistory) {
        if (state.foldersHistory.length > 1) {
          state.foldersHistory = state.foldersHistory.slice(0, -1)
        }
        if (state.foldersHistory.length >= 2) {
          state.currentFolderId = state.foldersHistory[state.foldersHistory.length - 1]
        } else {
          state.currentFolderId = null
        }
      }
    },
  },
  extraReducers: builder => {
    builder.addCase(fetchFiles.fulfilled, (state, action: PayloadAction<File[]>) => {
      state.files = action.payload
      state.isLoading = false
    })
    builder.addCase(fetchCreateDir.fulfilled, (state, action: PayloadAction<File>) => {
      state.files?.push(action.payload)
      state.isLoading = false
    })
    builder.addCase(deleteFileById.fulfilled, (state, action: PayloadAction<string>) => {
      state.files = state.files?.filter(file => file._id !== action.payload)
    })
    builder.addCase(searchFiles.fulfilled, (state, action: PayloadAction<File[]>) => {
      state.files = action.payload
      state.isLoading = false
    })
  }
})

export const {reducer: filesReducer, actions: filesActions} = filesSlice