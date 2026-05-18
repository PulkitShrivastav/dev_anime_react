import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react"
import gsap from "gsap"

type textInputProps = {
    label: string,
    width: string,
    validation_type: 'num_only' | 'email' | 'text_only_no_space' | 'password' | 'confirmPassword',
    allowed_chars: number,
    value: string,
    setValue: Dispatch<SetStateAction<string>>,
    showMeter?: boolean
}

const TextInput = ({ label, width, validation_type, allowed_chars, value, setValue, showMeter }: textInputProps) => {

    useEffect(() => {
        gsap.set(comp_label.current, {
            scaleY: 0,
            transformOrigin: 'center bottom',
            backgroundColor: '#2a2a2a'
        })
        gsap.set(comp_input.current, {
            borderRadius: '0.8rem',
            borderColor: '#2a2a2a'
        })
        gsap.set(comp_message.current, {
            opacity: 0
        })

        if (validation_type === 'password' || validation_type === 'confirmPassword') {
            setShowPass(false)
        }

        validation_type === 'password' ? gsap.set(comp_PassIcon.current, {
            y: 30,
            fill: 'var(--color-TextInput)'
        }) : null

        showMeter && validation_type === 'password' ? gsap.set(comp_meter.current, {
            scaleY: 0,
            transformOrigin: 'center top',
            backgroundColor: '#2a2a2a'
        }) : null

        !showMeter ? gsap.set(comp_counter.current, {
            scaleY: 0,
            transformOrigin: 'center top',
            backgroundColor: '#2a2a2a'
        }) : null

    }, [])
    // const [myValue, setMyValue] = useState('')
    const [message, setMessage] = useState('')
    const [myPlcHldr, setPlcrHldr] = useState(true)
    const comp_label = useRef<HTMLDivElement>(null)
    const comp_counter = useRef<HTMLDivElement>(null)
    const comp_message = useRef<HTMLDivElement>(null)
    const comp_input = useRef<HTMLInputElement>(null)
    const [showPass, setShowPass] = useState(true)
    const comp_PassIcon = useRef<HTMLDivElement>(null)
    const [onPassIcon, setOnPassIcon] = useState(false)
    const comp_meter = useRef<HTMLDivElement>(null)

    const hoverPassIcon = (hover: boolean) => {
        const styles = getComputedStyle(document.documentElement)
        const hoverColor: string = styles.getPropertyValue('--color-PassIconHover').trim()
        const baseColor: string = styles.getPropertyValue('--color-TextInput').trim()
        if (hover) {
            setOnPassIcon(true)
            gsap.to(comp_PassIcon.current, {
                fill: hoverColor,
                duration: 0.3,
                ease: 'linear'
            })
        } else {
            setOnPassIcon(false)
            gsap.to(comp_PassIcon.current, {
                fill: baseColor,
                duration: 0.3,
                ease: 'linear'
            })
        }
    }

    const foucused = () => {
        const tl = gsap.timeline()
        setPlcrHldr(false)
        if (!onPassIcon) {
            tl.to(comp_input.current, {
                borderTopLeftRadius: '0rem',
                borderBottomRightRadius: '0rem',
                duration: 0.1,
                ease: 'linear'
            })
            tl.to(comp_label.current, {
                scaleY: 1,
                duration: 0.1,
                ease: 'linear'
            })
            tl.to(comp_counter.current, {
                scaleY: 1,
                duration: 0.1,
                ease: 'linear'
            })
            if (validation_type === 'password') {
                tl.to(comp_PassIcon.current, {
                    y: 0,
                    duration: 0.5,
                    ease: 'elastic.out'
                })
            }
        }
    }

    const blurred = () => {

        value.length === 0 ? setPlcrHldr(true) : setPlcrHldr(false)

        const tl = gsap.timeline()
        if (!onPassIcon) {
            tl.to(comp_counter.current, {
                scaleY: 0,
                duration: 0.1,
                ease: 'linear'
            })
            tl.to(comp_label.current, {
                scaleY: 0,
                duration: 0.1,
                ease: 'linear'
            })
            tl.to(comp_input.current, {
                borderTopLeftRadius: '0.8rem',
                borderBottomRightRadius: '0.8rem',
                duration: 0.1,
                ease: 'linear'
            })
            if (validation_type === 'password') {
                tl.to(comp_PassIcon.current, {
                    y: -10,
                    duration: 0.1,
                    ease: 'power1.in'
                })
                tl.to(comp_PassIcon.current, {
                    y: 30,
                    duration: 0.1,
                    ease: 'power1.in'
                })
            }
        }
    }

    const valid_email = (curr_val: string) => {
        const val_len = curr_val.length
        const last_char = curr_val.substring(val_len - 1, val_len)
        if (last_char === ' ') {
            setMessage('Whitespace is not allowed.')
            runError()
            setValue(curr_val.substring(0, val_len - 1))
        } else if (val_len !== 0 && !/[a-zA-Z0-9@.]/.test(last_char)) {
            setMessage('Special characters are not allowed.')
            runError()
            setValue(curr_val.substring(0, val_len - 1))
        }
    }

    const runError = () => {
        const styles = getComputedStyle(document.documentElement)
        const er_color: string = styles.getPropertyValue('--color-error').trim()
        console.log(er_color)

        gsap.set(comp_message.current, {
            color: '#c44f68',
        })
        gsap.to(comp_label.current, {
            backgroundColor: '#c44f68',
            duration: 0.3,
        })
        gsap.to(comp_input.current, {
            borderColor: '#c44f68',
            duration: 0.3,
        })
        gsap.to(comp_counter.current, {
            backgroundColor: '#c44f68',
            duration: 0.3,
        })
        gsap.to(comp_message.current, {
            opacity: 1,
            duration: 0.3,
        })
        gsap.to(comp_label.current, {
            backgroundColor: '#2a2a2a',
            duration: 0.3,
            delay: 0.5,
        })
        gsap.to(comp_input.current, {
            borderColor: '#2a2a2a',
            duration: 0.3,
            delay: 0.5,
        })
        gsap.to(comp_counter.current, {
            backgroundColor: '#2a2a2a',
            duration: 0.3,
            delay: 0.5,
        })
        gsap.to(comp_message.current, {
            opacity: 0,
            duration: 0.3,
            delay: 0.5,
        })
    }

    const runValidations = (curr_val: string) => {
        switch (validation_type) {
            case 'email': valid_email(curr_val); break
        }
    }

    const handleChange = (my_val: string) => {
        const val_len = my_val.length
        if (val_len > allowed_chars) {
            const new_val = my_val.substring(0, val_len - 1)
            setValue(new_val)
        } else {
            setValue(my_val)
        }
        runValidations(my_val)
    }

    const handlePaste = (my_val: string) => {
        const val_len = my_val.length
        if (val_len > allowed_chars) {
            setMessage('Invalid Value Pasted.')
            setValue('')
            runError()
        } else {
            setValue(my_val)
        }
    }

    return (
        <div className={width}>

            <div className="relative">
                <div className="flex justify-between items-center overflow-hidden pt-2">
                    <div ref={comp_label} className={`w-fit text-TextInputLabel px-2 py-1 rounded-t-md text-xs josefin`}>{label}</div>
                    {validation_type === 'password' ?
                        <div ref={comp_PassIcon} className={`h-[1.5rem] w-[1.5rem] p-[3px] mx-4`}>
                            {showPass ?
                                <svg viewBox="0 -960 960 960" >
                                    <path d="m644-428-58-58q9-47-27-88t-93-32l-58-58q17-8 34.5-12t37.5-4q75 0 127.5 52.5T660-500q0 20-4 37.5T644-428Zm128 126-58-56q38-29 67.5-63.5T832-500q-50-101-143.5-160.5T480-720q-29 0-57 4t-55 12l-62-62q41-17 84-25.5t90-8.5q151 0 269 83.5T920-500q-23 59-60.5 109.5T772-302Zm20 246L624-222q-35 11-70.5 16.5T480-200q-151 0-269-83.5T40-500q21-53 53-98.5t73-81.5L56-792l56-56 736 736-56 56ZM222-624q-29 26-53 57t-41 67q50 101 143.5 160.5T480-280q20 0 39-2.5t39-5.5l-36-38q-11 3-21 4.5t-21 1.5q-75 0-127.5-52.5T300-500q0-11 1.5-21t4.5-21l-84-82Zm319 93Zm-151 75Z" />
                                </svg> :
                                <svg viewBox="0 -960 960 960">
                                    <path d="M607.5-372.5Q660-425 660-500t-52.5-127.5Q555-680 480-680t-127.5 52.5Q300-575 300-500t52.5 127.5Q405-320 480-320t127.5-52.5Zm-204-51Q372-455 372-500t31.5-76.5Q435-608 480-608t76.5 31.5Q588-545 588-500t-31.5 76.5Q525-392 480-392t-76.5-31.5ZM214-281.5Q94-363 40-500q54-137 174-218.5T480-800q146 0 266 81.5T920-500q-54 137-174 218.5T480-200q-146 0-266-81.5ZM480-500Zm207.5 160.5Q782-399 832-500q-50-101-144.5-160.5T480-720q-113 0-207.5 59.5T128-500q50 101 144.5 160.5T480-280q113 0 207.5-59.5Z" />
                                </svg>}
                        </div> : null}
                </div>
                <div className="absolute z-[1] top-0 right-0 w-[2.5rem] h-full mx-2"
                    onMouseEnter={() => validation_type === 'password' ? hoverPassIcon(true) : null}
                    onMouseLeave={() => validation_type === 'password' ? hoverPassIcon(false) : null}
                    onClick={() => {
                        comp_input.current?.focus()
                        setShowPass(!showPass)
                    }}></div>
            </div>

            <input ref={comp_input} value={value}
                className={`border-2 w-full outline-none text-sm px-4 py-1 selection:bg-[#aca9bb] selection:text-[white]`}
                onPaste={(e) => {
                    e.preventDefault()
                    handlePaste(e.clipboardData.getData('text'))
                }}
                onFocus={() => {
                    foucused()
                }} onBlur={() => {
                    blurred()
                }} onChange={(e) => {
                    handleChange(e.target.value)
                }}
                placeholder={myPlcHldr ? label : ''} type={showPass ? 'text' : 'password'} spellCheck={false} />

            <div className={`flex justify-between`}>
                <div ref={comp_message} className="text-xs px-2 py-1">{message}</div>
                {showMeter && validation_type === 'password' ? <div ref={comp_meter} className="border-2 h-[50px] w-[50px]">
                </div> : <div ref={comp_counter}
                    className="px-2 py-1 text-TextInputLabel josefin rounded-b-md text-xs">
                    Chars: {`${value.length}/${allowed_chars}`}
                </div>}
            </div>

        </div>
    )
}

export default TextInput