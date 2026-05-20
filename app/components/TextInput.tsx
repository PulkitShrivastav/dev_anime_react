import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react"
import gsap from "gsap"

type textInputProps = {
    label: string,
    width: string,
    validation_type: 'num_only' | 'email' | 'text_only' | 'password' | 'confirm_password',
    allowed_chars: number,
    value: string,
    setValue: Dispatch<SetStateAction<string>>,
    PassInputs?: MeterTypeProps | NonMeterTypeProps,
    PasswordValue?: string,
    Successfull: boolean,
    setSuccessfull: Dispatch<SetStateAction<boolean>>,
}

type MeterTypeProps = {
    showMeter: true,
    min_req_pass_chars: number
}

type NonMeterTypeProps = {
    showMeter: false,
    min_req_pass_chars: never
}

const TextInput = ({
    label, width, validation_type, allowed_chars,
    value, setValue, PassInputs, PasswordValue,
    Successfull, setSuccessfull
}: textInputProps) => {

    const [message, setMessage] = useState('')
    const [myPlcHldr, setPlcrHldr] = useState(true)
    const [showPass, setShowPass] = useState(true)
    const [onPassIcon, setOnPassIcon] = useState(false)
    const [showMeter, setShowMeter] = useState(false)
    const [minPassChars, setMinPassChars] = useState<number | null>(null)

    const comp_label = useRef<HTMLDivElement>(null)
    const comp_counter = useRef<HTMLDivElement>(null)
    const comp_message = useRef<HTMLDivElement>(null)
    const comp_input = useRef<HTMLInputElement>(null)
    const comp_meter = useRef<HTMLDivElement>(null)
    const comp_meter_indi = useRef<HTMLDivElement>(null)
    const comp_PassIcon = useRef<HTMLDivElement>(null)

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

        if (validation_type === 'password' || validation_type === 'confirm_password') {
            setShowPass(false)
        }

        validation_type === 'password' ? gsap.set(comp_PassIcon.current, {
            y: 30,
            fill: 'var(--color-TextInput)'
        }) : null

        if (PassInputs?.showMeter) {
            setShowMeter(true)
            setMinPassChars(PassInputs.min_req_pass_chars)
        }

    }, [])

    useEffect(() => {
        if (showMeter && validation_type === 'password') {
            gsap.set(comp_meter.current, {
                scaleY: 0,
                transformOrigin: 'center top',
                backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--color-TextInput')
            })
            gsap.set(comp_meter_indi.current, {
                scaleX: 0,
                transformOrigin: 'center left'
            })
        }

        !showMeter ? gsap.set(comp_counter.current, {
            scaleY: 0,
            transformOrigin: 'center top',
            backgroundColor: '#2a2a2a'
        }) : null
    }, [showMeter])

    useEffect(() => {
        if (validation_type !== 'confirm_password' && !showMeter && value.length !== 0) {
            console.log(`${validation_type}, UseEffect called`)
            checkFinalState()
        }
    }, [value])

    useEffect(() => {
        if (validation_type === 'confirm_password' && value.length > 0) {
            checkFinalState()
        }
    }, [PasswordValue])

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

    const scaleMeterIndi = (points: number) => {

        const red = '#FF3B3B'
        const orange = '#FF8A00'
        const yellow = '#FFD400'
        const green = '#22FF66'

        let state_color: string = ''

        if (points <= 0.4) {
            state_color = red
        } else if (points <= 0.6) {
            state_color = orange
        } else if (points <= 0.8) {
            state_color = yellow
        } else {
            state_color = green
        }

        gsap.to(comp_meter_indi.current, {
            scaleX: points,
            backgroundColor: state_color,
            duration: 0.3,
            ease: 'linear'
        })
    }

    const focused = () => {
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
            if (showMeter) {
                tl.to(comp_meter.current, {
                    scaleY: 1,
                    duration: 0.1,
                    ease: 'linear'
                })
            } else {
                tl.to(comp_counter.current, {
                    scaleY: 1,
                    duration: 0.1,
                    ease: 'linear'
                })
            }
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
            if (showMeter) {
                tl.to(comp_meter.current, {
                    scaleY: 0,
                    duration: 0.1,
                    ease: 'linear'
                })
            } else {
                tl.to(comp_counter.current, {
                    scaleY: 0,
                    duration: 0.1,
                    ease: 'linear'
                })
            }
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
            if (value.length === 0) {
                setInputState('normal')
                setSuccessfull(false)
            } else if (!showMeter) {
                checkFinalState()
            }
        }
    }

    const email_final_state = () => {
        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            setMessage('✅ Email.')
            setInputState('success')
            setSuccessfull(true)
        } else {
            setMessage('Invalid Email.')
            setInputState('error')
            setSuccessfull(false)
        }
    }

    const conf_final_state = () => {
        if (!PasswordValue) {
            setMessage('Password Field Is Empty.')
            setInputState('normal')
            setSuccessfull(false)
        } else if (value !== PasswordValue) {
            setMessage(`Password value doesn't match.`)
            setInputState('error')
            setSuccessfull(false)
        } else {
            setMessage('✅ Password Confirmed.')
            setInputState('success')
            setSuccessfull(true)
        }
    }

    const text_final_state = () => {
        if (value.length > 0) {
            setMessage(`✅ ${label}.`)
            setInputState('success')
            setSuccessfull(true)
        } else {
            setSuccessfull(false)
        }
    }

    const only_pass_final_state = () => {
        if (showMeter) {
            return
        } else if (value.length > 0) {
            setMessage('✅ Password.')
            setInputState('success')
            setSuccessfull(true)
        }
    }

    const checkFinalState = () => {
        switch (validation_type) {
            case 'email': email_final_state(); break
            case 'confirm_password': conf_final_state(); break
            case 'password': only_pass_final_state(); break
            default: text_final_state(); break
        }
    }

    const valid_email = (curr_val: string) => {
        const val_len = curr_val.length
        const last_char = curr_val.substring(val_len - 1, val_len)
        let isAtPresent: boolean = false

        if (/[@]/.test(value)) {
            isAtPresent = true
        }

        if (last_char === ' ') {
            setMessage('Whitespace is not allowed.')
            runError()
            setValue(curr_val.substring(0, val_len - 1))
        } else if (!/^[^@]*@?[^@]*$/.test(curr_val)) {
            setMessage('Only single @ character allowed.')
            runError()
            if (last_char === '@') {
                setValue(curr_val.substring(0, val_len - 1))
            } else {
                const first_index = curr_val.indexOf('@')
                const cleanValue = curr_val.slice(0, first_index + 1) + curr_val.slice(first_index + 1).replaceAll('@', '')
                setValue(cleanValue)
            }
        } else if (val_len !== 0 && !/[a-zA-Z0-9@.]/.test(last_char)) {
            setMessage('Special characters are not allowed.')
            runError()
            setValue(curr_val.substring(0, val_len - 1))
        }
    }

    const runError = () => {
        const styles = getComputedStyle(document.documentElement)
        const er_color: string = styles.getPropertyValue('--color-error').trim()
        const bs_color: string = styles.getPropertyValue('--color-TextInput').trim()

        gsap.set(comp_message.current, {
            color: er_color,
        })
        gsap.to(comp_label.current, {
            backgroundColor: er_color,
            duration: 0.3,
        })
        gsap.to(comp_input.current, {
            borderColor: er_color,
            duration: 0.3,
        })
        gsap.to(comp_counter.current, {
            backgroundColor: er_color,
            duration: 0.3,
        })
        gsap.to(comp_message.current, {
            opacity: 1,
            duration: 0.3,
        })
        gsap.to(comp_label.current, {
            backgroundColor: bs_color,
            duration: 0.3,
            delay: 0.5,
        })
        gsap.to(comp_input.current, {
            borderColor: bs_color,
            duration: 0.3,
            delay: 0.5,
        })
        gsap.to(comp_counter.current, {
            backgroundColor: bs_color,
            duration: 0.3,
            delay: 0.5,
        })
        gsap.to(comp_message.current, {
            opacity: 0,
            duration: 0.3,
            delay: 0.5,
        })
    }

    const textValidation = (curr_val: string, nums: boolean) => {
        const val_len = curr_val.length
        const last_char = curr_val.substring(val_len - 1, val_len)

        if (nums) {
            if (/[^0-9]/.test(last_char)) {
                setValue(curr_val.substring(0, val_len - 1))
                setMessage('Only Numeric Characters.')
                runError()
            }
        } else {
            if (/[^A-Za-z]/.test(last_char)) {
                setValue(curr_val.substring(0, val_len - 1))
                setMessage('Only Alphabetic Characters.')
                runError()
            }
        }
    }

    const runValidations = (curr_val: string) => {
        switch (validation_type) {
            case 'email': valid_email(curr_val); break
            case 'password': handlePassValidation(curr_val); break
            case 'text_only': textValidation(curr_val, false); break
            case 'num_only': textValidation(curr_val, true); break
        }
    }

    const handlePassValidation = (curr_val: string) => {
        const val_len = curr_val.length
        let points: number = 0
        if (!minPassChars || !showMeter) {
            return
        }
        if (val_len > allowed_chars) {
            curr_val = curr_val.substring(0, val_len - 1)
        }
        if (/[^A-Za-z0-9]/.test(curr_val)) {
            points = points + 0.2
        } else {
            setMessage('Atleast 1 special character.')
        }

        if (/[A-Z]/.test(curr_val)) {
            points = points + 0.2
        } else {
            setMessage('Atleast 1 uppercase character.')
        }

        if (/[a-z]/.test(curr_val)) {
            points = points + 0.2
        } else {
            setMessage('Atleast 1 lowercase character.')
        }

        if (/[0-9]/.test(curr_val)) {
            points = points + 0.2
        } else {
            setMessage('Atleast 1 number character.')
        }

        if (val_len < minPassChars) {
            setMessage(`Minimum ${minPassChars} characters.`)
        } else {
            points = points + 0.2
        }
        points = Number(points.toFixed(1))


        if (points <= 0.4) {
            setInputState('error')
            setSuccessfull(false)
        } else if (points > 0.4 && points <= 0.8) {
            setInputState('warning')
            setSuccessfull(false)
        } else {
            setMessage('✅ Password.')
            setInputState('success')
            setSuccessfull(true)
        }

        scaleMeterIndi(points)

    }

    const setInputState = (state: 'success' | 'error' | 'warning' | 'normal') => {
        const styles = getComputedStyle(document.documentElement)
        const er_color: string = styles.getPropertyValue('--color-error').trim()
        const ss_color: string = styles.getPropertyValue('--color-success').trim()
        const wr_corlor: string = styles.getPropertyValue('--color-warning').trim()
        const bs_color: string = styles.getPropertyValue('--color-TextInput').trim()

        let state_color: string = ''

        if (state === 'error') {
            state_color = er_color
        } else if (state === 'success') {
            state_color = ss_color
        } else if (state === 'warning') {
            state_color = wr_corlor
        } else {
            state_color = bs_color
        }

        gsap.set(comp_message.current, {
            color: state_color
        })

        gsap.to(comp_label.current, {
            backgroundColor: state_color,
            duration: 0.3,
            ease: 'linear'
        })

        gsap.to(comp_input.current, {
            borderColor: state_color,
            duration: 0.3,
            ease: 'linear'
        })

        if (validation_type === 'password' && showMeter) {
            gsap.to(comp_meter.current, {
                backgroundColor: state_color,
                duration: 0.3,
                ease: 'linear'
            })
        } else {
            gsap.to(comp_counter.current, {
                backgroundColor: state_color,
                duration: 0.3,
                ease: 'linear'
            })
        }

        if (state === 'normal' && value.length === 0) {
            gsap.to(comp_message.current, {
                opacity: 0,
                duration: 0.3,
                ease: 'linear'
            })
        } else if (state === 'normal' && validation_type === 'confirm_password') {
            gsap.to(comp_message.current, {
                opacity: 1,
                duration: 0.3,
                ease: 'linear'
            })
        } else {
            gsap.to(comp_message.current, {
                opacity: 1,
                duration: 0.3,
                ease: 'linear'
            })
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
                className={`border-2 w-full outline-none text-sm px-4 py-1 selection:bg-[#aca9bb] selection:text-[white]
                    quicksand font-bold placeholder:italic placeholder:font-normal text-TextInput`}
                onPaste={(e) => {
                    e.preventDefault()
                    handlePaste(e.clipboardData.getData('text'))
                }}
                onFocus={() => {
                    focused()
                }} onBlur={() => {
                    blurred()
                }} onChange={(e) => {
                    handleChange(e.target.value)
                }}
                placeholder={myPlcHldr ? label : ''} type={showPass ? 'text' : 'password'} spellCheck={false} />

            <div className={`flex justify-between`}>
                <div ref={comp_message} className="text-xs pl-4 py-1 josefin font-semibold"
                >{message}</div>
                {showMeter && validation_type === 'password' ? <div ref={comp_meter}
                    className="px-2 py-1 text-TextInputLabel josefin rounded-b-md text-xs text-end">
                    <div>{`${value.length}/${allowed_chars}`}</div>
                    <div className="w-[6rem] bg-[white] h-[7px] overflow-hidden border-2 border-[white]
                    rounded-full flex items-center justify-center mb-1">
                        <div ref={comp_meter_indi} className="h-full bg-[black] w-full" ></div>
                    </div>
                </div> : <div ref={comp_counter}
                    className="px-2 py-1 text-TextInputLabel josefin rounded-b-md text-xs">
                    Chars: {`${value.length}/${allowed_chars}`}
                </div>}
            </div>

        </div>
    )
}

export default TextInput