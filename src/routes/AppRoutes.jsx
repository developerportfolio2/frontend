import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import PageLoader from '../components/common/PageLoader'

const Home = lazy(() => import('../pages/Home/Home'))
const Projects = lazy(() => import('../pages/Projects/Projects'))
const ProjectDetails = lazy(() => import('../pages/ProjectDetails/ProjectDetails'))
const NotFound = lazy(() => import('../pages/NotFound'))

const AdminRoot = lazy(() => import('../pages/Admin/AdminRoot'))
const RequireAuth = lazy(() => import('../pages/Admin/RequireAuth'))
const AdminLayout = lazy(() => import('../layouts/AdminLayout'))
const AdminLogin = lazy(() => import('../pages/Admin/Login'))
const AdminDashboard = lazy(() => import('../pages/Admin/Dashboard'))
const AdminProfile = lazy(() => import('../pages/Admin/ProfilePage'))
const AdminResume = lazy(() => import('../pages/Admin/ResumePage'))
const AdminProjects = lazy(() => import('../pages/Admin/ProjectsPage'))
const AdminProjectForm = lazy(() => import('../pages/Admin/ProjectFormPage'))
const AdminSkills = lazy(() => import('../pages/Admin/SkillsPage'))
const AdminEducation = lazy(() => import('../pages/Admin/EducationPage'))
const AdminExperience = lazy(() => import('../pages/Admin/ExperiencePage'))
const AdminCertificates = lazy(() => import('../pages/Admin/CertificatesPage'))
const AdminMessages = lazy(() => import('../pages/Admin/MessagesPage'))

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectDetails />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="admin" element={<AdminRoot />}>
          <Route path="login" element={<AdminLogin />} />
          <Route element={<RequireAuth />}>
            <Route element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="profile" element={<AdminProfile />} />
              <Route path="resume" element={<AdminResume />} />
              <Route path="projects" element={<AdminProjects />} />
              <Route path="projects/new" element={<AdminProjectForm />} />
              <Route path="projects/:id" element={<AdminProjectForm />} />
              <Route path="skills" element={<AdminSkills />} />
              <Route path="education" element={<AdminEducation />} />
              <Route path="experience" element={<AdminExperience />} />
              <Route path="certificates" element={<AdminCertificates />} />
              <Route path="messages" element={<AdminMessages />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </Suspense>
  )
}