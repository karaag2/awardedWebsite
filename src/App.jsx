import React, { useEffect } from 'react'
import HeroTop from './components/HeroTop'
import Text from './components/text'
const App = () => {

  function passassion(isLoading) {
  if(isLoading){
    document.getElementById("root").style.display = "none";
    document.getElementById("masker").removeAttribute("hidden");
    document.getElementById("masker").style.visibility = "visible";
  }
  }
  function stopLoader() {
    const root = document.getElementById("root");
    const masker = document.getElementById("masker");
  
    // Réaffiche l'app
    root.style.display = "block"; // ou "flex" selon ta mise en page
  
    // Cache le masque de chargement
    masker.style.display = "none";
    masker.setAttribute("hidden", true);
  }
  
  return (
  <main className='relative min-h-screen border-hsla'>
    <HeroTop loader={passassion} loaderrempver={stopLoader}/>
    <Text/>
  </main>

  )
}

export default App