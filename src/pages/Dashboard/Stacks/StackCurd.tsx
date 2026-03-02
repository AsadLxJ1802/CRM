import { ArrowLeftOutlined, SaveOutlined } from "@ant-design/icons"
import { useQueryClient } from "@tanstack/react-query"
import { Button, Input } from "antd"
import TextArea from "antd/es/input/TextArea"
import { useEffect, useState, type SubmitEvent } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useCookies } from "react-cookie"
import { Create, GetById, Update } from "../../../services"
import { QueryPATH } from "../../../components"

const StackCrud = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [cookies] = useCookies(['token'])
  const { stackId } = useParams()

  const [name, setName] = useState<string>("")
  const [description, setDescription] = useState<string>("")
  // Create logikasi
  const { mutate: stackCreate, isPending } = Create("/stacks", cookies.token, navigate, queryClient, QueryPATH.stacks)
  // Update logikasi
  const { mutate: stackUpdate } = Update("/stacks", cookies.token, stackId, navigate, queryClient, QueryPATH.stacks, QueryPATH.stacksMore)

  // Create and Update logika
  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = { name, description }
    stackId ? stackUpdate(data) : stackCreate(data)
  }

  // Get For Update Single info
  const { data: singleInfo = {} } = stackId ? GetById(QueryPATH.stacksMore, stackId, cookies.token, "/stacks") : {}
  useEffect(() => {
    if (singleInfo && stackId) {
      setName(singleInfo.name)
      setDescription(singleInfo.description)
    }
  }, [singleInfo])
  return (
    <form onSubmit={handleSubmit} autoComplete="off" className="p-5 bg-slate-600 h-screen">
      <div className="flex items-center justify-between">
        <div className="flex gap-2 items-center">
          <button type="button" onClick={() => navigate(-1)}><ArrowLeftOutlined className="cursor-pointer hover:scale-[1.2] duration-300 text-white! text-[25px]" /></button>
          <h2 className="font-bold text-[25px] text-amber-500">Stacks {stackId ? "update" : "create"}</h2>
        </div>
        <Button loading={isPending} type="text" className="bg-linear-to-br! from-amber-300! to-amber-500 text-white! border! border-amber-500!  hover:scale-[1.1] active:opacity-40 duration-300!" htmlType="submit" icon={<SaveOutlined />} size="large">Save</Button>
      </div>
      <div className="flex   mx-auto flex-col gap-5 mt-10 border rounded-2xl border-amber-400  to-amber-300/20 w-[50%] p-10">
        <label className="text-[15px] text-slate-800">
          Stack Name:
          <Input onChange={(e) => setName(e.target.value)} value={name} className=" mb-8 bg-amber-200/50!" size="large" allowClear name="name"  placeholder="Enter stack name" />
        </label>
        <label className="text-[15px]  text-slate-800">
          Description:
          <TextArea onChange={(e) => setDescription(e.target.value)} value={description} rows={8} className=" bg-amber-200/50!" allowClear name="name" placeholder="Enter stack name" />
        </label>
      </div>
    </form>
  )
}

export default StackCrud