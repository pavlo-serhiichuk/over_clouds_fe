import {createAsyncThunk} from "@reduxjs/toolkit";
import {type File} from '../types/FileTypes'

export const API_URL = import.meta.env.REACT_APP_API_URL;

export const downloadFile = createAsyncThunk<any, File | undefined>('downloadFile', async (file, thunkAPI) => {

  if (!file?._id) {
    return null
  }

  const response = await fetch(`${API_URL}/files/download?id=${file._id}`, {
    headers: {Authorization: 'Bearer ' + localStorage.getItem('token')}
  })

  if (response.status === 200) {
    const blob = await response.blob()
    const downloadUrl = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = downloadUrl
    link.download = file?.name || 'name'
    document.body.appendChild(link)
    link.click()
    link.remove()
  }
})
