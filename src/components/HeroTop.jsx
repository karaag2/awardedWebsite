import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TiLocationArrow } from "react-icons/ti";
import React, { useRef,useState,useEffect

 } from 'react'

gsap.registerPlugin(ScrollTrigger);

import Button from './button';


const HeroTop = ({loader, loaderrempver}) => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [hasClicked, setHasClicked] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [loadedVideos, setLoadedVideos] = useState(0);
  const nextVidRef = useRef(null);
  const exec = ()=>{
    loader(isLoading)
    console.log("shawaa")

  }
  const totalVideoRef = 4;

  useEffect(() => {
    setTimeout(() => {
      if (loadedVideos === totalVideoRef - 1) {
        setIsLoading(false);
      }
    }, 1500);
 
  }, [loadedVideos]);
  const handleMiniClick = ()=>{
    setHasClicked(true);
  const upCommingVideo = (currentIndex% totalVideoRef) + 1;

    setCurrentIndex(upCommingVideo);
  }

      useGSAP(
        ()=>{
        if(hasClicked){
          gsap.set('#next-video', {visibility: 'visible'});
          gsap.to('#next-video',{
            transformOrigin: 'center center',
            scale: 1,
            width: '100%',
            height: '100%',
            duration: 1,
            ease: 'power4.inOut',
            onStart: ()=> nextVidRef.current.play(),
          })
          gsap.from('#current-video', {
            transformOrigin: 'center center',
            scale: 0,
            duration: 1,
            ease: 'power1.inOut'
          })
        }
      },{dependencies:[currentIndex],revertOnUpdate:true})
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
          ease: 'power1.inOut',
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


  const getVideoSource = (index)=> `videos/hero-${index}.mp4`;
  const handleVideoLoad =()=>{
    setLoadedVideos((prev)=>prev+1)
  }
  useEffect(() => {
    if(isLoading){
      exec(isLoading);
      console.log("isloading")
    }
  }, [])
  useEffect(() => {
    if (!isLoading) {
      loaderrempver(isLoading); // dire au parent de retirer le masque
      console.log("Fin du loading !");
    }
  }, [isLoading]);
  
  return (
    <div className='relative h-dhv w-screen overflow-x-hidden'>
      {/* {isLoading && ()
      // ( <div className="flex-center absolute z-[100] h-dvh w-screen overflow-hidden bg-violet-50">
      // <div className="three-body">
      //     <div className="three-body__dot"></div>
      //     <div className="three-body__dot"></div>
      //     <div className="three-body__dot"></div>

      //     </div>        
      //   </div>
      // )
      } */}
        <div id="video-frame" className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75">
            <div>
                <div className="mask-clip-path absolute-center absolute z-50 size-64 cursor-pointer overflow-hidden rounded-lg text-amber-400">
                <div onClick={handleMiniClick} className='origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100'>
                  <video 
                    loop
                    ref={nextVidRef}
                    src={getVideoSource( (currentIndex% totalVideoRef) + 1)}
                    muted
                    id='current-video'
                    className='size-64 origin-center scale-150 object-cover object-center'
                    onLoadedData={handleVideoLoad}
                  />
                </div>

                </div>
                <video 
                  ref={nextVidRef}
                  src={getVideoSource(currentIndex)}
                  loop 
                  muted
                  id='next-video'
                  className='absolute-center invisible absolute z-20 size-64 object-cover object-center'
                  onLoadedData={handleVideoLoad}
                />
                <video
                  src={getVideoSource(
                currentIndex === totalVideoRef-1 ? 1 : currentIndex
                    
                  )
                  }
                  autoPlay
                  muted
                  loop
                  className='absolute left-0 top-0 size-full object-cover object-center'
                  onLoadedData={handleVideoLoad}
                />
            </div>
            <h1 className='special-font hero-heading absolute bottom-5 right-5 z-40 text-blue-75 '>
              G<b>a</b>ming
            </h1>
            <div
                 className='absolute left-0 top-0 z-40 size-full '
           >
            <div className='mt-24 px-5 sm:px-10'>
              <h1 className='special-font hero-heading text-blue-100'>redefi<b>n</b>e</h1>
              <p className='mb-5 max-w-64 font-robert-regular text-blue-100 capitalize'>enter the metagame layer <br /> Unleash the play economy</p>
              <Button id="watch-trailer"title={'watch the Trailer'} leftIcon={<TiLocationArrow/>} containerClass='!bg-yellow-300 flex-center gap-1'/>
            </div>
           </div>
        </div>
        
      <h1 className="special-font hero-heading absolute bottom-5 right-5 text-black">
        G<b>A</b>MING
      </h1>
    </div>
  )
}

export default HeroTop