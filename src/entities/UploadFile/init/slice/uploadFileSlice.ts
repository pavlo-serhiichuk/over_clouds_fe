import {createSlice} from '@reduxjs/toolkit'
import {type UploadFileSchema} from "../types/uploadFileTypes";
import {fetchUploadFile} from "../thunks/fetchUploadFile";

const initialState: UploadFileSchema = {
  uploadedFiles: [],
}

export const uploadFileSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    addFileToUploadsList: (state, action) => {
      state.uploadedFiles?.push(action.payload)
    },
    updateFile: (state, action) => {
      const updatedFile = action.payload
      state.uploadedFiles?.forEach(file => {
        if (file.id === updatedFile.id) {
          file.progress = updatedFile.progress
        }
        return file
      })
    },
    removeFromUploadesList: (state, action) => {
      const deleteFileId = action.payload
      if (state.uploadedFiles?.length) {
        state.uploadedFiles = [...state.uploadedFiles].filter(file => file.id !== deleteFileId)
      }
    }
  },
  extraReducers: builder => {
    builder.addCase(fetchUploadFile.fulfilled, (state, action) => {
      state.uploadedFiles?.forEach(file => {
        if (file.id === action.payload) {
          file.status = 'done'
          file.progress = 100
        }
        return file
      })
    })
    builder.addCase(fetchUploadFile.rejected, (state, action) => {
      state.uploadedFiles?.forEach(file => {
        if (file.id === action.payload) {
          file.status = 'error'
          file.progress = 100
        }
        return file
      })
    })
  }
})

export const {reducer: uploadFileReducer, actions: uploadFileActions} = uploadFileSlice