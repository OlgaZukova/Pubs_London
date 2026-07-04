import { useState } from "react";
import { data } from "./data";

function SlideShow(){
    const [pub,setPub] = useState(0);
    const {id, pubName, description, image, source} = data[pub];
    const [showMore, setShowMore] = useState(false);

    const previousePub = () => {
        setPub ((pub => {
            pub --;
            if (pub < 0){
               return data.length - 1;
            }
            return pub;
        }))
    }

    const nextPub = () => {
        setPub((pub => {
            pub ++;
            if (pub > data.length - 1){
                pub = 0;
            }
            return pub;
        }))
    }

    return(
    <div>
        <div className="base">
            <img src = {image} width = "300px" alt= "pub"/>
        </div>

        <div className="base">
            <h2>{id} - {pubName}</h2>
        </div>

        <div className="base">
            <p> {showMore ? description : description.substring(0,220) + "..."}
              <button onClick={() => setShowMore(!showMore)}>
                {showMore ? "Show less" : "Show more"}
              </button>
            </p>
        </div>

        <div className="base">
            <p> {source}</p>
        </div>

        <div className="click base">
            <button className="but" onClick={previousePub}>Previouse</button>
            <button className="but" onClick = {nextPub}>Next</button>
        </div>
    </div>
    )

}

export default SlideShow;