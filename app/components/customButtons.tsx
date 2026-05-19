import { useEffect, useRef, useState } from "react"
import gsap from "gsap"

type CustomButtonProps = {
    label: string,
    active?: boolean,
    onClick: () => void
}

const CustomButton = ({ label, active, onClick }: CustomButtonProps) => {

    const styles = getComputedStyle(document.documentElement)
    const activeBG = styles.getPropertyValue('--color-ButtonActiveBG').trim()
    const inactiveBG = styles.getPropertyValue('--color-ButtonInactiveBG').trim()
    const activeText = styles.getPropertyValue('--color-ButtonActiveText').trim()
    const inactiveText = styles.getPropertyValue('--color-ButtonInactiveText').trim()
    const hoverColor = styles.getPropertyValue('--color-ButtonHover').trim()

    const comp_button = useRef<HTMLButtonElement>(null)
    const [isStarting, setStarting] = useState(true)

    useEffect(() => {
        const tl = gsap.timeline()
        const target = comp_button.current

        // console.log(`ActvBG: ${activeBG} | ActvTxt: ${activeText} | InactvBG: ${inactiveBG} | InactvText: ${inactiveText}`)

        gsap.set(target, {
            y: 50,
            backgroundColor: inactiveBG,
            color: inactiveText
        })
        tl.to(target, {
            y: -10,
            duration: 0.05,
            delay: 0.2,
            ease: 'linear'
        })
        tl.to(target, {
            y: -30,
            duration: 0.1,
            ease: 'linear'
        })
        tl.to(target, {
            y: -10,
            rotate: 10,
            duration: 0.1,
            ease: 'linear'
        })
        tl.to(target, {
            y: 0,
            rotate: 0,
            duration: 0.1,
            ease: 'linear'
        })
        tl.to(target, {
            y: -5,
            rotate: -10,
            duration: 0.1,
            ease: 'linear'
        })
        tl.to(target, {
            y: 0,
            rotate: 0,
            duration: 0.1,
            ease: 'linear',
            onComplete: () => {
                setStarting(false)
            }
        })

    }, [])

    useEffect(() => {
        if (!isStarting && active) {
            gsap.to(comp_button.current, {
                y: -20,
                backgroundColor: activeBG,
                color: activeText,
                duration: 0.3,
                ease: 'linear'
            })
        } else if (!isStarting && !active) {
            const tl = gsap.timeline()
            const target = comp_button.current
            tl.to(target, {
                y: -10,
                rotate: 10,
                duration: 0.1,
                ease: 'linear'
            })
            tl.to(target, {
                y: 0,
                rotate: 0,
                duration: 0.1,
                ease: 'linear'
            })
            tl.to(target, {
                y: -5,
                rotate: -5,
                duration: 0.1,
                ease: 'linear'
            })
            tl.to(target, {
                y: 0,
                rotate: 0,
                backgroundColor: inactiveBG,
                color: inactiveText,
                duration: 0.1,
                ease: 'linear'
            })
        }
    }, [active])

    const onHover = (hover: boolean) => {
        if (hover) {
            gsap.to(comp_button.current, {
                backgroundColor: hoverColor,
                duration: 0.3,
                ease: 'linear'
            })
        } else {
            gsap.to(comp_button.current, {
                backgroundColor: activeBG,
                duration: 0.3,
                ease: 'linear'
            })
        }
    }

    return (
        <div className="pt-8 overflow-hidden" >
            <button ref={comp_button} className={`px-2 py-1 rounded-lg quicksand text-sm ${active ? 'cursor-pointer' : 'cursor-default'}`}
                onMouseEnter={() => active ? onHover(true) : null}
                onMouseLeave={() => active ? onHover(false) : null}
                onClick={() => active ? onClick() : null}>{label}</button>
            <div className="bg-[black] w-full h-[2px] rounded-full"></div>
        </div>
    )
}

export default CustomButton