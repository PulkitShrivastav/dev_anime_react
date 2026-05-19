import { useEffect, useState } from "react"
import TextInput from "./TextInput"
import CustomButton from "./customButtons"

const LoginComp = () => {
    const [EmailValue, setEmailValue] = useState('')
    const [EmailSuccess, setEmailSuccess] = useState(false)

    const [PassValue, setPassValue] = useState('')
    const [PassSuccess, setPassSuccess] = useState(false)

    const [active, setActive] = useState(false)


    useEffect(() => {
        console.log(`EmailSuccess: ${EmailSuccess} | PassSuccess: ${PassSuccess}`)
        if (EmailSuccess && PassSuccess) {
            setActive(true)
        } else {
            setActive(false)
        }
    }, [EmailSuccess, PassSuccess])


    const handleClick = () => {
        console.log(`EmailValue: ${EmailValue} | PassValue: ${PassValue}`)
    }

    return (
        <div className="flex-col justify-items-center p-4 border-2 rounded-b-lg w-full">

            <TextInput label="Email Address" width="w-full sm:w-[80%] lg:w-[60%]" validation_type="email"
                allowed_chars={10} value={EmailValue} setValue={setEmailValue} Successfull={EmailSuccess}
                setSuccessfull={setEmailSuccess} />

            <TextInput label="Password"
                width="w-full sm:w-[80%] lg:w-[60%]" validation_type="password"
                allowed_chars={15} value={PassValue} setValue={setPassValue} Successfull={PassSuccess}
                setSuccessfull={setPassSuccess} />

            {/* <TextInput label="Password" PassInputs={{ showMeter: true, min_req_pass_chars: 12, }}
                width="w-full sm:w-[80%] lg:w-[60%]" validation_type="password"
                allowed_chars={15} value={passValue} setValue={setPassValue} /> */}

            {/* <TextInput label="Confirm Password" width="w-full sm:w-[80%] lg:w-[60%]" validation_type="confirm_password"
                allowed_chars={15} value={ConfPassValue} setValue={setConfPassValue} PasswordValue={passValue} /> */}
            {/* <TextInput label="Text Only" width="w-full sm:w-[80%] lg:w-[60%]" validation_type='text_only'
                allowed_chars={15} value={TextOnlyValue} setValue={setTextOnlyValue} /> */}
            {/* <TextInput label="Number Only" width="w-full sm:w-[80%] lg:w-[60%]" validation_type='num_only'
                allowed_chars={15} value={NumOnlyValue} setValue={setNumOnlyValue} /> */}

            <CustomButton label="Submit" active={active} onClick={handleClick} />

            <button className="border-2 border-[black] bg-black text-[white] p-2 rounded-lg hover:bg-[black]/50 hover:text-[white]/70 transition duration-300"
                onClick={() => setActive(!active)} >{active ? 'Deactive' : 'Active'}</button>

        </div>
    )
}

export default LoginComp