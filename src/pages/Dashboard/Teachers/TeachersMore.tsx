import { ArrowLeftOutlined, DeleteFilled, EditFilled } from "@ant-design/icons"
import { useQueryClient } from "@tanstack/react-query"
import { Button, Input, Modal } from "antd"
import { useState } from "react"
import { useCookies } from "react-cookie"
import { useNavigate, useParams } from "react-router-dom"
import { Delete, GetAll, GetById } from "../../../services"
import {  CustomTable, QueryPATH } from "../../../components"
import { debounce } from "../../../hooks"
import { LoadingWhite } from "../../../assets/images"

const TeachersMore = () => {
    const { teacherId } = useParams()
    const [search, setSearch] = useState<string>("")
    const name = debounce(search, 1000)

    const navigate = useNavigate()
    const [cookies] = useCookies(['token'])
    const queryClient = useQueryClient()
    const [deleteModal, setDeleteModal] = useState<boolean>(false)

    const columns = [
        {
          title: 'ID',
          dataIndex: 'id'
        },
        {
          title: 'Name',
          dataIndex: 'name'
        },
        {
          title: 'Description',
          dataIndex: "description"
        },
        {
          title: 'Status',
          dataIndex: 'status'
        },
       
      ];

    // Get Signle Data

const groupsQuery = GetAll([name], `/teachers/${teacherId}/groups`, cookies.token,QueryPATH.teacherGroups,{ name })

const groups = groupsQuery.data || []

const groups2 = (groups ?? []).map((item, index) => ({
    ...item,
    key: index + 1,
    name: item.stack?.name,
    description: item.stack?.description,
  }))


const filteredGroups = groups2.filter(group =>
    group.name.toLowerCase().includes(search.toLowerCase())
  )
  

const { data = {}, isLoading: isLoading } = GetById(QueryPATH.teachersMore, teacherId, cookies.token, "/teachers")
    // Delete part
    const { mutate: GroupDelete, isPending } = Delete("/teachers", cookies.token, teacherId, navigate, QueryPATH.teachers, queryClient)
    return (
        <div className="p-5 bg-slate-600 h-screen">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate(-1)} className="text-[25px] duration-300 hover:scale-[1.2] cursor-pointer text-white!"> <ArrowLeftOutlined /> </button>
                    <h1 className="font-bold text-[25px] text-amber-500">{isLoading ? <img src={LoadingWhite} alt="LoadingWhite" width={50}/> : `${data.lastName}  ${data.firstName}`}</h1>                    
                </div>
                <div className="flex items-center gap-2">
                    <Button onClick={() => setDeleteModal(true)} size="large" className="bg-red-500!  hover:scale-[1.1]! active:opacity-50" type="primary" icon={<DeleteFilled />}></Button>
                    <Button onClick={() => navigate('update')} className="text-white! hover:scale-[1.1]! active:opacity-50! bg-amber-400!" icon={<EditFilled />} size="large" type="primary">Update</Button>
                </div>
            </div>
            <div className="p-5 mb-10 flex justify-between border mt-5 border-slate-400 rounded-xl w-[50%]">
                <ul className=" flex flex-col gap-5 ">
                    <li className="flex flex-col">
                        <span className="text-[10px] border-b mb-2 text-slate-400 ">#ID</span>
                        <strong className="text-white">{data.id}</strong>
                    </li>
                    <li className="flex flex-col">
                        <span className="text-[10px] border-b mb-2 text-slate-400 ">LastName FirstName</span>
                        <strong className="text-white">{`${data.lastName} ${data.firstName}`}</strong>
                    </li>
                    
                </ul>
                <ul className=" flex flex-col gap-5 ">
                    <li className="flex flex-col">
                        <span className="text-[10px] border-b mb-2 text-slate-400 ">Groups</span>
                        <strong className="text-white">{data?.groups?.length}</strong>
                    </li>
                    <li className="flex flex-col">
                        <span className="text-[10px] border-b mb-2 text-slate-400 ">phone</span>
                        <strong className="text-white">{data.phone}</strong>
                    </li>
                </ul>
            </div>
            <Modal confirmLoading={isPending} onOk={() => GroupDelete()} open={deleteModal} onCancel={() => setDeleteModal(false)} title="Do you want to delete!"></Modal>

            <div className="border border-amber-500 rounded-md p-5 ">
                <h2 className="text-lg font-bold mb-3 text-amber-500">Groups</h2>
                <Input onChange={(e) => setSearch(e.target.value)} className="w-70! mb-8 bg-amber-200/50!" size="large" allowClear placeholder="Search group by name" />                      
                <CustomTable loading={isLoading} columns={columns} data={filteredGroups} />

            </div>
        </div>
    )
}

export default TeachersMore