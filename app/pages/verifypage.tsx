import { useParams } from "react-router"
import '../loader.css'

const VerifyPage = () => {
    const { token } = useParams()
    return (
        <>
            <div className="flex justify-center p-6 mt-4 h-[50vh] items-center">
                <div className="bg-logInSignUpNavBG text-white h-fit flex items-center gap-4 p-4 rounded-xl">
                    <div className="quicksand font-semibold">Please Wait.</div>
                    <span className="spinner-loader"></span>
                </div>
            </div>
        </>
    )
}

export default VerifyPage