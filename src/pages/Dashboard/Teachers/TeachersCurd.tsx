




import { ArrowLeftOutlined, SaveFilled } from "@ant-design/icons"
import { Button,  Input,  } from "antd"
import { CustomSelect, QueryPATH } from "../../../components"
import { useEffect, useState, type SubmitEvent } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { Create, GetById, Update } from "../../../services"
import { useCookies } from "react-cookie"
import { useNavigate, useParams } from "react-router-dom"

const TeacherCrud = () => {
    const { stackId: stackPathId, teacherId } = useParams()
    const [cookies] = useCookies(['token'])
    const navigate = useNavigate()
    const queryClient = useQueryClient()

    const [firstName, setFirstName] = useState<string>("")
    const [lastName, setLastName] = useState<string>("")
    const [phone, setPhone] = useState<string>("")
    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [stackId, setStackId] = useState<number | null>(stackPathId ? Number(stackPathId) : null)
   


    // Create logikasi
    const { mutate:CreateTeachers, isPending } = Create("/teachers", cookies.token, navigate, queryClient, QueryPATH.teachers)
    // Update logikasi
    const { mutate: UpdateTeachers } = Update("/teachers", cookies.token, teacherId, navigate, queryClient, QueryPATH.teachers, QueryPATH.teachersMore)

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        const data = { lastName, firstName, email,password,phone , stackId }
        
        
        teacherId ? UpdateTeachers(data) : CreateTeachers(data)
    }
    
    // Single Teacher

    const singleQuery = teacherId ? GetById(QueryPATH.teachersMore, teacherId, cookies.token, "/teachers"): null
    const singleInfo = singleQuery?.data
    
    
    
    useEffect(() => {
        if (teacherId && singleInfo) {

          setLastName(singleInfo.lastName || "")
          setFirstName(singleInfo.firstName || "")
          setEmail(singleInfo.email || "")
          setPhone(singleInfo.phone || "")
          setStackId(singleInfo.stackId || null)
          setPassword(singleInfo.password )

        }
      }, [singleInfo,teacherId])

    return (
        <form onSubmit={handleSubmit} autoComplete="off" className="p-5 h-screen bg-slate-600">
            <div className="flex items-center justify-between">
                <div className="flex gap-2 items-center">
                    <button type="button" onClick={() => navigate(-1)}><ArrowLeftOutlined className="text-white! cursor-pointer hover:scale-[1.2] duration-300 text-[25px]" /></button>
                    <h2 className="font-bold text-[25px] text-amber-500">Teachers {teacherId ? "update" : "create"}</h2>
                    
                </div>
                <Button loading={isPending} htmlType="submit" icon={<SaveFilled />} size="large" className="text-white! hover:scale-[1.1]! active:opacity-50! bg-amber-400!" type="primary">Save</Button>
            </div>
            <div className="flex justify-between p-5 rounded-3xl   items-center w-[50%] mx-auto hover:scale-[1.1] duration-300 hover:shadow-[0_0_10px_5px] border border-amber-500 hover:shadow-amber-500  gap-5 m-5">
                <div className="w-full flex flex-col gap-5">
                    <Input value={lastName} onChange={(e) => setLastName(e.target.value)} size="large" className="  bg-amber-200/50!" allowClear placeholder="Enter  lastname" />
                    <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} size="large" className="  bg-amber-200/50!" allowClear placeholder="Enter  firstname" />
                    <Input value={phone} onChange={(e) => setPhone(e.target.value)} size="large" className="  bg-amber-200/50!" allowClear placeholder="Enter  Phone" />

                </div>
                <div className="w-full flex flex-col gap-5">
                    <Input value={email} onChange={(e) => setEmail(e.target.value)} size="large"  className="  bg-amber-200/50!"allowClear placeholder="Enter Email" />
                    <Input value={password} onChange={(e) => setPassword(e.target.value)} size="large" className="  bg-amber-200/50!" allowClear placeholder="Enter Password" />
                    <CustomSelect disabled={stackPathId ? true : false} value={stackId} setValue={setStackId} extraClass="w-full!  bg-amber-200/50!" queryKey={QueryPATH.stacks} requestTitle="/stacks" />
                </div>
            </div>
        </form>
    )
}

export default TeacherCrud


