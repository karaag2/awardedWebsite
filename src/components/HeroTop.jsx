import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TiLocationArrow } from "react-icons/ti";
import React, { useRef, useState, useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

import Button from "./button";
import VideoPreview from "./videoPREVIEW";

const HeroTop = ({ loader, loaderrempver }) => {
	const [currentIndex, setCurrentIndex] = useState(1);
	const [hasClicked, setHasClicked] = useState(false);

	const [isLoading, setIsLoading] = useState(true);
	const [loadedVideos, setLoadedVideos] = useState(0);
	const nextVidRef = useRef(null);
	const exec = () => {
		loader(isLoading);
		console.log("shawaa");
	};
	const totalVideoRef = 4;

	useEffect(() => {
		setTimeout(() => {
			if (loadedVideos === totalVideoRef - 1) {
				setIsLoading(false);
			}
		}, 1500);
	}, [loadedVideos]);
	const handleMiniClick = () => {
		setHasClicked(true);
		const upCommingVideo = (currentIndex % totalVideoRef) + 1;

		setCurrentIndex(upCommingVideo);
	};

	useGSAP(
		() => {
			if (hasClicked) {
				gsap.set("#next-video", { visibility: "visible" });
				gsap.to("#next-video", {
					transformOrigin: "center center",
					scale: 1,
					width: "100%",
					height: "100%",
					duration: 1,
					ease: "power4.inOut",
					onStart: () => nextVidRef.current.play(),
				});
				gsap.from("#current-video", {
					transformOrigin: "center center",
					scale: 0,
					duration: 1,
					ease: "power1.inOut",
				});
			}
		},
		{ dependencies: [currentIndex], revertOnUpdate: true },
	);
	useGSAP(() => {
		setTimeout(() => {
			gsap.set("#video-frame", {
				clipPath: "polygon(14% 0, 72% 0, 88% 90%, 0 95%)",
				borderRadius: "0% 0% 40% 10%",
			});
			gsap.from("#video-frame", {
				clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
				borderRadius: "0% 0% 0% 0%",
				duration: 10,
				ease: "power1.inOut",
				scrollTrigger: {
					trigger: "#video-frame",
					start: "center center",
					end: "bottom center",
					scrub: true,
				},
			});
		}, 1700);
	});

	// useGSAP(
	//   ()=>{
	//   if(hasClicked){
	//     gsap.from('#current-video', {
	//       transformOrigin: 'center center',
	//       scale: 0,
	//       duration: 1.5,
	//       ease: 'power1.inOut'
	//     })
	//   }
	// },{dependencies:[currentIndex],revertOnUpdate:true})

	const getVideoSource = (index) => `videos/hero-${index}.mp4`;
	const handleVideoLoad = () => {
		setLoadedVideos((prev) => prev + 1);
	};
	useEffect(() => {
		if (isLoading) {
			exec(isLoading);
			console.log("isloading");
		}
	}, []);
	useEffect(() => {
		if (!isLoading) {
			loaderrempver(isLoading); // dire au parent de retirer le masque
			console.log("Fin du loading !");
		}
	}, [isLoading]);

	return (
		<div className="relative w-screen h-dhv overflow-x-hidden">
			{/* {isLoading && ()
      // ( <div className="z-[100] absolute flex-center bg-violet-50 w-screen h-dvh overflow-hidden">
      // <div className="three-body">
      //     <div className="three-body__dot"></div>
      //     <div className="three-body__dot"></div>
      //     <div className="three-body__dot"></div>

      //     </div>        
      //   </div>
      // )
      } */}
			<div
				id="video-frame"
				className="z-10 relative bg-blue-75 rounded-lg w-screen h-dvh overflow-hidden"
			>
				<div>
					<div className="z-50 absolute absolute-center rounded-lg size-64 overflow-hidden text-amber-400 cursor-pointer mask-clip-path">
						<VideoPreview>
							<div
								onClick={handleMiniClick}
								className="opacity-0 hover:opacity-100 scale-50 hover:scale-100 origin-center transition-all duration-500 ease-in"
							>
								<video
									loop
									ref={nextVidRef}
									src={getVideoSource((currentIndex % totalVideoRef) + 1)}
									muted
									id="current-video"
									className="size-64 object-center object-cover scale-150 origin-center"
									onLoadedData={handleVideoLoad}
								/>
							</div>
						</VideoPreview>
					</div>
					<video
						ref={nextVidRef}
						src={getVideoSource(currentIndex)}
						loop
						muted
						id="next-video"
						className="invisible z-20 absolute absolute-center size-64 object-center object-cover"
						onLoadedData={handleVideoLoad}
					/>
					<video
						src={getVideoSource(
							currentIndex === totalVideoRef - 1 ? 1 : currentIndex,
						)}
						muted
						loop
						className="top-0 left-0 absolute size-full object-center object-cover"
						onLoadedData={handleVideoLoad}
					/>
				</div>
				<h1 className="right-5 bottom-5 z-40 absolute text-blue-75 special-font hero-heading">
					G<b>a</b>ming
				</h1>
				<div className="top-0 left-0 z-40 absolute size-full">
					<div className="mt-24 px-5 sm:px-10">
						<h1 className="text-blue-100 special-font hero-heading">
							redefi<b>n</b>e
						</h1>
						<p className="mb-5 max-w-64 font-robert-regular text-blue-100 capitalize">
							enter the metagame layer <br /> Unleash the play economy
						</p>
						<Button
							id="watch-trailer"
							title={"watch the Trailer"}
							leftIcon={<TiLocationArrow />}
							containerClass="!bg-yellow-300 flex-center gap-1"
						/>
					</div>
				</div>
			</div>

			<h1 className="right-5 bottom-5 absolute text-black special-font hero-heading">
				G<b>A</b>MING
			</h1>
		</div>
	);
};

export default HeroTop;
