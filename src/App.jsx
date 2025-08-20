import React, { useEffect } from "react";
import HeroTop from "./components/HeroTop";
import Text from "./components/text";
import About from "./components/About";
import NavBar from "./components/NavBar";
import Features from "./components/Features";
import Story from "./components/Story";
import Haha from "./components/Haha";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
const App = () => {
	function passassion(isLoading) {
		// if(isLoading){
		//   document.getElementById("root").setAttribute("hidden",true)
		//   document.getElementById("masker").removeAttribute("hidden");
		// }
	}
	function stopLoader() {
		// const root = document.getElementById("root");
		// const masker = document.getElementById("masker");
		// root.removeAttribute("hidden")
		// masker.style.display = "none";
		// masker.setAttribute("hidden", true);
	}

	return (
		<main className="relative w-screen min-h-screen overflow-x-hidden">
			<NavBar />
			<HeroTop loader={passassion} loaderrempver={stopLoader} />
			<About />
			<Features />
			<Story />
			<Haha />
			<Contact />
			<Footer />
		</main>
	);
};

export default App;
