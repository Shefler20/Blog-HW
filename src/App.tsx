import MainHeader from "./components/MainHeader/MainHeader.tsx";
import {Container} from "@mui/material";
import {Route, Routes} from "react-router-dom";
import Home from "./containers/Home/Home.tsx";
import PageNotFound from "./containers/PageNotFound/PageNotFound.tsx";
import NewPost from "./containers/NewPost/NewPost.tsx";
import EditPost from "./containers/EditPost/EditPost.tsx";
import Contacts from "./containers/Contacts/Contacts.tsx";
import AboutUs from "./containers/AboutUs/AboutUs.tsx";
import FullPost from "./containers/FullPost/FullPost.tsx";


const App = () => {

  return (
    <>
        <MainHeader/>
        <Container maxWidth="md">
            <Routes>
                <Route path="/" element={(<Home/>)}/>
                <Route path="/posts" element={(<Home/>)}/>
                <Route path="/new-post" element={(<NewPost/>)}/>
                <Route path="/post/:id" element={(<FullPost/>)}>
                    <Route path="edit" element={(<EditPost/>)}/>
                </Route>
                <Route path="/contacts" element={(<Contacts/>)}/>
                <Route path="/about-us" element={(<AboutUs/>)}/>

                <Route path="*" element={(<PageNotFound/>)}/>
            </Routes>
        </Container>
    </>
  )
};

export default App
