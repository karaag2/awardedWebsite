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
		const newAge = gsap
			.timeline({
				scrollTrigger: {
					trigger: contRef.current,
					start: "center center",
					toggleActions: "play none none reverse",
					end: "+=3500 center",
					pin: true,
					markers: true,
					scrub: { smooth: 2 },
				},
			})
			.set("#dazn", {
				height: "120px",
				display: "block",
			})
			.set("#malo p", {
				display: "block",
			})
			.set("#dazna", {
				display: "block",
			})

			.to("#dazna", {
				height: "120px",
			})
			.set("#dazna", {
				display: "none",
				height: 0,
			})
			.set(
				"#dazn",
				{
					height: 0,
					display: "none",
				},
				"<",
			)
			.set("#malo h1", { opacity: "0.4", fontSize: "large" })
			.set(
				"#malo p",
				{
					display: "none",
				},
				"<",
			)

			.set(
				"#dazn1",
				{
					height: "120px",
				},
				"<",
			)
			.set("#malo1 p", {
				display: "block",
			})
			.to("#dazna1", {
				height: "120px",
			})
			.set("#dazn1", {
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
			.set("#malo1 h1", { opacity: "0.4", fontSize: "large" })

			.set(
				"#malo1 p",
				{
					display: "none",
				},
				"<",
			)

			.set(
				"#dazn2",
				{
					height: "120px",
				},
				"<",
			)
			.set("#malo2 p", {
				display: "block",
			})
			.to("#dazna2", {
				height: "120px",
			})
			.set("#dazn2", {
				height: 0,
				display: "none",
			})
			.set("#malo2 p", {
				display: "none",
			})
			.set("#dazna2", {
				height: 0,
				display: "none",
			});

		// .to("#");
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
			<div className="right-1/10 bottom-1/10 md:absolute self-center w-96 h-96">
				<div className="absolute bg-black w-96 h-96"></div>
				<div className="absolute bg-[#edff66] w-96 h-96 scale-50 spinner">
					{""}
				</div>
			</div>
			<div
				className="flex flex-col justify-between px-8 md:max-w-2xl"
				ref={infoRef}
			>
				<div className="relative flex md:flex-row flex-col items-start gap-18 my-4 ml-6">
					<div className="flex flex-col items-center -translate-x-5">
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
						<h1 className="opacity-40 font-circular-web font-semibold text-xl">
							Shaping Zentry Collectively
						</h1>
						<p className="hidden max-w-xs">
							Participate in governance, influence key decisions in the
							ever-growing Zentry Universe that is limited only by people's
							imaginations
						</p>
					</div>
				</div>
				<div
					className="flex md:flex-row flex-col items-start gap-18 my-4 ml-6"
					id="sli1"
				>
					<div className="flex flex-col items-center -translate-x-5">
						<p>02</p>
						<div id="dazn1" className="border-2 border-gray-300 h-0">
							{""}
						</div>
						<span id="dazna1" className="top-6 absolute border-l-3 w-0 h-0">
							{""}
						</span>
					</div>
					<div id="malo1">
						<h1 className="font-circular-web font-semibold text-3xl">
							Unlocking Economic Opportunity
						</h1>
						<p className="hidden max-w-xs">
							Participate in governance, influence key decisions in the
							ever-growing Zentry Universe that is limited only by people's
							imaginations
						</p>
					</div>
				</div>
				<div
					className="flex md:flex-row flex-col items-start gap-18 my-4 ml-6"
					id="sli2"
				>
					<div className="flex flex-col items-center -translate-x-5">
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
						<h1 className="font-circular-web font-semibold text-3xl">
							Sharing Value Accrued
						</h1>
						<p className="hidden max-w-xs">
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
