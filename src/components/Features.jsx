import React from "react";

const BentoCard = ({ src, title, description, isComingSoon }) => {
	return (
		<div className="relative size-full text-red-500">
			<video
				src={src}
				loop
				muted
				autoPlay
				className="top-0 left-0 absolute size-full object-center object-cover"
			/>
			{title}
		</div>
	);
};
const Features = () => {
	return (
		<section className="bg-black pb-52">
			<div className="mx-auto px-3 mb:px-10 container">
				<div className="px-5 py-32">
					<p className="font-circular-web text-blue-50 text-lg">
						Into the Metagame layer
					</p>
				</div>
				<p className="opacity-50 max-w-md font-circular-web text-blue-50 text-lg">
					Immerse youtself in a rich and ever-expanding universe where a vibrant
					array of products converge into an interconnected overlay experience
					on your world
				</p>
			</div>
			<div className="relative mb-7 border-hsla rounded-md w-full h-96 md:h-[65vh] overflow-hidden">
				<BentoCard
					src={"videos/feature-1.mp4"}
					title={
						<>
							radi<b>n</b>t
						</>
					}
					description=" A cross-platform metagame app, turning yout activities across Web2 and Web3 games into rewarding adventure."
					isComingSoon={true}
				/>
			</div>
		</section>
	);
};

export default Features;
