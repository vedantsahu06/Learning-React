import React, { useEffect, useState } from 'react'

function Github() {
    const [data,setData] =useState([])
    useEffect(()=>{ 
        fetch('https://api.github.com/users/hiteshchoudhary')
        .then(res=> res.json())
        .then(data => setData(data)
        )
        
    },[])
    // console.log(data);

  return (
    <>
    <div>Github Followers : {data.followers}</div>
    <img src={data.avatar_url} />
    </>
  )
}

export default Github