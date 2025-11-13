import {useEffect} from 'react';
import RoutesProvider from "./providers/RoutesProvider/ui/RoutesProvider";
import Header from "../widgets/Header/Header";
import {useLocation} from "react-router";
import {getMainRoute} from "./providers/RoutesProvider/config/routesConfig";
import {useAppDispatch} from "../shared/hooks/useAppDispatch";
import {fetchInitUser} from "../entities/User/init/thunks/fetchInitUser";
import {useSelector} from "react-redux";
import {getUserInited} from "../entities/User/init/selectors/userSelectors";
import PageLoader from "../widgets/PageLoader/PageLoader";
import {filesActions} from "../entities/File/init/slice/filesSlice";
import UploadModal from "../widgets/UploadModal/UploadModal";

function App() {
  const location = useLocation();
  const inited = useSelector(getUserInited)
  const pathnameArr = location.pathname.split('/');
  const isShowHeader = location.pathname !== getMainRoute();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!inited) {
      dispatch(fetchInitUser())
      pathnameArr.map(id => {
        if(id !== 'cloud' && id) {
          dispatch(filesActions.addToFoldersHistory(id))
        }
      })
      if (pathnameArr.length > 3) {
        const lastId = pathnameArr.pop()
        dispatch(filesActions.setCurrentFolderId(lastId))
      }
    }
  }, [inited, dispatch]);

  if (!inited) {
    return <PageLoader />
  }

  return (
    <div className='app'>
      {isShowHeader && <Header/>}
      <RoutesProvider />
      <UploadModal />
    </div>
  );
}

export default App;
