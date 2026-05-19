import { useEffect, useState } from "react"
import TextInput from "./TextInput"
import CustomButton from "./customButtons"

const SignUpComp = () => {

    const [EmailValue, setEmailValue] = useState('')
    const [PassValue, setPassValue] = useState('')
    const [ConfPassValue, setConfPassValue] = useState('')
    const [FirstNameValue, setFirstNameValue] = useState('')
    const [LastNameValue, setLastNameValue] = useState('')

    const [EmailSuccess, setEmailSuccess] = useState(false)
    const [PassSuccess, setPassSuccess] = useState(false)
    const [ConfPassSuccess, setConfPassSuccess] = useState(false)
    const [FirstNameSuccess, setFirstNameSuccess] = useState(false)
    const [LastNameSuccess, setLastNameSuccess] = useState(false)

    const [Active, setActive] = useState(false)

    useEffect(() => {
        if (EmailSuccess && PassSuccess && ConfPassSuccess && FirstNameSuccess && LastNameSuccess) {
            setActive(true)
        } else {
            setActive(false)
        }
    }, [EmailSuccess, PassSuccess, ConfPassSuccess, FirstNameSuccess, LastNameSuccess])

    const handleClick = () => {
        console.log(`Email: ${EmailValue} | Pass: ${PassValue} | Conf: ${ConfPassValue} | First Name: ${FirstNameValue} | LastName: ${LastNameValue}`)
    }

    return (
        <div className="flex-col justify-items-center p-4 border-2 rounded-b-lg w-full">

            <TextInput label="First Name" width="w-full sm:w-[80%] lg:w-[60%]" validation_type='text_only'
                allowed_chars={15} value={FirstNameValue} setValue={setFirstNameValue} Successfull={FirstNameSuccess}
                setSuccessfull={setFirstNameSuccess} />

            <TextInput label="Last Name" width="w-full sm:w-[80%] lg:w-[60%]" validation_type='text_only'
                allowed_chars={15} value={LastNameValue} setValue={setLastNameValue} Successfull={LastNameSuccess}
                setSuccessfull={setLastNameSuccess} />

            <TextInput label="Email Address" width="w-full sm:w-[80%] lg:w-[60%]" validation_type="email"
                allowed_chars={10} value={EmailValue} setValue={setEmailValue} Successfull={EmailSuccess}
                setSuccessfull={setEmailSuccess} />

            <TextInput label="Password" PassInputs={{ showMeter: true, min_req_pass_chars: 12, }}
                width="w-full sm:w-[80%] lg:w-[60%]" validation_type="password"
                allowed_chars={15} value={PassValue} setValue={setPassValue} Successfull={PassSuccess}
                setSuccessfull={setPassSuccess} />

            <TextInput label="Confirm Password" width="w-full sm:w-[80%] lg:w-[60%]" validation_type="confirm_password"
                allowed_chars={15} value={ConfPassValue} setValue={setConfPassValue} PasswordValue={PassValue}
                Successfull={ConfPassSuccess} setSuccessfull={setConfPassSuccess} />

            <CustomButton label="Submit" active={Active} onClick={handleClick} />
        </div>
    )
}

export default SignUpComp