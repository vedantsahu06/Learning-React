import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { useState ,useEffect} from 'react'
import './index.css'
import {BrowserRouter , Routes ,Route , useParams ,Link} from "react-router-dom"



const Home =()=>{
  return(
    <div>
      Home page
    </div>
  )
}

const About =()=>{
  return(
    <div>
      About page
    </div>
  )
}

const Profile =()=>{
  return(
    <div>
     Profile page
    </div>
  )
}

const Setting =()=>{
  return(
    <div>
     Setting page
    </div>
  )
}

const SayUSer =()=>{
  const params = useParams();

    return(
      <div>
        Your Name is:{params.userID}
      </div>
    )
}

const Title = () =>{

  const [post , setPost] = useState([]);


  useEffect( () => {fetch("https://jsonplaceholder.typicode.com/posts")
  .then(data => data.json())
  .then(data => setPost(data));}, []
  )

  return(
    <div>
      {post.map( (post)=> (
        <li>
        <Link to={`/posts/${post.id}`}>{post.title}</Link>
        </li>
      ))}
    </div>
  )
}

const ShowBody =()=>{
  const params = useParams()
  const [body,setBody] = useState([])

  fetch(`https://jsonplaceholder.typicode.com/posts/${params.postID}`)
  .then(response => response.json())
  .then(response => setBody(response))

  return(
    <div>
      <h1>{body.title}</h1>
      {body.body}
    </div>
  )

}

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
      <Routes>
        <Route path='/' element={ <Home />} />
        <Route path='/about' element={ <About />} />

        <Route path='/posts' element={<Title />} />
        <Route path='/posts/:postID' element={<ShowBody />} />

        <Route path='/user/:userID' element={<SayUSer />} />  //dynamic routing due to this semicolon....

        <Route path='/accounts' > //multilevel routing
          <Route path='/accounts/profile' element={<Profile />} />
          <Route path='/accounts/setting' element={<Setting />} />

        </Route>
      </Routes>   
   </BrowserRouter>
  </StrictMode>,
)
