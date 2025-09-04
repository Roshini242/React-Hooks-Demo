import React, { useEffect, useState } from 'react'

function Effect() {
  
    const[name, setName]=useState('');
    useEffect(()=>{
        const saved=localStorage.getItem('name');
        if(saved) setName(saved);
    },[]
    );

    const handleChange=(e)=>{
        setName(e.target.value);//get name from value and store in local storageweb browser
        localStorage.setItem('name',e.target.value);
    }
    return (
    <div>
        <input type="text" placeholder='enter your name' value={name} onChange={handleChange}/>
        <p>hello,{name || 'stranger'}</p>
    </div>
  )
}

export default Effect
