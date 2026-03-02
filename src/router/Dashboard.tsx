import { Route, Routes } from "react-router-dom"
import { PATH } from "../components"
import Header from "../modules/Header"
import SiteBar from "../modules/Sitebar"
import { DashboardHome, GroupMore, Groups,  GroupsCrud,  StackCrud, StackMore, Stacks, Students, StudentsCurd, StudentsMore, Teachers } from "../pages"
import { useContext } from "react"
import { Context } from "../context/Context"
import Rooms from "../pages/Dashboard/Rooms"
import TeachersCurd from "../pages/Dashboard/Teachers/TeachersCurd"
import TeachersMore from "../pages/Dashboard/Teachers/TeachersMore"

const DashboardRouter = () => {
    const {collepsed} = useContext(Context)
    const list = [
        { id: 1, path: PATH.home, element: <DashboardHome /> },

        { id: 2, path: PATH.stacks, element: <Stacks /> },
        { id: 3, path: PATH.stacksMore, element: <StackMore /> },
        { id: 4, path: PATH.stacksCreate, element: <StackCrud /> },
        { id: 5, path: PATH.stacksUpdate, element: <StackCrud /> },

        { id: 6, path: PATH.groups, element: <Groups /> },
        { id: 7, path: PATH.groupsCreate, element: <GroupsCrud /> },
        { id: 8, path: PATH.stacksCreateByGroup, element: <GroupsCrud /> },
        { id: 9, path: PATH.groupsMore, element: <GroupMore /> },
        { id: 10, path: PATH.groupsUpdate, element: <GroupsCrud /> },

        { id: 11, path: PATH.teachers, element: <Teachers /> },
        { id: 12, path: PATH.teachersCreate, element: <TeachersCurd/> },
        { id: 13, path: PATH.teachersMore, element: <TeachersMore /> },
        { id: 14, path: PATH.teachersUpdate, element: <TeachersCurd /> },

        { id: 15, path: PATH.students, element: <Students /> },
        { id: 16, path: PATH.studentsMore, element: <StudentsMore /> },
        { id: 17, path: PATH.studentsCreate, element: <StudentsCurd /> },
        { id: 17, path: PATH.studentsUpdate, element: <StudentsCurd /> },

        { id: 18, path: PATH.rooms, element: <Rooms /> },
        
      ]
    return (
        <div className="flex">
            <SiteBar/>
            <div className={`${collepsed ? "w-full" : "w-[84%]"} duration-300 h-screen overflow-y-auto`}>
                <Header/>
                <Routes>{list.map(item => <Route key={item.id} path={item.path} element={item.element}/>)}</Routes>
            </div>
        </div>
    )
}

export default DashboardRouter