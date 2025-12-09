import React, { createContext, useState } from 'react';
import Jumbutron from "./components/Jumbutron";
import SearchField from "./components/SearchField";
import Skeleton from "./components/Skeleton";
import Images from "./components/Images";
import useAxios from "./hooks/useaxios";
   
export const ImageContext = createContext();
function App() {
  const [searchImage, setSearchImage] = useState('');
  const {response, loading, error, fetchdata} = useAxios(`search/photos?page=1&query=cats&client_id=${process.env.REACT_APP_UNSPLASH_API_KEY}`);
  console.log(response)
  
  const value = {response, loading, error, fetchdata, searchImage, setSearchImage}
  return (
    <>
    <ImageContext.Provider value={value}>
    <Jumbutron>
        <SearchField />
    </Jumbutron>
    <Images/>
    </ImageContext.Provider>
    </>
  );
}
export default App;