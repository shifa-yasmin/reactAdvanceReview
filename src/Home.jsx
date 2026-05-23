import  { useContext } from 'react'
import { myContext } from './App'
import axios from "axios"
import { useNavigate } from 'react-router-dom';
  
const Home = () => {
    // const [show,setShow]=useState([])
     const {name,setName,email,setEmail,place,setPlace,age,setAge}=useContext(myContext);
const navigate=useNavigate();
      const handleaddress=()=>{
    axios.post("http://localhost:3000/user",{
     name:name,
     email:email,
     place:place,
     age:age,
    })
    .then(res=>{
        console.log(res)
        // setShow(res.data)
        navigate("/name")
    })
    .catch(err=>{
        console.log(err)
    })
   }
  return (
    <div>
   <input value={name} placeholder='enter name' onChange={(e)=>setName(e.target.value)}/>
   <br/><br/>

   <input value={email} placeholder='enter email' onChange={(e)=>setEmail(e.target.value)}/>
   <br/><br/>

   <input value={place} placeholder='enter place' onChange={(e)=>setPlace(e.target.value)}/>
   <br/><br/>

   <input value={age} placeholder='enter age' onChange={(e)=>setAge(e.target.value)}/>
   <br/><br/>
   <button onClick={handleaddress}>click</button>
    </div>
  )
}

export default Home