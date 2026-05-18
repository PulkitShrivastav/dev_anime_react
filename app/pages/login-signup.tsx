import { useIsLoggedIn } from "~/hooks/useIsLoggedIn"
import TextInput from "~/components/TextInput"
import { useState } from "react"
import LoginComp from "~/components/loginComp"
import SignUpComp from "~/components/signUpComp"

const Login = () => {
    // const { status, logIn, logOut } = useIsLoggedIn()
    // const handleClick = () => {
    //     console.log("Clicked")
    //     status ? logOut() : logIn()
    // }

    const [chosenSec, setChosenSec] = useState<'login' | 'signup'>('login')
    const navButtonClass = "text-center w-[50%] rounded-t-md text-sm quicksand font-bold transition duration-500"
    const activeClass = 'bg-logInSignUpNavBG text-logInSignUpNavText'
    const deactiveClass = `bg-logInSignUpNavBG/70 text-logInSignUpNavText/70 hover:bg-logInSignUpNavBGHover 
    hover:text-logInSignUpNavTextHover`

    return (
        <>
            {/* <button onClick={handleClick}>Fake login</button> */}
            <div className="mt-[2rem] flex-col justify-items-center p-2">
                <div className="w-full sm:w-[80%] lg:w-[60%] xl:w-[50%]">
                    <div className="flex items-center justify-center">
                        <div className={`${navButtonClass} ${chosenSec === 'login' ? activeClass : deactiveClass}`}
                            onClick={() => { setChosenSec('login') }}>Log In</div>
                        <div className={`${navButtonClass} ${chosenSec === 'signup' ? activeClass : deactiveClass}`}
                            onClick={() => { setChosenSec('signup') }}>Sign Up</div>
                    </div>
                    {chosenSec === 'login' ? <LoginComp /> : <SignUpComp />}
                </div>
            </div>
        </>
    )
}

export default Login