import React, { useRef, useState, useEffect } from "react";
import Button from "./Button";
import { TiLocationArrow } from "react-icons/ti";
import { useWindowScroll } from "react-use";
import { gsap } from "gsap";
import { use } from "react";
// Assuming you have an audio file in your assets

const navItems = ["Nexus", "Vault", "Prologue", "About", "Contact"];

const NavBar = () => {
	const navCOntainerRef = useRef(null);
	const audioElementRef = useRef(null);

	const [lastScrollY, setLastScrollY] = useState(0);
	const [isNavVisible, setIsNavVisible] = useState(true);

	const [isAudioPlaying, setIsAudioPlaying] = useState(false);
	const [isIndicatorActive, setIsindicatorActive] = useState(false);

	const { y: currentScrollY } = useWindowScroll();

	useEffect(() => {
		if (currentScrollY === 0) {
			setIsNavVisible(true);
			navCOntainerRef.current.classList.remove("floating-nav");
		} else if (currentScrollY > lastScrollY) {
			setIsNavVisible(false);
			navCOntainerRef.current.classList.add("floating-nav");
		} else if (currentScrollY < lastScrollY) {
			setIsNavVisible(true);
			navCOntainerRef.current.classList.add("floating-nav");
		}
		setLastScrollY(currentScrollY);
	}, [currentScrollY, lastScrollY]);
	useEffect(() => {
		gsap.to(navCOntainerRef.current, {
			y: isNavVisible ? 0 : -100,
			opacity: isNavVisible ? 1 : 0,
			duration: 0.3,
		});
	}, [isNavVisible]);

	const toogleAudioIndicator = () => {
		setIsAudioPlaying((prev) => !prev);
		setIsindicatorActive((prev) => !prev);
	};
	useEffect(() => {
		if (isAudioPlaying) {
			audioElementRef.current.play();
		} else {
			audioElementRef.current.pause();
		}
	}, [isAudioPlaying]);

	return (
		<div
			className="z-50 fixed inset-x-0 sm:inset-x-6 border-none h-16 transition-all"
			ref={navCOntainerRef}
		>
			<header className="top-1/2 absolute w-full -translate-y-1/2">
				<nav className="flex justify-between items-center p-4 size-full">
					<div className="flex items-center gap-7">
						<img src="/img/logo.png" alt="logo" className="w-10" />
						<Button
							id="product-button"
							title="products"
							rightIcon={<TiLocationArrow />}
							containerClass="bg-blue-500 md:flex hidden items-center juistify-center gap-1"
						/>
					</div>
					<div className="flex items-center h-full">
						<div className="hidden md:block">
							{navItems.map((item) => (
								<a
									href={`#${item.toLowerCase()}`}
									key={item}
									className="nav-hover-btn"
								>
									{item}
								</a>
							))}
						</div>
						<button
							className="flex items-center space-x-0 ml-10 5"
							onClick={toogleAudioIndicator}
							type="button"
						>
							<audio
								src={"/audio/loop.mp3"}
								loop
								ref={audioElementRef}
								className="hidden"
								autoPlay
							/>

							{[1, 2, 3, 4].map((bar) => (
								<div
									key={bar}
									className={`indicator-line ${
										isIndicatorActive ? "active" : ""
									}`}
									style={{ animationDelay: `${bar * 0.1}s` }}
								/>
							))}
						</button>
					</div>
				</nav>
			</header>
		</div>
	);
};

export default NavBar;
