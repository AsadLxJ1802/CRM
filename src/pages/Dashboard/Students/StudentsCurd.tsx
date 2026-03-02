




import { ArrowLeftOutlined, SaveFilled } from "@ant-design/icons"
import { Button,  Input,  } from "antd"
import {  QueryPATH } from "../../../components"
import { useEffect, useState, type SubmitEvent } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { Create, GetById, Update } from "../../../services"
import { useCookies } from "react-cookie"
import {  useNavigate, useParams } from "react-router-dom"

const StudentsCurd = () => {
    const { studentsId } = useParams()
    const [cookies] = useCookies(['token'])
    const navigate = useNavigate()
    const queryClient = useQueryClient()

    const [firstName, setFirstName] = useState<string>("")
    const [lastName, setLastName] = useState<string>("")
    const [phone, setPhone] = useState<string>("")
    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")
   


    // Create logikasi
    const { mutate:CreateStudents, isPending } = Create("/students", cookies.token, navigate, queryClient, QueryPATH.students)
    // Update logikasi
    const { mutate: UpdateStudents } = Update("/students", cookies.token, studentsId, navigate, queryClient, QueryPATH.students, QueryPATH.studentsMore)

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        const data = { lastName, firstName, email,password,phone  }
        studentsId ? UpdateStudents(data) : CreateStudents(data)
    }
    

    const singleQuery = studentsId ? GetById(QueryPATH.studentsMore, studentsId, cookies.token, "/students"): null
    const singleInfo = singleQuery?.data
    
    
    useEffect(() => {
        if (studentsId && singleInfo) {
          setLastName(singleInfo.lastName || "")
          setFirstName(singleInfo.firstName || "")
          setEmail(singleInfo.email || "")
          setPhone(singleInfo.phone || "")
        }
      }, [singleInfo, studentsId])

    return (
        <form onSubmit={handleSubmit} autoComplete="off" className="p-5 bg-slate-600  h-screen">
            <div className="flex items-center justify-between">
                <div className="flex gap-2 items-center">
                    <button type="button" onClick={() => navigate(-1)}><ArrowLeftOutlined className="text-white! cursor-pointer hover:scale-[1.2] duration-300 text-[25px]" /></button>
                    <h2 className="font-bold text-[25px] text-amber-500">Students {studentsId ? "update" : "create"}</h2>
                    
                </div>
                <Button loading={isPending} htmlType="submit" icon={<SaveFilled />} size="large" type="primary" className="text-white! hover:scale-[1.1]! active:opacity-50! bg-amber-400!">Save</Button>
            </div>
            <div className="flex justify-center gap-5 m-5 w-[50%] mx-auto  border border-amber-500 hover:shadow-[0_0_5px_10px] hover:scale-[1.1] p-5 rounded-2xl duration-300 hover:shadow-amber-500">
                <div className="w-full flex flex-col gap-5">
                    <Input value={lastName} onChange={(e) => setLastName(e.target.value)} className=" bg-amber-200/50!"  size="large" allowClear placeholder="Enter  lastname" />
                    <Input value={firstName} onChange={(e) => setFirstName(e.target.value)}  className=" bg-amber-200/50!" size="large" allowClear placeholder="Enter  firstname" />
                    <Input value={phone} onChange={(e) => setPhone(e.target.value)}  className=" bg-amber-200/50!" size="large" allowClear placeholder="Enter  Phone" />
                </div>
                <div className="w-full  flex flex-col gap-5">
                    <Input value={email} onChange={(e) => setEmail(e.target.value)}  className=" bg-amber-200/50!" size="large" allowClear placeholder="Enter Email" />
                    <Input value={password} onChange={(e) => setPassword(e.target.value)}  className=" bg-amber-200/50!" size="large" allowClear placeholder="Enter Password" />
                </div>
            </div>
        </form>
    )
}

export default StudentsCurd


