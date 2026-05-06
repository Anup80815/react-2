import React from 'react'
import anup from '../assets/anup.jpg'


const Card = () => {
  return (
   <div className="card-detail">
     <div >
       <img src={anup} alt="Anup Kumar"></img>
      <h1 >Anup Kumar</h1>
      <p >Hii my name is Anup Aumar and i am a computer science engineer from PCTE collage</p>
    </div>
    
   </div>
  )
}

export default Card
