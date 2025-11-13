import {createAsyncThunk} from "@reduxjs/toolkit";
import {$api} from "../../../../shared/api/axiosConfig/axiosConfig";
import {type User} from "../types/UserTypes";
import {type ThunkConfig} from "../../../../app/providers/StoreProvider/config/StateSchema";
import {AxiosError} from "axios";

export const fetchInitUser = createAsyncThunk<User, void, ThunkConfig<string>>(
  'user/fetchInitUser', async (_, thunkAPI) => {
    try {
      const token = localStorage.getItem('token')
      const response = await $api.get(`/auth/is-auth`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      localStorage.setItem('token', response.data.token)
      return response.data.user;
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message: string }>
      const message = axiosError.response?.data?.message ?? 'Unknown error'
      return thunkAPI.rejectWithValue(message)
    }
  },
)