import {  MoreOutlined, PlusCircleOutlined } from "@ant-design/icons"
import { Button, Card, Input } from "antd"
import { debounce } from "../../../hooks"
import { useCookies } from "react-cookie"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { GetAll } from "../../../services"
import { Caption, QueryPATH } from "../../../components"
import { LoadingWhite } from "../../../assets/images"

const Stacks = () => {
  const navigate = useNavigate()
  const [cookies] = useCookies(["token"])
  // Search
  const [search, setSearch] = useState<string>("")
  const name = debounce(search, 500)
  // Get All Stacks
  const { data: stacks = [], isLoading } = GetAll([name], "/stacks", cookies.token, QueryPATH.stacks, {name})
  return (
    <div className="p-5 bg-slate-600 h-screen">
      <Caption title="Stacks"  count={stacks.length}  icon={<PlusCircleOutlined />} />
      <Input  onChange={e => setSearch(e.target.value)} className="w-75! mb-8 bg-amber-200/50!" allowClear size="large" placeholder="Search by name" />
      <ul className="flex  flex-wrap gap-10">
        {isLoading ? <div className="flex items-center justify-center flex-col mx-auto">
          <img src={LoadingWhite} alt="LoadingWhite" width={60}/>
          <strong className="text-white">Loading...</strong>
        </div>  : stacks.map(item => (
          <Card className=" hover:shadow-2xl hover:shadow-white/40 hover:scale-[1.1] bg-linear-to-br! from-amber-300! to-amber-500/30! p-2! duration-500 cursor-pointer " key={item.id} title={item.name} extra={<Button onClick={() =>  navigate(`${item.id}`)} className="hover:bg-transparent! border! border-black! text-black! bg-linear-180! from-amber-300 to-amber-200 shadow-3xl! shadow-black!  hover:text-amber-700! hover:border-amber-700!" type="primary" icon={<MoreOutlined />}></Button>} style={{ width: 300 }}>
            <p>{item.description}</p>
          </Card>
        ))}
      </ul>
    </div>
  )
}

export default Stacks