import { useState } from 'react';
import { data } from './data';
import './App.css';
import PubCard from './PubCard';
import SlideShow from './SlideShow';

function App() {
 const [pubs, setPubs] = useState(data);

 const removePub = (id) => {
    let newPubs = pubs.filter((pub) => pub.id !== id);
    setPubs(newPubs);
 }

  return (
    <div>
      <div className='container'>
        <h1>{pubs.length} Pubs in London</h1>
      </div>

    {pubs.map((pub => (
      <PubCard
        key = {pub.id}
        pub = {pub}
        removePub={removePub}
        />

    )))}

    <div>
      <SlideShow/>
    </div>
    
    </div>
  )
}

export default App;
