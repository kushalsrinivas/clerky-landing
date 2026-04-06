import { Route, Routes } from "react-router-dom"

import { Landing } from "@/pages/Landing.tsx"
import { TermsPage } from "@/pages/TermsPage.tsx"

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/terms" element={<TermsPage />} />
    </Routes>
  )
}
