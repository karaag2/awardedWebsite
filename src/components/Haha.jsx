import React from "react";

import Button from "./button";
import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import clsx from "clsx";
import { useGSAP } from "@gsap/react";
import { info } from "autoprefixer";

gsap.registerPlugin(ScrollTrigger);

const SPAnimateTitle = ({ title, containerClass }) => {
	const containerRef = useRef(null);

	useEffect(() => {
		const ctx = gsap.context(() => {
			const titleAnimation = gsap.timeline({
				scrollTrigger: {
					trigger: containerRef.current,
					start: "100 bottom",
					end: "center bottom",
					toggleActions: "play none none reverse",
				},
			});

			titleAnimation.to(
				".animated-word",
				{
					opacity: 1,
					transform: "translate3d(0, 0, 0) rotateY(0deg) rotateX(0deg)",
					ease: "power2.inOut",
					stagger: 0.02,
				},
				0,
			);
		}, containerRef);

		return () => ctx.revert(); // Clean up on unmount
	}, []);

	return (
		<div
			ref={containerRef}
			className={clsx(
				"flex flex-col gap-1 !sm:px-10 font-general lg:text-[10rem] text-8xl leading-[.8]",
				containerClass,
			)}
		>
			{title.split("<br />").map((line, index) => (
				<div
					key={index}
					className="flex-wrap flex-center !justify-start gap-2 md:gap-3 max-w-full text-left"
				>
					{line.split("  ").map((word, idx) => (
						<span
							key={idx}
							className="animated-word"
							dangerouslySetInnerHTML={{ __html: word }}
						/>
					))}
				</div>
			))}
		</div>
	);
};
const Haha = () => {
	const contRef = useRef(null);
	const infoRef = useRef(null);

	useGSAP(() => {
		const timeline = gsap.timeline({
			scrollTrigger: {
				trigger: contRef.current,
				start: "top center",
				end: "bottom center",
				// markers: true,

				toggleActions: "play none none reverse",
			},
		});
		timeline
			.to("#story", {
				backgroundColor: "rgb(237, 255, 102)",
			})
			.to(
				"body",
				{
					backgroundColor: "rgb(237, 255, 102)",
				},
				"<",
			);
		const newAge = gsap.timeline({
			scrollTrigger: {
				trigger: contRef.current,
				start: "center center",
				toggleActions: "play none none reverse",
				end: "bottom bottom",
				pin: "body",
				markers: true,
				// pinSpacing: true,
				// snap: 1 / 3,
				scrub: 1,
			},
		});
		newAge.to("#dazn", {
			translateX: "1000px",
			borderColor: "black",
		});
	});
	return (
		<div
			className="relative flex flex-col justify-between w-screen min-h-screen"
			ref={contRef}
		>
			<div className="flex flex-col justify-center items-start space-y-2 md:mx-w-1/2 p-16 w-fit">
				<SPAnimateTitle title={"the universe <br /> powered by ZENT"} />
				<Button
					id={"paint"}
					title={"Enter vault"}
					containerClass={"!bg-black text-white "}
				/>
			</div>
			<div className="right-1/10 bottom-1/10 md:absolute self-center w-96 h-96 animate-">
				<div className="absolute bg-black w-96 h-96"></div>
				<div className="absolute bg-[#edff66] w-96 h-96 scale-50 spinner">
					{""}
				</div>
			</div>
			<div
				className="flex flex-col justify-between px-8 md:max-w-xl"
				ref={infoRef}
			>
				<div className="flex md:flex-row flex-col justify-between items-start gap-12">
					<div className="relative flex flex-col items-center -translate-x-5">
						<p>01</p>
						<div
							id="dazn"
							className="mt-7 border-2 border-gray-300 w-16 rotate-90"
							// ref={infoRef}
						></div>
					</div>
					<div>
						<h1>Shaping Zentry Collectively</h1>
						<p>
							Participate in governance, influence key decisions in the
							ever-growing Zentry Universe that is limited only by people's
							imaginations
						</p>
					</div>
				</div>
				<div className="flex md:flex-row flex-col justify-between items-start gap-12">
					<div className="relative flex flex-col items-center">
						<div className="mt-7 border-2 w-0 rotate-90" hidden></div>

						<p>02</p>
					</div>
				</div>
				<div className="flex md:flex-row flex-col justify-between items-start gap-12">
					<div className="relative flex flex-col items-center">
						<div className="mt-7 border-2 w-16 rotate-90" hidden></div>

						<p>03</p>
					</div>
				</div>
				<div className="flex md:flex-row flex-col justify-between items-start gap-12">
					<div className="relative flex flex-col items-center">
						<div className="mt-7 border-2 w-16 rotate-90" hidden></div>

						<p>04</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Haha;
