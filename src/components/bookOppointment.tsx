import { BiLeftArrow } from "react-icons/bi"
import { useNavigate } from "react-router-dom"
export const BookOppointment = () => {
    const navigate = useNavigate();
    const goBack = () => {
        navigate(-1)
    }
    return (<div className="flex flex-col rounded-xl gap-2 border border-light-300">
        <div className="bg-green-700 flex rounded-3" >
            <BiLeftArrow onClick={goBack} />
            <p className="text-white font-bold">Book Appointment</p>
        </div>
        <div className="flex gap-2">
            <span className="bg-blue-200  rounded-full w-10 h-10  flex items-center justify-center">{"PS"}</span>
            <div>
                <p className="font-bold">{"prisa"}</p>
                <p className="text-gray-500">{"orthopedic  . $500/vist"} </p>
            </div>
        </div>
    </div>
    )
}