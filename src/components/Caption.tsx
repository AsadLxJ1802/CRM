import { Button } from "antd"
import type { FC, ReactNode } from "react"
import { useNavigate } from "react-router-dom"

interface CaptionType {
    title:string,
    count:number,
    icon:ReactNode
}

const Caption:FC<CaptionType> = ({title, count, icon}) => {
    const navigate = useNavigate()
    return (
        <div className="flex items-center justify-between mb-5 ">
            <div>
                <h1 className="font-bold text-[22px] text-amber-400">{title}</h1>
                <p className="text-[16px] text-slate-400">{title.toLowerCase()} ({count})</p>
            </div>
            <Button className="bg-linear-to-br! from-amber-300! to-amber-500 text-white! border! border-amber-500!  hover:scale-[1.1] active:opacity-40 duration-300!" onClick={() => navigate("create")} size="large" icon={icon} iconPlacement="start" type="text">Create</Button>
        </div>
    )
}

export default Caption