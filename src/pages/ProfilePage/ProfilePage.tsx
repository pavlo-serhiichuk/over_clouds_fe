import React from 'react'
import s from './ProfilePage.module.scss'
import {PhotoIcon, TrashIcon} from '@heroicons/react/24/outline'
import {useSelector} from "react-redux";
import {getUserData} from "../../entities/User/init/selectors/userSelectors";
import {changeAvatar} from "../../entities/User/init/thunks/changeAvatar";
import {useAppDispatch} from "../../shared/hooks/useAppDispatch";
import {createImageLink} from "../../shared/formaters/linkFormaters/createImageLink";
import {deleteAvatar} from "../../entities/User/init/thunks/deleteAvatar";

const ProfilePage: React.FC = () => {
  const user = useSelector(getUserData)
  const dispatch = useAppDispatch()

  const onChangeAvatar = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      dispatch(changeAvatar(file))
    }
  }

  const onDeleteAvatar = () => {
    dispatch(deleteAvatar())
  }

  if (!user) {
    return null
  }

  const {avatar} = user
  return (
    <div className={s.ProfilePage}>
      <h1 className={s.title}>Profile</h1>

      <div className={s.avatarSection}>
        <div className={s.avatarWrapper}>
          {avatar ? (
            <img src={createImageLink(avatar)} alt="User avatar" className={s.avatar}/>
          ) : (
            <div className={s.placeholder}>
              <PhotoIcon/>
            </div>
          )}
        </div>

        <div className={s.buttons}>
          <button
            className={s.changeBtn}
          >
            <PhotoIcon/>
            Change Avatar
            <input type='file' accept={'image/*'} className={s.fileInput} onChange={onChangeAvatar} />
          </button>

          <button
            className={s.deleteBtn}
            onClick={onDeleteAvatar}
            disabled={!avatar}
          >
            <TrashIcon/>
            Delete Avatar
          </button>
        </div>

        <input
          type="file"
          accept="image/*"
          onChange={onChangeAvatar}
          className={s.hiddenInput}
        />
      </div>
    </div>
  )
}

export default ProfilePage
