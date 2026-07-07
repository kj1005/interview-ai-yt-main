import { createBrowserRouter } from "react-router";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Protected from "./features/auth/components/Protected";
import Home from "./features/interview/pages/Home";
import Interview from "./features/interview/pages/Interview";
import LandingPage from "./features/interview/pages/LandingPage";
import AnalysisResults from "./features/interview/pages/AnalysisResults";
import Simulation from "./features/interview/pages/Simulation";
import SessionReport from "./features/interview/pages/SessionReport";
import Practice from "./features/interview/pages/Practice";
import Profile from "./features/interview/pages/Profile";
import Layout from "./features/interview/components/Layout";

export const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/",
        element: <LandingPage />
    },
    {
        path: "/dashboard",
        element: <Protected><Layout><Home /></Layout></Protected>
    },
    {
        path: "/interview/:interviewId",
        element: <Protected><Layout><Interview /></Layout></Protected>
    },
    {
        path: "/analysis/:interviewId",
        element: <Protected><Layout><AnalysisResults /></Layout></Protected>
    },
    {
        path: "/practice/:interviewId",
        element: <Protected><Layout><Practice /></Layout></Protected>
    },
    {
        path: "/simulation/:interviewId",
        element: <Protected><Layout><Simulation /></Layout></Protected>
    },
    {
        path: "/report/:interviewId",
        element: <Protected><Layout><SessionReport /></Layout></Protected>
    },
    {
        path: "/profile",
        element: <Protected><Layout><Profile /></Layout></Protected>
    }
])