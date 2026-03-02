 import React, { useContext } from "react";
 import {  HomeOutlined, PieChartOutlined, UserAddOutlined, UsergroupAddOutlined, UserOutlined } from "@ant-design/icons"
import { Menu } from "antd";
import { Link } from "react-router-dom";
import { PATH } from "../components";
import { Context } from "../context/Context";
import { ErpLogo } from "../assets/images";



 const items = [
    {key:"1" ,icon: <PieChartOutlined className="text-[18px]!"/> , label:<Link to={PATH.stacks}>Stacks</Link>},
    {key:"2" ,icon: <UsergroupAddOutlined className="text-[18px]!"/> , label: <Link to={PATH.groups}>Groups</Link>},
    {key:"3" ,icon: <UserOutlined className="text-[18px]!"/> , label: <Link to={PATH.teachers}>Teachers</Link>},
    {key:"4" ,icon: <UserAddOutlined className="text-[18px]!"/> , label: <Link to={PATH.students}>Students</Link>},
    {key:"5" ,icon: <HomeOutlined className="text-[18px]!"/> , label: <Link to={PATH.rooms}>Rooms</Link>},
    
 ]

 const SiteBar:React.FC = () => {
    const {collepsed} = useContext(Context)
    return (
    <div className={`${collepsed ? "w-[7.5%]" : "w-[16%]"} duration-300 flex justify-start items-center flex-col h-screen bg-[#031529]`} >
        <div className={`${collepsed ? "justify-center" : "pl-4"} text-white border-b border-white py-3 flex items-center gap-2`}>
            <img src={ErpLogo} className="border-2 rounded-full border-amber-500 "  alt="SiteLogo" width={39}/>
            {!collepsed && <h1 className="font-bold text-[30px]">Admin<span className="text-amber-500">Panel</span></h1>}
        </div>
        <Menu className="w-full text-[18px]!  mt-3!  " defaultSelectedKeys = {["1"]} defaultOpenKeys = {["sub1"]} mode="inline" theme="dark" inlineCollapsed={collepsed} items={items} />
    </div>
    )
 }

 export default SiteBar