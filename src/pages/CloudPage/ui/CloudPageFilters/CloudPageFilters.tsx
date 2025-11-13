import {type ChangeEvent} from 'react';
import s from "./CloudPageFilters.module.scss";
import {cls} from "../../../../shared/lib/cls/cls";
import * as FiIcons from "react-icons/fi";
import * as FaIcons from "react-icons/fa";
import {filesActions} from "../../../../entities/File/init/slice/filesSlice";
import {fetchFiles} from "../../../../entities/File/init/thunks/fetchFiles";
import {useAppDispatch} from "../../../../shared/hooks/useAppDispatch";
import {useSelector} from "react-redux";
import {getCurrentFolderId, getFoldersHistory} from "../../../../entities/File/init/selectors/filesSelectors";
import {useNavigate} from "react-router";
import {commonActions} from "../../../../entities/Common/init/slice/commonSlice";
import {type StateSchema} from "../../../../app/providers/StoreProvider/config/StateSchema";
import {fetchCreateDir} from "../../../../entities/File/init/thunks/fetchCreateDir";
import {fetchUploadFile} from "../../../../entities/UploadFile/init/thunks/fetchUploadFile";
import Dropdown from "../../../../shared/ui/Dropdown/ui/Dropdown";
import {useDevice} from "../../../../shared/hooks/useDevice";
// import {useTranslation} from "react-i18next";

const {FiFolderPlus, FiSearch} = FiIcons
const {FaAngleLeft, FaUpload} = FaIcons

const selectOptions = [
  { id: 1, type: 'type' },
  { id: 2, type: 'name' },
  { id: 3, type: 'size' },
]

const CloudPageFilters = () => {
  const dispatch = useAppDispatch()
  const folderHistory = useSelector(getFoldersHistory)
  const searchFileValue = useSelector((state: StateSchema) => state.common?.searchFileValue || '')
  const navigate = useNavigate()
  const currentFolderId = useSelector(getCurrentFolderId)
  const {isDesktop} = useDevice()
  // const {t} = useTranslation()

  const onSearch = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch(commonActions.setSearchFileValue(e.target.value))
    dispatch(filesActions.setIsLoading(true))
  }

  const onBack = () => {
    dispatch(filesActions.removeFromFoldersHistory())
    navigate(`/cloud/${folderHistory?.slice(0, -1).join('/')}`)
    dispatch(fetchFiles())
  }

  const onCreateDir = () => {
    const name = prompt('Enter new folder name:')
    if (name) {
      dispatch(fetchCreateDir(name))
    }
  }
  const onUploadFile = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = [...e.target.files]

      files.forEach(file => {
        dispatch(fetchUploadFile({file, parentId: currentFolderId}))
      })
    }
  }

  const onSelectSortOrder = (sortBy: string) => {
    dispatch(fetchFiles(sortBy))
  }

  return (
    <div className={s.header}>
      <div className={s.searchWrapper}>
        {folderHistory.length > 1 && <button
          className={s.createBtn}
          onClick={onBack}
        >
          {FaAngleLeft({size: 18})}
          Back
        </button>}
        <div className={s.search}>
          {FiSearch({size: 18})}
          <input
            id={'search'}
            type="text"
            className={cls(s.searchInput, {[s.searchInputWithBackBtn]: folderHistory.length !== 1})}
            placeholder={"Search files or folders..."}
            value={searchFileValue}
            onChange={onSearch}
          />
        </div>
      </div>
      <div className={s.subHeader}>
        <Dropdown title={'Sort by:'} listboxOptions={selectOptions} onSelect={onSelectSortOrder}/>
        <div className={s.createBtns}>
          <button className={s.createBtn} onClick={onCreateDir}>
            {FiFolderPlus({size: 18})}
            {isDesktop && 'Create Dir'}
          </button>
          <button className={s.createBtn}>
            <input type={'file'} multiple className={s.uploadInput} onChange={onUploadFile}/>
            {FaUpload({size: 18})}
            {isDesktop && 'Upload'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CloudPageFilters;