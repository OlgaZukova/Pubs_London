import { useState } from "react";

const PubCard = ({pub, removePub}) => {
          const { id, pubName, description, image, source } = pub;
          const [showMore, setShowMore] = useState(false);

      return(
        <div key = {id}>
          <div className='container'>
            <h2> {id} - {pubName}</h2>
          </div>

          <div className='container'>
            <p> {showMore ? description : description.substring(0,220) + "..."}
              <button onClick={() => setShowMore(!showMore)}>
                {showMore ? "Show less" : "Show more"}
              </button>
            </p>
          </div>

          <div className='container'>
            <img src = {image} width = "400px" alt = "pubname"/>
          </div>

          <div className='container'>
            <p> {source}</p>
          </div>

          <div className='container'>
            <button className='btn' onClick={()=>removePub(id)}>Remove</button>
          </div>

        </div>
        )

}

export default PubCard;