import { ArrowLeftOutlined, DeleteFilled, EditFilled } from "@ant-design/icons"
import { useQueryClient } from "@tanstack/react-query"
import { Button, Modal } from "antd"
import { useState } from "react"
import { useCookies } from "react-cookie"
import { useNavigate, useParams } from "react-router-dom"
import { Delete, GetById } from "../../../services"
import {   QueryPATH } from "../../../components"

const TeachersMore = () => {
    const { studentsId } = useParams()

    const navigate = useNavigate()
    const [cookies] = useCookies(['token'])
    const queryClient = useQueryClient()
    const [deleteModal, setDeleteModal] = useState<boolean>(false)

  

  
    const { data = {}, isLoading } = GetById(QueryPATH.teachersMore, studentsId, cookies.token, "/students")
    console.log(data);
    
    const { mutate: GroupDelete, isPending } = Delete("/students", cookies.token, studentsId, navigate, QueryPATH.students, queryClient)
    return (
        <div className="p-5 bg-slate-600 h-screen">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate(-1)} className="text-[25px] duration-300 hover:scale-[1.2] cursor-pointer text-white!"> <ArrowLeftOutlined /> </button>
                    <h1 className="font-bold text-[25px] text-amber-500">{isLoading ? "loading..." : `${data.lastName}  ${data.firstName}`}</h1>                    
                </div>
                <div className="flex items-center gap-2">
                    <Button onClick={() => setDeleteModal(true)} size="large" className="bg-red-500! hover:scale-[1.1] active:opacity-50" type="primary" icon={<DeleteFilled />}></Button>
                    <Button onClick={() => navigate('update')} icon={<EditFilled />} className="text-white! hover:scale-[1.1]! active:opacity-50! bg-amber-400!" size="large" type="primary">Update</Button>
                </div>
            </div>
            <div className="p-5 mb-10 flex justify-between border mt-5 mx-auto border-amber-500 hover:shadow-[0_0_5px_10px] duration-300 hover:scale-[1.1] hover:shadow-amber-500 rounded-xl w-[50%]">
                <ul className=" flex flex-col gap-5 ">
                    <li className="flex flex-col">
                        <span className="text-[10px] text-slate-400">#ID</span>
                        <strong>{data.id}</strong>
                    </li>
                    <li className="flex flex-col">
                        <span className="text-[10px] text-slate-400">LastName / FirstName</span>
                        <strong>{`${data.lastName} ${data.firstName}`}</strong>
                    </li>
                    
                </ul>
                <ul className=" flex flex-col gap-5 ">
                    <li className="flex flex-col">
                        <span className="text-[10px] text-slate-400">Email</span>
                        <strong>{data.email}</strong>
                    </li>
                    <li className="flex flex-col">
                        <span className="text-[10px] text-slate-400">phone</span>
                        <strong>{data.phone}</strong>
                    </li>
                </ul>
            </div>
            <Modal confirmLoading={isPending} onOk={() => GroupDelete()} open={deleteModal} onCancel={() => setDeleteModal(false)} title="Do you want to delete!"></Modal>
        </div>
    )
}

export default TeachersMore