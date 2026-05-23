import { useContext, useEffect ,useState} from 'react'
import { myContext } from './App'
import axios from "axios"
import { Link } from 'react-router-dom';


const Name = () => {
    const {name,email} =useContext(myContext);
    const [show,setShow]=useState([])
    useEffect(()=>{
        axios.get("http://localhost:3000/user")
        .then(res=>{
            console.log(res)
            setShow(res.data)
        }
        )
        .catch(err=>{
            console.log(err)
        })
    },[]) 
  return (
    <div>
        <ul>
        {show.map((n)=>(
       <div>
       <li> 
       <Link to={`/about/${n.id}`}>{n.name}</Link>
       </li>
        
         <p>{n.email}</p>
        </div>
        ))}
        </ul>
    
    </div>
  )
}

export default Name