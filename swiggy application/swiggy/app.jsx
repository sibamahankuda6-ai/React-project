import React,{lazy, Suspense} from "react"
import ReactDOM from "react-dom/client" //Default Import
import Header from "./src/Components/Header.jsx"  //Named Import
import ResCard from "./src/Components/ResCard.jsx"
import Footer from "./src/Components/Footer.jsx"
import Body from "./src/Components/Body.jsx"
import Example from "./src/Components/Example.jsx"
import { createBrowserRouter, Outlet, RouterProvider } from "react-router"
import Offers from "./src/Components/Offer.jsx"
import ErrorPage from "./src/Components/ErrorPage.jsx"
import ResMenu from "./src/Components/ResMenu.jsx"
import Help from "./src/Components/Help.jsx"

const Grocery = lazy(() => import("./src/Components/Grocery.jsx")) //Dynamic Import


const Main = () =>{
    return(
        <div className="main">
        <Header/>
        <Outlet /> 
        <Footer/>
        </div>
    )
}



const appRouter=createBrowserRouter([
    {
        path:"/",
        element:<Main/>,
        errorElement:<ErrorPage/>,
        children:[
            {
                path:'/',
                element:<Body/>
            },
            {
                path:"/offers",
                element:<Offers/>
            },
            {
                path:"/resMenu/:resId",
                element:<ResMenu/>
            },
              {
                path:"/help",
                element:<Help/>
            }
        ]
    },
])





const root=ReactDOM.createRoot(document.getElementById("root"))
root.render(<RouterProvider router={appRouter} />)