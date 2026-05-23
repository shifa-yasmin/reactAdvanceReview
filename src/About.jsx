import { useEffect, useState } from 'react'
import axios from "axios"
import { useParams } from 'react-router-dom'

const About = () => {
  const { id } = useParams();
  const [user, setUser] = useState({})

  useEffect(() => {
    axios.get(`http://localhost:3000/user/${id}`)
      .then((res) => {
        console.log(res.data)
        setUser(res.data)
      })
      .catch((err) => {
        console.log(err)
      })
  }, [id])

  return (
    <div>
      <h1>About page</h1>

      <h2>Name : {user.name}</h2>
      <h3>Email : {user.email}</h3>
      <h3>Place : {user.place}</h3>
      <h3>Age : {user.age}</h3>
    </div>
  )
}

export default About