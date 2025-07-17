import React, { useEffect } from 'react'
import HeroTop from './components/HeroTop'
import Text from './components/text'
const App = () => {

  function passassion(isLoading) {
  if(isLoading){
    document.getElementById("root").setAttribute("hidden",true)
    document.getElementById("masker").removeAttribute("hidden");
  }
  }
  function stopLoader() {
    const root = document.getElementById("root");
    const masker = document.getElementById("masker");
    root.removeAttribute("hidden")
 
    masker.style.display = "none";
    masker.setAttribute("hidden", true);
  }
  
  return (
  <main className='relative min-h-screen border-hsla'>
    <HeroTop loader={passassion} loaderrempver={stopLoader}/>
    <section className='z-0 min-h-screen bg-blue-600'>

    </section>
  </main>

  )
}

export default App