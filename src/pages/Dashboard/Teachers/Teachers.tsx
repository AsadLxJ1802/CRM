import { Button, Input } from "antd"
import { Caption, CustomSelect, CustomTable, QueryPATH } from "../../../components"
import { MoreOutlined, PlusCircleOutlined } from "@ant-design/icons"
import { GetAll } from "../../../services";
import { useCookies } from "react-cookie";
import { useState } from "react";
import { debounce } from "../../../hooks";
import { useNavigate } from "react-router-dom";

const Teachers = ({ stackId:steckName, title }: { stackId?: string, title?: string }) => {
  const navigate = useNavigate()

  const [stackId, setStackId] = useState<number | null>(null) 


  

  const [cookies] = useCookies(['token'])
  const columns = [
    {
      title: 'ID',
      dataIndex: 'id'
    },
    {
      title: 'Teacher name',
      dataIndex: 'teacherName'
    },
    {
      title: 'Stacks name',
      dataIndex: "stackName"
    },
   
    {
      title: 'Actions',
      dataIndex: 'actions'
    },
  ];
  const [search, setSearch] = useState<string>("")
  const name = debounce(search, 1000)
  const { data = [], isLoading } = GetAll([name,stackId], "/teachers", cookies.token, QueryPATH.teachers, { name ,stackId })
  console.log(data);
  
  const teacher = (data ?? []).map((item, index) => ({
    ...item,
    key: index + 1,
    stackName: item.stack?.name,
    teacherName: `${item.firstName} ${item.lastName}`,
    actions: <Button onClick={() => navigate(`/teachers/${item.id}`)} type="primary" className="bg-amber-500! hover:scale-[1.1] active:opacity-50" icon={<MoreOutlined/>} />
  }))
  return (
    <div className="p-5 bg-slate-600 h-screen">
      <Caption icon={<PlusCircleOutlined />} count={teacher.length} title={`Teachers ${title ? title : ""}`} />
      <div className="flex gap-3 my-5">
        <Input onChange={(e) => setSearch(e.target.value)} className="w-70!  bg-amber-200/50!" size="large" allowClear placeholder="Search stack by name" />
        <CustomSelect value={steckName} setValue={setStackId} extraClass=" bg-amber-200/50!" queryKey={QueryPATH.stacks} requestTitle="/stacks" disabled={false}/>
      </div>
      <CustomTable loading={isLoading} columns={columns} data={teacher} />
    </div>
  )
}

export default Teachers