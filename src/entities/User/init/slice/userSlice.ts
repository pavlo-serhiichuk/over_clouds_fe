import {createSlice, type PayloadAction} from '@reduxjs/toolkit'
import type {User, UserSchema} from "../types/UserTypes";
import {fetchSignUp} from "../thunks/fetchSignUp";
import {fetchSignIn} from "../thunks/fetchSignIn";
import {fetchInitUser} from "../thunks/fetchInitUser";
import {changeAvatar} from "../thunks/changeAvatar";
import {deleteAvatar} from "../thunks/deleteAvatar";

const initialState: UserSchema = {}

const pendingForAllAuth = (state: UserSchema) => {
  state.isLoading = true
}

const fullfilledForAllAuth = (state: UserSchema, action: PayloadAction<User>) => {
  state.isLoading = false
  state.user = action.payload
  state.isAuth = true
}

const rejectForAllAuth = (state: UserSchema, action: PayloadAction<string | undefined>) => {
  state.error = action.payload
  state._inited = true
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setIsAuth: (state, action) => {
      state.isAuth = action.payload
    }
  },
  extraReducers: builder => {
    builder.addCase(fetchSignUp.pending, pendingForAllAuth)
    builder.addCase(fetchSignUp.fulfilled, fullfilledForAllAuth)
    builder.addCase(fetchSignUp.rejected, rejectForAllAuth)

    builder.addCase(fetchSignIn.pending, pendingForAllAuth)
    builder.addCase(fetchSignIn.fulfilled, fullfilledForAllAuth)
    builder.addCase(fetchSignIn.rejected, rejectForAllAuth)

    builder.addCase(fetchInitUser.pending, pendingForAllAuth)
    builder.addCase(fetchInitUser.fulfilled, (state: UserSchema, action: PayloadAction<User>) => {
      state.isLoading = false
      state.user = action.payload
      state.isAuth = true
      state._inited = true
    })
    builder.addCase(fetchInitUser.rejected, rejectForAllAuth)
    builder.addCase(changeAvatar.fulfilled, (state, action: PayloadAction<string>) => {
      state.user = {...state.user, avatar: action.payload}
    })
    builder.addCase(deleteAvatar.fulfilled, (state) => {
      state.user = {...state.user, avatar: null}
    })
  }
})

export const {reducer: userReducer, actions: userActions} = userSlice