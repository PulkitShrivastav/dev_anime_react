import { useEffect, useState } from "react"
import TextInput from "./TextInput"
import CustomButton from "./customButtons"

const LoginComp = () => {
    const [newValue, setNewValue] = useState('')
    const [passValue, setPassValue] = useState('')
    const [active, setActive] = useState(false)

    const handleClick = () => {
        console.log('Button Clicked')
    }

    return (
        <div className="flex-col justify-items-center p-4 border-2 rounded-b-lg w-full">
            <TextInput label="Email Address" width="w-full sm:w-[80%] lg:w-[60%]" validation_type="email"
                allowed_chars={10} value={newValue} setValue={setNewValue} />
            <TextInput label="Password" showMeter={true} width="w-full sm:w-[80%] lg:w-[60%]" validation_type="password"
                allowed_chars={15} value={passValue} setValue={setPassValue} />
            <CustomButton label="Submit" active={active} onClick={handleClick} />

            <button onClick={() => setActive(!active)} >{active ? 'Deactive' : 'Active'}</button>

        </div>
    )
}

export default LoginComp