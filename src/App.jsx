import {createContext} from 'react'
import {useState} from 'react'
import{BrowserRouter,Routes,Route} from "react-router-dom"
import Home from './Home';
import Name from './Name';
import About from './About';

export const myContext=createContext();
const App = () => {
  const [name,setName]=useState("");
      const [email,setEmail]=useState("")
      const [place,setPlace]=useState("");
      const [age,setAge]=useState("")
  return (
    <div>
<myContext.Provider value={{name,setName,email,setEmail,place,setPlace,age,setAge}}>
  <BrowserRouter>
<Routes>
  {/* <Link to="/about:id">{name}</Link> */}
  <Route path="/" element={<Home/>}/>
  <Route path="/name" element={<Name/>}/>
  <Route path="/about/:id" element={<About/>}/>
</Routes>
</BrowserRouter>
</myContext.Provider>
    </div>
  )
}

export default App