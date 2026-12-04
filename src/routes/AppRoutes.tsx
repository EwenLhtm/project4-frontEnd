import { Routes, Route } from "react-router-dom";

import HomePage from "../pages/HomePage";
import { DashboardPage } from "../pages/DashboardPage";
import { RegisterPage } from "../pages/RegisterPage";
import { DownloadPage } from "../pages/DownloadPage";
import { LoginPage } from "../pages/LoginPage";
import { UploadPage } from "../pages/UploadPage";
import { UploadSuccessPage } from "../pages/UploadSuccessPage";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dashboard" element={<DashboardPage/>} />
            <Route path="/download/:token" element={<DownloadPage/>} />
            <Route path="/login" element={<LoginPage/>} />
            <Route path="/register" element={<RegisterPage/>} />
            <Route path="/upload" element={<UploadPage/>} />
            <Route path="/link" element={<UploadSuccessPage />} />
        </Routes>
    )
}