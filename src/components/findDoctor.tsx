import { FaSearch } from "react-icons/fa"
import { doctors } from "./doctorsList"
import { useState,useEffect } from "react"
import { FaBell } from "react-icons/fa"
// import { BookOppointment } from "./bookOppointment"
import { useNavigate } from "react-router-dom"

export const FindDoctor = () => {
    const [doctorsList, setDoctorsList] = useState(doctors);//setDoctorsList
    const [filterDoctors, setFilterDoctors] = useState(doctors);
    // const [isOpenPopup,setIsopenPopup] =useState(false)
    const navigate =useNavigate()
    const getInitials = (name: string) => {
        return name
            .split(" ")
            .filter(word => !word.includes("."))
            .map(word => word[0])
            .join("")
            .toUpperCase()
    }
    const searchDoctor = (value: string) => {
        if (value.length >= 3) {
            const updatedDoctors = doctorsList.filter((item) =>
                item.name.toLowerCase().includes(value.toLowerCase()) || item.specialty.toLowerCase().includes(value.toLowerCase())
            )
            console.log("filterDoctors", filterDoctors)
            setFilterDoctors(updatedDoctors)
        } else {
            setFilterDoctors(doctorsList)
        }
    }
    const isDoctorAvailable = (val: boolean) => {

        if (val === true) {
            return "Available"
        } else {
            return "Busy"
        }
    }
    const openBooknowPopup =(id:number)=>{
// setIsopenPopup(true)
navigate(`/booking/${id}`)
    }
    useEffect(()=>{
setDoctorsList(doctors)
    },[])
    return (<>
    <div className="flex flex-col h-screen bg-light-500 mx-auto max-w-md ">
        <div className="rounded bg-green-300 border-2 p-2 flex justify-between item-center">
            <div>
            <p className="font-bold text-white">Find Doctor</p>
            <span>Hyderabad,Telangana</span>
            </div>
            <FaBell className="text-yellow-400 text-xl"/>
        </div>
        <div className="p-2 flex items-center">
            <FaSearch color="text-gray-400" />
            <input type="search" placeholder="Search Speciality or Doctorname" className="w-100 rounded border-2 border-light-300 ms-2 p-1" onChange={(e) => searchDoctor(e.target.value)} />
        </div>
        {filterDoctors && (filterDoctors.length) > 0 ? filterDoctors.map((doctor: any) => {
            return (
                <div className="flex  flex-col rounded-xl border-gray-200 border-1 p-2  mb-2 w-full shadow-sm bg-white">
                    <div className="flex gap-2">
                        <span className="bg-blue-200  rounded-full w-10 h-10  flex items-center justify-center">{getInitials(doctor.name)}</span>
                        <div >
                            <p className="font-bold">{doctor.name}</p>
                            <p className="text-gray-500">{doctor.specialty}</p>
                            <div className="flex gap-2">
                                <p> ⭐ {doctor.rating}</p>
                                <p>{`${doctor.experience} yrs exp`}</p>
                                <p className={`rounded ${doctor.available ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{isDoctorAvailable(doctor.available)}</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex w-full justify-between">
                        <p>{doctor.fee}/visit</p>
                        <button className={` ${doctor.available ? " border rounded bg-blue-300 p-1" : "border rounded bg-gray-300 p-1 disable"} `}  disabled={!doctor.available} onClick={()=>openBooknowPopup(doctor.id)}>Book Now</button>
                    </div>

                </div>
            )
        }) : <p className="text-red-500 font-bold text-center">NO Doctors Found</p>
        }
    </div>
   {/* {isOpenPopup && <BookOppointment/>}  */}
    </>
   
    
)
}