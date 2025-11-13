import Logintemp from './Logintemp'
import Browse from './Browse'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const Body = () => {
  const ErrorPage = () => <h1 className="text-center mt-10">Something went wrong!</h1>;
  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <Logintemp />,
      errorElement: <ErrorPage />
    },
    {
      path: "/Browse",
      element: <Browse />,
      errorElement: <ErrorPage />
    },
  ])

  

  return (
    <div>
        <RouterProvider router={appRouter}/>
    </div>
  )
}

export default Body