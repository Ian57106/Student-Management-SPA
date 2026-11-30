import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import { Login, Register } from './pages/Auth';
import Dashboard from './pages/Dashboard';
import { Students, StudentForm } from './pages/Students';
import Profile from './pages/Profile';
function NotFound(){return <div className="not-found"><span className="eyebrow">404 ERROR</span><h1>Page not found</h1><p>The page you’re looking for doesn’t exist.</p><a className="btn btn-primary" href="/">Return to dashboard</a></div>}
export default function App(){return <Routes><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route element={<ProtectedRoute/>}><Route element={<Layout/>}><Route index element={<Dashboard/>}/><Route path="students" element={<Students/>}/><Route path="students/new" element={<StudentForm/>}/><Route path="students/:id/edit" element={<StudentForm mode="edit"/>}/><Route path="profile" element={<Profile/>}/></Route></Route><Route path="*" element={<NotFound/>}/></Routes>}