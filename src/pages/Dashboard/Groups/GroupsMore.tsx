import { ArrowLeftOutlined, DeleteFilled, EditFilled } from "@ant-design/icons"
import { useQueryClient } from "@tanstack/react-query"
import { Button, Modal } from "antd"
import { useState } from "react"
import { useCookies } from "react-cookie"
import { useNavigate, useParams } from "react-router-dom"
import { Delete, GetById } from "../../../services"
import { FormatDate, QueryPATH } from "../../../components"
import { LoadingWhite } from "../../../assets/images"

const GroupMore = () => {
    const { groupId } = useParams()
    const navigate = useNavigate()
    const [cookies] = useCookies(['token'])
    const queryClient = useQueryClient()
    const [deleteModal, setDeleteModal] = useState<boolean>(false)
    // Get Signle Data
    const { data = {}, isLoading } = GetById(QueryPATH.groupMore, groupId, cookies.token, "/groups")
    // Delete part
    const { mutate: GroupDelete, isPending } = Delete("/groups", cookies.token, groupId, navigate, QueryPATH.groups, queryClient)
    console.log(data);
    
    return (
        <div className="p-5 bg-slate-600 h-screen">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate(-1)} className="text-[25px] duration-300 hover:scale-[1.2] text-white cursor-pointer"> <ArrowLeftOutlined /> </button>
                    <h1 className="font-bold text-[25px] text-amber-400 ">{isLoading ? <img src={LoadingWhite} alt="LoadingWhite" width={50}/> : data.name}</h1>
                </div>
                <div className="flex items-center gap-2">
                    <Button onClick={() => setDeleteModal(true)} size="large" className="bg-red-500! hover:scale-[1.1]! active:opacity-50!" type="primary" icon={<DeleteFilled />}></Button>
                    <Button onClick={() => navigate('update')} icon={<EditFilled />} size="large" type="text" className="bg-linear-to-br! from-amber-300! to-amber-500 text-white! border! border-amber-500!  hover:scale-[1.1] active:opacity-40 duration-300!">Update</Button>
                </div>
            </div>
            <div className="p-5 mb-10 flex justify-between mx-auto border mt-5 hover:scale-[1.1] duration-300  border-amber-400 shadow-amber-400  hover:shadow-[0_0_10px_5px] rounded-xl w-[50%]">
                <ul className=" flex flex-col gap-5 ">
                    <li className="flex flex-col">
                        <span className="text-[10px] border-b mb-2 text-slate-400">#ID</span>
                        <strong className="text-white">{data.id}</strong>
                    </li>
                    <li className="flex flex-col">
                        <span className="text-[10px] border-b mb-2 text-slate-400">Name</span>
                        <strong className="text-white">{data.name}</strong>
                    </li>
                    <li className="flex flex-col">
                        <span className="text-[10px] border-b mb-2 text-slate-400">Stack name</span>
                        <strong className="text-white">{data?.stack?.name}</strong>
                    </li>
                    <li className="flex flex-col">
                        <span className="text-[10px] border-b mb-2 text-slate-400">Teacher name</span>
                        <strong className="text-white">{data?.teacher?.firstName} {data?.teacher?.lastName}</strong>
                    </li>
                </ul>
                <ul className=" flex flex-col gap-5 ">
                    <li className="flex flex-col">
                        <span className="text-[10px] border-b mb-2 text-slate-400">Startend At</span>
                        <strong className="text-white">{FormatDate(data.startDate)}</strong>
                    </li>
                    <li className="flex flex-col">
                        <span className="text-[10px] border-b mb-2 text-slate-400">Ended At</span>
                        <strong className="text-white">{FormatDate(data.endDate)}</strong>
                    </li>
                </ul>
            </div>
            <Modal confirmLoading={isPending} onOk={() => GroupDelete()} open={deleteModal} onCancel={() => setDeleteModal(false)} title="Do you want to delete!"></Modal>
        </div>
    )
}

export default GroupMore