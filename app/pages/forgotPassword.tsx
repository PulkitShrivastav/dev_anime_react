import { useState } from "react"
import TextInput from "~/components/TextInput"
import CustomButton from "~/components/customButtons"

const ForgotPass = () => {

    const [EmailValue, setEmailValue] = useState('')
    const [EmailSuccess, setEmailSuccess] = useState(false)

    const handleClick = () => {

    }

    return (
        <div className="flex justify-center mt-4">
            <div className="w-full sm:w-[80%] lg:w-[60%] xl:w-[50%]">
                <div className="p-2 rounded-t-lg bg-logInSignUpNavBG text-white quicksand font-bold text-base">
                    <div className="w-fit ml-4">Forgot Password ?</div>
                </div>
                <div className="flex-col justify-items-center p-4 border-2 rounded-b-lg w-full">

                    <div className="p-4 quicksand text-sm font-semibold text-TextInput">
                        No worries — it happens. Enter the email associated with your account and we’ll help you reset your password.
                    </div>

                    <TextInput label="Email Address" width="w-full sm:w-[80%] lg:w-[60%]" validation_type="email"
                        allowed_chars={10} value={EmailValue} setValue={setEmailValue} Successfull={EmailSuccess}
                        setSuccessfull={setEmailSuccess} />

                    <CustomButton label="Submit" active={EmailSuccess} onClick={handleClick} />

                </div>
            </div>
        </div>
    )
}

export default ForgotPass