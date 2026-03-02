import { LockOutlined, UserOutlined } from "@ant-design/icons"
import { useMutation } from "@tanstack/react-query"
import {Button, Form, Input} from "antd"
import {toast} from "react-hot-toast"
import { useCookies } from "react-cookie"
import { instance } from "../../hooks"
import { ErpLogo } from "../../assets/images"


const Login = () => {
    const [,setCookie] = useCookies(['token']);
    const LoginFn = useMutation({
        mutationFn:(data:{email:string,password:string}) => instance('').post("/auth/login" , data),
        onSuccess:(res => {
            toast.success("Successfully signed")
            setCookie("token", res.data.data.tokens.accessToken)
        })
    })
    const onFinish = (values: {email:string ,password:string}) => {
        LoginFn.mutate(values)
    }
    
    return (
        <div className="flex items-center justify-center min-h-screen Login-bg ">
            <Form className="bg-linear-330 from-slate-500/40 to-slate-600/40 border-amber-500 border p-5! rounded-2xl" autoComplete="off" name="login" style={{minWidth:600 }} onFinish={onFinish} >
                <img className="border-2 border-amber-500 rounded-full mx-auto mb-1  " src={ErpLogo} alt="ErpLogo" width={100}/>
                <h2 className="font-bold text-[33px] text-center text-amber-500 ">Welcome</h2>
                <Form.Item  name="email" rules={[{required:true, message:"Please input your Email"}]}>
                    <Input className="bg-amber-600/55!" allowClear size="large" prefix={<UserOutlined className="text-[18px]! text-[#c6c6c6]! py-2!"/>} placeholder="example@gmail.com"/>
                </Form.Item>
                <Form.Item  name="password" rules={[{required:true , message:"Please input your Password"}]}>
                    <Input.Password className="bg-amber-600/55!" size="large" prefix={<LockOutlined className="text-[18px]! text-[#c6c6c6]! py-2!"/>} type="password" placeholder="************"/>
                </Form.Item>
                <Form.Item>
                    <Button className="bg-amber-500! duration-300! hover:bg-transparent! hover:border-amber-500! hover:text-amber-500! py-6! font-bold!" size="middle" block type="primary" htmlType="submit">Log in</Button>
                </Form.Item>
            </Form>


        </div>
    )
}
export default Login