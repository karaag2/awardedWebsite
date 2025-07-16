
import { useGSAP } from "@gsap/react";
import React, { useRef,useState } from 'react'
import Button from './button';
import { TiLocationArrow } from "react-icons/ti";
import gsap from "gsap";


const HeroTop = () => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [hasClicked, setHasClicked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadedVideos, setLoadedVideos] = useState(1);
  const nextVidRef = useRef(null);
  const mainVidRef = useRef(null);

  const totalVideoRef = 3;
  const upCommingVideo = currentIndex >= totalVideoRef ? 1 : currentIndex + 1;


  const handleMiniClick = ()=>{
    setHasClicked(true);
    setCurrentIndex(upCommingVideo);
    console.log(currentIndex, upCommingVideo)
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
        ease: 'power1.inOut',
        onStart: ()=> nextVidRef.current.play(),
      })
      gsap.from('#current-video', {
        transformOrigin: 'center center',
        scale: 0,
        duration: 1.5,
        ease: 'power1.inOut'
      })
    }
  },{dependencies:[currentIndex],revertOnUpdate:true})
  const getVideoSource = (index)=> `videos/hero-${index}.mp4`;
  const handleVideoLoad =()=>{
    setLoadedVideos((prev)=>prev+1)
  }

  return (
    <div className='relative h-dhv w-screen overflow-x-hidden'>
        <div id="video-frame" className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75">
            <div>
                <div className="mask-clip-path absolute-center absolute z-50 size-64 cursor-pointer overflow-hidden rounded-lg text-amber-400">
                <div onClick={handleMiniClick} className='origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100'>
                  <video 
                    loop
                    ref={nextVidRef}
                    src={getVideoSource(upCommingVideo)}
                    muted
                    id='current-video'
                    className='size-64 origin-center scale-150 object-cover object-center'
                    onLoad={handleVideoLoad}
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
              currentIndex === totalVideoRef+1 ? 1 : currentIndex
                    
                  )
                  }
                  // autoPlay
                  muted
                  loop
                  className='absolute left-0 top-0 size-full object-cover object-center'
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
    </div>
  )
}

export default HeroTop