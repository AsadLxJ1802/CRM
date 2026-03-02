import { Button, Input } from "antd"
import { Caption, CustomSelect, CustomTable, QueryPATH } from "../../../components"
import { MoreOutlined, PlusCircleOutlined } from "@ant-design/icons"
import { GetAll } from "../../../services";
import { useCookies } from "react-cookie";
import { useState } from "react";
import { debounce } from "../../../hooks";
import { useNavigate } from "react-router-dom";

const Students = ({ stackId:stackName, title  }: { stackId?: string,  title?: string  }) => {
  const navigate = useNavigate()

  const [stackId, setStackId] = useState<number | null>(null)   
  const [studentsId, setStudentsId] = useState<number | null>(null)   
  

  const [cookies] = useCookies(['token'])
  const columns = [
    {
      title: 'ID',
      dataIndex: 'id'
    },
    {
      title: 'Students Name',
      dataIndex: 'studentsName'
    },
    {
      title: 'Email',
      dataIndex: "email"
    },
   
    {
      title: 'phone',
      dataIndex: 'phone'
    },
    {
      title: 'Actions',
      dataIndex: 'actions'
    },
  ];
  const [search, setSearch] = useState<string>("")
  const name = debounce(search, 1000)
  const { data = [], isLoading } = GetAll([name,stackId ,studentsId], "/students", cookies.token, QueryPATH.teachers, { name ,stackId ,studentsId })
  
  
  const students = (data ?? []).map((item, index) => ({
    ...item,
    key: index + 1,
    studentsName: `${item.firstName} ${item.lastName}`,
    actions: <Button onClick={() => navigate(`/students/${item.id}`)} type="primary" className="bg-amber-500! hover:scale-[1.1]! duration-300  active:opacity-50" icon={<MoreOutlined />} />
  }))
 
  
  return (
    <div className="p-5 bg-slate-600 h-screen">
      <Caption icon={<PlusCircleOutlined />} count={students.length} title={`Students ${title ? title : ""}`} />
      <div className="flex gap-3 my-5">
        <Input onChange={(e) => setSearch(e.target.value)} className="w-70!  bg-amber-200/50!" size="large" allowClear placeholder="Search stack by name" />
        <CustomSelect value={stackName} setValue={setStackId} queryKey={QueryPATH.stacks } extraClass=" bg-amber-200/50!"  requestTitle="/stacks" disabled={false}/>
        <CustomSelect value={studentsId} setValue={setStudentsId} queryKey={QueryPATH.students}   extraClass=" bg-amber-200/50!" requestTitle="/teachers" disabled={false}/>
        </div>
      <CustomTable loading={isLoading} columns={columns} data={students} />
    </div>
  )
}

export default Students