import React, { useState, useRef } from "react";
import { TiLocationArrow } from "react-icons/ti";

const BentoTilt = ({ children, className }) => {
	const [transformStyle, setTransformStyle] = useState();
	const itemRef = useRef();
	const handleMouseMove = (event) => {
		if (!itemRef.current) return;

		const { left, top, width, height } =
			itemRef.current.getBoundingClientRect();

		const relativeX = (event.clientX - left) / width;
		const relativeY = (event.clientY - top) / height;

		const tiltX = (relativeY - 0.5) * 5;
		const tiltY = (relativeX - 0.5) * -5;

		const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(.95, .95, .95)`;
		setTransformStyle(newTransform);
	};

	const handleMouseLeave = () => {
		setTransformStyle("");
	};

	return (
		<div
			ref={itemRef}
			className={className}
			onMouseMove={handleMouseMove}
			onMouseLeave={handleMouseLeave}
			style={{
				transform: transformStyle,
				transition: "transform 0.3s ease-out",
			}}
		>
			{children}
		</div>
	);
};

export const BentoCard = ({ src, title, description, isComingSoon }) => {
	const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
	const [hoverOpacity, setHoverOpacity] = useState(0);
	const hoverButtonRef = useRef(null);

	const handleMouseMove = (event) => {
		if (!hoverButtonRef.current) return;
		const rect = hoverButtonRef.current.getBoundingClientRect();

		setCursorPosition({
			x: event.clientX - rect.left,
			y: event.clientY - rect.top,
		});
	};

	const handleMouseEnter = () => setHoverOpacity(1);
	const handleMouseLeave = () => setHoverOpacity(0);

	return (
		<div className="relative size-full">
			<video
				src={src}
				loop
				muted
				autoPlay
				className="top-0 left-0 absolute size-full object-center object-cover"
			/>
			<div className="z-10 relative flex flex-col justify-between p-5 size-full text-blue-50">
				<div>
					<h1 className="bento-title special-font">{title}</h1>
					{description && (
						<p className="mt-3 max-w-64 text-xs md:text-base">{description}</p>
					)}
				</div>

				{isComingSoon && (
					<div
						ref={hoverButtonRef}
						onMouseMove={handleMouseMove}
						onMouseEnter={handleMouseEnter}
						onMouseLeave={handleMouseLeave}
						className="relative flex items-center gap-1 bg-black px-5 py-2 border-hsla rounded-full w-fit overflow-hidden text-white/20 text-xs uppercase cursor-pointer"
					>
						{/* Radial gradient hover effect */}
						<div
							className="absolute -inset-px opacity-0 transition duration-300 pointer-events-none"
							style={{
								opacity: hoverOpacity,
								background: `radial-gradient(100px circle at ${cursorPosition.x}px ${cursorPosition.y}px, #656fe288, #00000026)`,
							}}
						/>
						<TiLocationArrow className="z-20 relative" />
						<p className="z-20 relative">coming soon</p>
					</div>
				)}
			</div>
		</div>
	);
};
const Features = () => {
	return (
		<section className="bg-black pb-52" id="features">
			<div className="mx-auto px-3 md:px-10 container">
				<div className="px-5 py-32">
					<p className="font-circular-web text-blue-50 text-lg">
						Into the Metagame layer
					</p>
					<p className="opacity-50 max-w-md font-circular-web text-blue-50 text-lg">
						Immerse youtself in a rich and ever-expanding universe where a
						vibrant array of products converge into an interconnected overlay
						experience on your world
					</p>
				</div>

				<BentoTilt className="relative mb-7 border-hsla rounded-md w-full h-96 md:h-[65vh] overflow-hidden">
					<BentoCard
						src={"videos/feature-1.mp4"}
						title={
							<>
								radi<b>n</b>t
							</>
						}
						description=" A cross-platform metagame app, turning yout activities across Web2 and Web3 games into rewarding adventure."
					/>
				</BentoTilt>
				<div className="gap-7 grid grid-cols-2 grid-rows-3 w-full h-[135vh]">
					<BentoTilt className="col-span-2 md:col-span-1 row-span-1 md:row-span-2 bento-tilt_1">
						<BentoCard
							src={"videos/feature-2.mp4"}
							title={
								<>
									zig<b>m</b>a
								</>
							}
							isComingSoon={true}
							description="An anime and gaming-inspired NFT collection - the IP primed for expansion."
						/>
					</BentoTilt>
					<BentoTilt className="col-span-2 md:col-span-1 row-span-1 ms-32 md:ms-0 bento-tilt_1">
						<BentoCard
							src={"videos/feature-3.mp4"}
							title={
								<>
									n<b>e</b>xus
								</>
							}
							isComingSoon={true}
							description="A gamified social hub, adding a new dimension of play to social interaction for Web3 communities."
						/>
					</BentoTilt>
					<BentoTilt className="col-span-2 md:col-span-1 me-14 md:me-0 bento-tilt_1">
						<BentoCard
							src={"videos/feature-4.mp4"}
							title={
								<>
									az<b>u</b>l
								</>
							}
							description="A cross-world AI Agent - elevating your gameplay to be more fun and productive."
							isComingSoon
						/>
					</BentoTilt>
					<BentoTilt className="bento-tilt_2">
						<div className="flex flex-col justify-between bg-violet-300 p-5 size-full">
							<h1 className="max-w-64 text-black bento-title special-font">
								M<b>o</b>re co<b>m</b>ing s<b>o</b>on.
							</h1>
							<TiLocationArrow className="self-end m-5 scale-[5]" />
						</div>
					</BentoTilt>
					<BentoTilt className="bento-tilt_2">
						{" "}
						<video
							src="videos/feature-5.mp4"
							loop
							muted
							autoPlay
							className="size-full object-center object-cover"
						/>
					</BentoTilt>
				</div>
			</div>
		</section>
	);
};

export default Features;
