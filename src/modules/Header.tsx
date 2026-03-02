import { useContext, useState } from "react"
import { useCookies } from "react-cookie"
import { useNavigate } from "react-router-dom"
import { Context } from "../context/Context"
import toast from "react-hot-toast"
import { PATH } from "../components"
import { Button, Modal } from "antd"
import { LoginOutlined, MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons"

const Header = () => {
    const navigate = useNavigate()
    const [,, removCookies] = useCookies(['token'])
    const { setCollepsed ,collepsed} = useContext(Context)
    const [logautModal , setLogautModal] = useState<boolean>(false)
    const [loading, setLoading] = useState<boolean>(false)
    function hendleLogOut() {
        setLoading(true)
        setTimeout(() => {
          setLoading(false)
          setLogautModal(false)
          toast.success("Successfully logout!")  
        },800)
        setTimeout(() => {
          removCookies("token")
          navigate(PATH.home)
        },1500)
    }

  return (
    <div className=" bg-[#031529] p-4 flex items-center  justify-between">
        <Button onClick={() => setCollepsed(!collepsed)} className="bg-transparent! border! border-white! hover:text-amber-500! duration-300 hover:border-amber-500!" type="primary" >
          {collepsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined/>}
        </Button>
        <Button onClick={() => setLogautModal(true)} className="bg-amber-500! hover:bg-transparent! hover:border! hover:text-amber-500! duration-300! hover:border-amber-500! " type="primary" icon={<LoginOutlined/>} iconPlacement="start" >Logout</Button>
        <Modal onOk={hendleLogOut}  confirmLoading={loading} title="Do you want to logout!" open={logautModal} onCancel={() => setLogautModal(false)} ></Modal>
    </div>    
  )
}

export default Header