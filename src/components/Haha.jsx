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
				"flex flex-col gap-1 !sm:px-10 font-general lg:text-[10rem] text-5xl md:text-8xl leading-[.8]",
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
	const viewportWidth = document.documentElement.clientWidth;

	const fontSize = viewportWidth <= 640 ? "16px" : "20px";
	const fontSizeXl = viewportWidth <= 640 ? "20px" : "30px";
	const barHeight = viewportWidth <= 640 ? "70px" : "120px";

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
			)
			.to(".dende", {
				color: "black",
				fontWeight: "bold",
			});

		const newAge = gsap
			.timeline({
				scrollTrigger: {
					trigger: contRef.current,
					start: "center center",
					toggleActions: "play none none reverse",
					end: "+=3500 center",
					pin: true,
					pinSpacing: true,
					scrub: { smooth: 2 },
				},
			})
			.to("#dazn", {
				height: barHeight,
				display: "block",
			})
			.to(
				"#malo p",
				{
					display: "block",
				},
				"<",
			)
			.to(
				"#dazna",
				{
					display: "block",
				},
				"<",
			)
			.to(
				"#malo h1",
				{
					fontSize: fontSizeXl,
					opacity: "1",
				},
				"<",
			)
			.to("#dazna", {
				height: barHeight,
			})
			.set("#dazna", {
				display: "none",
				height: 0,
			})
			.to(
				"#dazn",
				{
					height: 0,
					display: "none",
				},
				"<",
			)
			.to(
				"#malo p",
				{
					height: 0,
					display: "none",
				},
				"<",
			)
			.to(
				"#malo h1",
				{
					fontSize: fontSize,
					opacity: "0.4",
				},
				"<",
			)
			.to(
				"#malo1 h1",
				{
					fontSize: fontSizeXl,
					opacity: "1",
				},
				"<",
			)
			.to("#dazn1", {
				height: barHeight,
			})
			.to("#malo1 p", {
				display: "block",
			})
			.to("#dazna1", {
				height: barHeight,
			})
			.to("#dazn1", {
				display: "none",
				height: 0,
			})
			.set(
				"#dazna1",
				{
					height: 0,
					display: "none",
				},
				"<",
			)

			.to(
				"#malo1 p",
				{
					height: 0,

					display: "none",
				},
				"<",
			)

			.to("#dazn2", {
				height: barHeight,
			})
			.to("#malo2 p", {
				display: "block",
			})
			.to(
				"#malo1 h1",
				{
					fontSize: fontSize,
					opacity: "0.4",
				},
				"<",
			)
			.to(
				"#malo2 h1",
				{
					fontSize: fontSizeXl,
					opacity: "1",
				},
				"<",
			)
			.to("#dazna2", {
				height: barHeight,
			})
			.set("#dazn2", {
				height: 0,
				display: "none",
			})
			.set("#malo2 p", {
				height: 0,

				display: "none",
			})
			.set("#dazna2", {
				height: 0,
				display: "none",
			})
			.set(
				"#malo2 h1",
				{
					fontSize: "20px",
					opacity: "0.4",
				},
				"<",
			);

		// .to("#");
	});
	return (
		<div
			className="relative flex flex-col justify-between md:my-64 mt-8 mb-82 w-screen min-h-screen"
			ref={contRef}
		>
			<div className="flex flex-col justify-center items-start space-y-2 px-16 w-fit md:max-w-1/2">
				<SPAnimateTitle title={"the universe <br /> powered by ZENT"} />
				<Button
					id={"paint"}
					title={"Enter vault"}
					containerClass={"!bg-black text-white "}
				/>
			</div>
			<div className="right-1/10 bottom-1/10 md:absolute self-center mx-auto w-96 h-96 scale-50 md:scale-100 -translate-y-12">
				<div className="absolute bg-black w-96 h-96"></div>
				<div className="absolute bg-[#edff66] w-96 h-96 scale-50 spinner">
					{""}
				</div>
			</div>
			<div
				className="flex flex-col justify-between px-8 md:max-w-2xl -translate-y-12"
				ref={infoRef}
			>
				<div className="relative flex justify-start items-start gap-8 my-4 ml-6">
					<div className="flex flex-col items-center -translate-x-5 translate-y-1">
						<p>01</p>
						<div
							id="dazn"
							className="hidden border-2 border-gray-300 h-0"

							// ref={infoRef}
						>
							{""}
						</div>
						<span
							id="dazna"
							className="hidden top-6 absolute border-l-3 w-0 h-0"
						>
							{" "}
						</span>
					</div>

					<div id="malo" className="flex flex-col gap-2">
						<h1 className="opacity-40 font-circular-web font-semibold sm:text-xl">
							Shaping Zentry Collectively
						</h1>
						<p className="hidden max-w-xs text-xs sm:text-lg">
							Participate in governance, influence key decisions in the
							ever-growing Zentry Universe that is limited only by people's
							imaginations
						</p>
					</div>
				</div>
				<div className="flex items-start gap-8 my-4 ml-6" id="sli1">
					<div className="flex flex-col items-center -translate-x-5 translate-y-1">
						<p>02</p>
						<div id="dazn1" className="border-2 border-gray-300 h-0">
							{""}
						</div>
						<span id="dazna1" className="top-6 absolute border-l-3 w-0 h-0">
							{""}
						</span>
					</div>
					<div id="malo1">
						<h1 className="opacity-40 font-circular-web font-semibold sm:text-xl">
							Unlocking Economic Opportunity
						</h1>
						<p className="hidden max-w-xs text-xs sm:text-lg">
							Participate in governance, influence key decisions in the
							ever-growing Zentry Universe that is limited only by people's
							imaginations
						</p>
					</div>
				</div>
				<div className="flex items-start gap-8 my-4 ml-6" id="sli2">
					<div className="flex flex-col items-center -translate-x-5 translate-y-1">
						<p>03</p>
						<div
							id="dazn2"
							className="self-center border-2 border-gray-300 h-0"

							// ref={infoRef}
						>
							{""}
						</div>
						<span id="dazna2" className="top-6 absolute border-l-3 w-0 h-0">
							{""}
						</span>
					</div>
					<div className="text-left" id="malo2">
						<h1 className="opacity-40 font-circular-web font-semibold sm:text-xl">
							Sharing Value Accrued
						</h1>
						<p className="hidden max-w-xs text-xs sm:text-lg">
							Participate in governance, influence key decisions in the
							ever-growing Zentry Universe that is limited only by people's
							imaginations
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Haha;
