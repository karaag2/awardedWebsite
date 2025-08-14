import { useGSAP } from "@gsap/react";
import React, { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimateTitle from "./AnimateTitle";
gsap.registerPlugin(ScrollTrigger);

const About = () => {
	const comp = useRef();
	useLayoutEffect(() => {
		const ctx = gsap.context(() => {
			gsap.to(".mask-clip-path", {
				lazy: false,
				scrollTrigger: {
					trigger: "#clip",
					start: "center center",
					end: "+=800 center",
					scrub: 0.5,
					pin: true,
					pinSpacing: true,
				},
				width: "100vw",
				height: "100vh",
				// ease: "power2.inOut",
				borderRadius: "0",
				//  clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
			});
			gsap.to(".about-image img", {
				scrollTrigger: {
					trigger: "#clip",
					start: "center center",
					end: "+=800 center",
					scrub: 0.5,
				},
				// width: "100%",
				// height: "100%",
			});
		}, comp);
		console.log(ScrollTrigger.getAll());
		return () => {
			ctx.revert();
		};
	}, []);

	return (
		<div id="about" className="w-screen min-h-screen">
			<div
				className="relative flex flex-col items-center gap-5 mt-36 mb-8"
				ref={comp}
			>
				<p className="font-general md:text-[10px] text-sm uppercase">
					welcome to zentry
				</p>
				<AnimateTitle
					title="Disc<b>o</b>ver the world's <br /> largest shared <b>a</b>dventure"
					containerClass="mt-5 !text-black text-center"
				/>
				<div className="about-subtext">
					<p>the game of games begins-your life, non an epic MMORPG</p>
					<p className="text-gray-500">
						Zentry unites every player from contless games and plateforms
					</p>
				</div>
				<div className="w-screen h-dvh" id="clip">
					<div className="mask-clip-path about-image">
						<img
							src="img/about.webp"
							alt="Background"
							className="top-0 left-0 absolute size-full object-cover"
						/>
					</div>
				</div>
			</div>
		</div>
	);
};

export default About;
