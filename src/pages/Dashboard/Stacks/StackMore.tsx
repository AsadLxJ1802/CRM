import { ArrowLeftOutlined, DeleteFilled, EditFilled } from "@ant-design/icons"
import { Button, Modal } from "antd"
import { useNavigate, useParams } from "react-router-dom"
import { useCookies } from "react-cookie"
import { FormatDate, QueryPATH } from "../../../components"
import { useState } from "react"
import { Delete, GetById } from "../../../services"
import { useQueryClient } from "@tanstack/react-query"
import Groups from "../Groups/Groups"
import { LoadingWhite } from "../../../assets/images"

const StackMore = () => {
  const { stackId } = useParams()
  const navigate = useNavigate()
  const [cookies] = useCookies(['token'])
  const queryClient = useQueryClient()
  const [deleteModal, setDeleteModal] = useState<boolean>(false)


  
  // Get Signle Data
  const { data = {}, isLoading } = GetById(QueryPATH.stacksMore, stackId, cookies.token, "/stacks")
  // Delete part
  const { mutate: StackDelete, isPending } = Delete("/stacks", cookies.token, stackId, navigate, QueryPATH.stacks, queryClient)
  return (
    <div className="p-5 bg-slate-600 ">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="text-[25px] duration-300 hover:scale-[1.2] cursor-pointer text-white"> <ArrowLeftOutlined /> </button>
          <h1 className="font-bold text-[25px] text-amber-400">{isLoading ? <img src={LoadingWhite} alt="LoadingWhite" width={50}/> : data.name}</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={() => setDeleteModal(true)} size="large" className="bg-red-500! hover:scale-[1.1] active:opacity-50" type="primary" icon={<DeleteFilled />}></Button>
          <Button onClick={() => navigate('update')} icon={<EditFilled />} size="large" className="bg-linear-to-br! from-amber-300! to-amber-500 text-white! border! border-amber-500!  hover:scale-[1.1] active:opacity-40 duration-300!" type="text">Update</Button>
        </div>
      </div>
      <div className="p-5 mb-10 flex justify-between border mt-5  mx-auto hover:shadow-[0px_5px_10px_2px] shadow-amber-500  bg-slate-500 hover:scale-[1.1] duration-300 border-amber-400 rounded-xl w-[50%]">
        <ul className=" flex flex-col gap-5  ">
          <li className="flex flex-col">
            <span className="text-[10px] border-b mb-2 text-slate-400 ">#ID</span>
            <strong className="text-white">{data.id}</strong>
          </li>
          <li className="flex flex-col">
            <span className="text-[10px] border-b mb-2 text-slate-400 ">Name</span>
            <strong className="text-white">{data.name}</strong>
          </li>
          <li className="flex flex-col">
            <span className="text-[10px] border-b mb-2 text-slate-400 ">Description</span>
            <strong className="text-white">{data.description}</strong>
          </li>
        </ul>
        <ul className=" flex flex-col gap-5 ">
          <li className="flex flex-col">
            <span className="text-[10px] border-b mb-2 text-slate-400 ">Create At</span>
            <strong className="text-white">{FormatDate(data.createdAt)}</strong>
          </li>
          <li className="flex flex-col">
            <span className="text-[10px] border-b mb-2 text-slate-400 ">Updated At</span>
            <strong className="text-white">{FormatDate(data.updatedAt)}</strong>
          </li>
        </ul>
      </div>
      <Modal confirmLoading={isPending} onOk={() => StackDelete()} open={deleteModal} onCancel={() => setDeleteModal(false)} title="Do you want to delete!"></Modal>

      {/* Stack by groups */}
      <div className="bg-slate-100 rounded-md">
        <Groups title={`/ ${data.name}`} stackId={stackId} />
      </div>
    </div>
  )
}

export default StackMore