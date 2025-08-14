import React from "react";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const AnimateTitle = ({ title, containerClass }) => {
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
					transform: "translate3d(0,0,0) rotateY(0deg) rotateX(0deg)",
					ease: "power2.inOut",
					stagger: 0.02,
				},
				0,
			);
		}, containerRef);

		return () => {
			ctx.revert(); // Cleanup on unmount
		};
	}, []);
	return (
		<div className={`animated-title ${containerClass}`} ref={containerRef}>
			{title.split("<br />").map((line, index) => (
				<div
					key={index}
					className="flex-center gap-2 md:gap-3 px-10 max-w-full fex-wrap"
				>
					{line.split(" ").map((word, idx) => (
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

export default AnimateTitle;
