import React, {type DragEvent, useEffect, useState} from 'react'
import s from './CloudPage.module.scss'
import FileList from '../../../../entities/File/ui/FileList/FileList'
import * as Fa6Icons from "react-icons/fa6";
import {fetchFiles} from "../../../../entities/File/init/thunks/fetchFiles";
import {useAppDispatch} from "../../../../shared/hooks/useAppDispatch";
import {useSelector} from "react-redux";
import {
  getCurrentFolderId,
  getIsFilesLoading
} from "../../../../entities/File/init/selectors/filesSelectors";
import {fetchUploadFile} from "../../../../entities/UploadFile/init/thunks/fetchUploadFile";
import {useDebounce} from "../../../../shared/hooks/useDebounce";
import {searchFiles} from "../../../../entities/File/init/thunks/searchFiles";
import PageLoader from "../../../../widgets/PageLoader/PageLoader";
import CloudPageFilters from "../CloudPageFilters/CloudPageFilters";
import {type StateSchema} from "../../../../app/providers/StoreProvider/config/StateSchema";

const {FaFileImage} = Fa6Icons

const CloudPage: React.FC = () => {
  const dispatch = useAppDispatch()
  const searchFileValue = useSelector((state:StateSchema) => state.common?.searchFileValue || '')
  const currentFolderId = useSelector(getCurrentFolderId)
  const isLoading = useSelector(getIsFilesLoading)
  const searchValue = useDebounce(searchFileValue)
  const [isDragging, setIsDragging] = useState(false)

  useEffect(() => {
    if (searchFileValue) {
      dispatch(searchFiles(searchValue))
    } else {
      dispatch(fetchFiles())
    }
  }, [searchValue]);

  const onDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.stopPropagation()
    e.preventDefault()
    setIsDragging(true)
  }

  const onDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.stopPropagation()
    e.preventDefault()
  }

  const onDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.stopPropagation()
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const files = [...e.dataTransfer.files]
      files.forEach(file => {
        dispatch(fetchUploadFile({file, parentId: currentFolderId}))
      })
      setIsDragging(false)
    }
  };


  if (isDragging) {
    return (
      <div
        className={s.dnd}
      >
        <h1
          className={s.dragArea}
          onDragEnter={onDragEnter}
          onDragLeave={onDragLeave}
          onDragOver={onDragOver}
          onDrop={handleDrop}
        >
          {FaFileImage({size: 100, color: 'grey'})}
          Drag your file here!
        </h1>
      </div>
    )
  }

  return (
    <div className={s.CloudPage} onDragEnter={onDragEnter} onDragOver={onDragOver}>
      <CloudPageFilters />
      {isLoading ? <PageLoader/> : <FileList/>}
    </div>
  )
}

export default CloudPage
