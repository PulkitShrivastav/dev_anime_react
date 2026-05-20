import { useEffect, useState } from "react"
import TextInput from "~/components/TextInput"
import CustomButton from "~/components/customButtons"

const ChangePassword = () => {
    const [PassValue, setPassValue] = useState('')
    const [ConfPassValue, setConfPassValue] = useState('')

    const [PassValueSuccess, setPassValueSuccess] = useState(false)
    const [ConfPassSuccess, setConfPassSuccess] = useState(false)
    const [Active, setActive] = useState(false)

    useEffect(() => {
        if (PassValueSuccess && ConfPassSuccess) {
            setActive(true)
        } else {
            setActive(false)
        }
    }, [PassValueSuccess, ConfPassSuccess])

    const handleClick = () => {

    }

    return (
        <div className="flex justify-center mt-4">
            <div className="w-full sm:w-[80%] lg:w-[60%] xl:w-[50%]">
                <div className="p-2 rounded-t-lg bg-logInSignUpNavBG text-white quicksand font-bold text-base">
                    <div className="w-fit ml-4">Reset Password</div>
                </div>
                <div className="flex-col justify-items-center p-4 border-2 rounded-b-lg w-full">

                    <div className="p-4 quicksand text-sm font-semibold text-TextInput">
                        Verifcation Successfull. Please Create Your New Password.
                    </div>

                    <TextInput label="Password" PassInputs={{ showMeter: true, min_req_pass_chars: 12, }}
                        width="w-full sm:w-[80%] lg:w-[60%]" validation_type="password"
                        allowed_chars={15} value={PassValue} setValue={setPassValue} Successfull={PassValueSuccess}
                        setSuccessfull={setPassValueSuccess} />

                    <TextInput label="Confirm Password" width="w-full sm:w-[80%] lg:w-[60%]" validation_type="confirm_password"
                        allowed_chars={15} value={ConfPassValue} setValue={setConfPassValue} PasswordValue={PassValue}
                        Successfull={ConfPassSuccess} setSuccessfull={setConfPassSuccess} />

                    <CustomButton label="Submit" active={Active} onClick={handleClick} />

                </div>
            </div>
        </div>
    )
}

export default ChangePassword