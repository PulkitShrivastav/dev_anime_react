import { useEffect, useRef } from 'react'
import bgImage from '../assets/HomePageBG3.jpg'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const HomePage = () => {

    const navbar = useRef<HTMLDivElement>(null)
    const anotherElement = useRef<HTMLDivElement>(null)
    const navbar2 = useRef<HTMLDivElement>(null)
    const RoughElement = useRef<HTMLDivElement>(null)

    useEffect(() => {
        gsap.set(navbar.current, {
            opacity: 0,
        })

        const tl = gsap.timeline({ repeat: -1 })

        tl.to(navbar2.current, {
            y: -10,
            duration: 0.5,
            ease: 'linear'
        })
        tl.to(navbar2.current, {
            y: 0,
            duration: 0.5,
            ease: 'linear'
        })


        // gsap.to(RoughElement.current, {
        //     x: 700,
        //     duration: 3,
        //     scrollTrigger: {
        //         trigger: RoughElement.current,
        //         start: 'top 80%',
        //         end: 'bottom 50%',
        //         scrub: 5,
        //         markers: true,
        //     }
        // })


        gsap.to(navbar.current, {
            opacity: 1,
            duration: 5,
            scrollTrigger: {
                trigger: anotherElement.current,
                start: 'top center',
                end: 'top 20%',
                scrub: 2,
                markers: true
            }
        })

    }, [])

    return (
        <>
            <div style={{
                backgroundImage: `url(${bgImage})`,
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                width: '100%',
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
            }} className='text-white'>
                <div className='relative bg-[#64748B]/20 flex-col justify-items-center rounded-lg p-4 
                backdrop-blur-[3px] shadow-[-1px_-1px_2px_white] w-[23.25rem]'>
                    <div className='relative border-4 border-[#334155] w-[80%] rounded-2xl flex items-center justify-center'>
                        <div>
                            <span className='text-[200px] text-[#0F172A] font-bold'>F</span>
                            <span className='text-[100px] text-[#0F172A] font-bold'>S</span>
                        </div>
                        <div className='absolute top-20 right-15 h-[35px] w-[35px] rounded-full bg-[#F59E0B]'></div>
                    </div>
                    <div className='text-[48px] text-[#334155] mb-[50px]'>Faber Studio</div>
                    <div className='absolute z-[0] bottom-[5%] lavishly text-[#0F172A] text-[32px] w-[80vw] text-center
                     white-space:nowrap [word-spacing:8px] underline decoration-1 [letter-spacing:8px]' style={{ fontStyle: 'italic' }}
                    >Shipping Innovative Web-Dev Solutions.</div>
                </div>
                <div className='absolute bottom-[5%] left-[50%] -translate-x-1/2 flex-col justify-items-center'>
                    <div className='text-[blue] z-[2] '>Scroll Down</div>
                    <div ref={navbar2} className='w-[2rem] h-[2rem] mt-2'>
                        <svg viewBox="0 -960 960 960">
                            <path d="M160-80v-80h640v80H160Zm320-160L200-600h160v-280h240v280h160L480-240Zm0-130 116-150h-76v-280h-80v280h-76l116 150Zm0-150Z" />
                        </svg>
                    </div>
                </div>
            </div>


            <div ref={navbar} className='top-0 backdrop-blur-sm fixed m-4 w-[98%] text-white p-2 rounded-2xl 
            shadow-[-1px_-1px_2px_white] bg-[white]/15 h-[80px] z-[4]'>
                FGHddddddddddddddddd
            </div>
            <div ref={anotherElement} className='bg-[blue]/50 w-full h-[100vh] text-center'>
                <div className='w-full bg-[black] p-4'>
                    <div ref={RoughElement} className='bg-white rounded-lg h-[150px] w-[150px]'></div>
                </div>
            </div>
        </>
    )
}

export default HomePage