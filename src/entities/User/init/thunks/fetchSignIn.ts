import {createAsyncThunk} from "@reduxjs/toolkit";
import {$api} from "../../../../shared/api/axiosConfig/axiosConfig";
import {type User} from "../types/UserTypes";
import {type ThunkConfig} from "../../../../app/providers/StoreProvider/config/StateSchema";
import {AxiosError} from "axios";


interface SignInResponseType {
  token: string;
  user: User
}

export type FetchSignUpArgs = { email: string; password: string };

export const fetchSignIn = createAsyncThunk<User, FetchSignUpArgs, ThunkConfig<string>>(
  'user/fetchSignIn', async (requestData, thunkAPI) => {
    try {
      const response = await $api.post<SignInResponseType>(`/auth/sign-in`, requestData)

      localStorage.setItem('token', response.data.token)
      return response.data.user;
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message: string }>
      const message = axiosError.response?.data?.message ?? 'Unknown error'
      return thunkAPI.rejectWithValue(message)
    }
  },
)