import React from 'react'
import {Header} from "./components/Header/";
import {Main} from "./components/Main/index.jsx";
import {Footer} from "./components/Footer/index.jsx";
import { SectionCharacters } from "./components/SectionCharacters/index.jsx";

function App() {
    return (<>
        <Header/>
        <Main/>
        <SectionCharacters/>
        <Footer/>
    </>)
}

export default App