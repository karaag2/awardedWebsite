import { useGSAP } from "@gsap/react";
import React, { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimateTitle from "./AnimateTitle";
gsap.registerPlugin(ScrollTrigger);

const About = () => {
	const comp = useRef();

	useGSAP(() => {
		const ctx = gsap.timeline({
			scrollTrigger: {
				trigger: "#clip",
				start: "center center",
				end: "+=800 center",
				scrub: { smooth: 2 },
				pin: true,
				pinSpacing: true,
			},
		});
		ctx
			.to(".any", {
				transform: "none",

				borderRadius: "0",
			})
			.to(
				".mask-clip-path",
				{
					width: "100vw",
					height: "100vh",
					borderRadius: "0",
				},
				"<",
			)
			.to(
				".mask-clip-path img",
				{
					width: "100%",
					height: "100%",
					borderRadius: "0",
				},
				"<",
			);
	});

	return (
		<div id="about" className="w-screen min-h-screen">
			<div className="relative flex flex-col items-center gap-5 mt-36 mb-8">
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
						Zentry unites every player from countless games and platforms, both
						digital and physical, into a unified Play Economy
					</p>
				</div>
			</div>
			<div className="w-screen h-dvh any" id="clip">
				<div className="mask-clip-path about-image">
					<img
						src="img/about.webp"
						alt="Background"
						className="top-0 left-0 absolute size-[130%] object-cover size"
					/>
				</div>
			</div>
		</div>
	);
};

export default About;
