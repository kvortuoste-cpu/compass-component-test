import { Link, Navigate, Route, Routes } from 'react-router-dom'
import { ButtonPage } from './pages/ButtonPage'
import { CheckboxPage } from './pages/CheckboxPage'
import { ComponentsPage } from './pages/ComponentsPage'
import { DropdownPage } from './pages/DropdownPage'
import { RadioPage } from './pages/RadioPage'
import { TextFieldPage } from './pages/TextFieldPage'
import { TextLinkPage } from './pages/TextLinkPage'
import { TogglePage } from './pages/TogglePage'

function Home() {
  return (
    <div className="mx-auto flex min-h-screen max-w-lg flex-col gap-10 px-6 py-12">
      <div className="text-center">
        <p className="text-lg text-neutral-600">Compass component test</p>
        <div className="mt-4 flex flex-col items-center gap-3">
          <Link
            className="text-base font-semibold text-[#1460aa] underline decoration-solid underline-offset-4"
            to="/buttons"
          >
            Button
          </Link>
          <Link
            className="text-base font-semibold text-[#1460aa] underline decoration-solid underline-offset-4"
            to="/components"
          >
            All variants
          </Link>
          <Link
            className="text-base font-semibold text-[#1460aa] underline decoration-solid underline-offset-4"
            to="/text-links"
          >
            Text link
          </Link>
          <Link
            className="text-base font-semibold text-[#1460aa] underline decoration-solid underline-offset-4"
            to="/dropdown"
          >
            Dropdown
          </Link>
          <Link
            className="text-base font-semibold text-[#1460aa] underline decoration-solid underline-offset-4"
            to="/checkbox"
          >
            Checkbox
          </Link>
          <Link
            className="text-base font-semibold text-[#1460aa] underline decoration-solid underline-offset-4"
            to="/radio"
          >
            Radio
          </Link>
          <Link
            className="text-base font-semibold text-[#1460aa] underline decoration-solid underline-offset-4"
            to="/text-field"
          >
            Text field
          </Link>
          <Link
            className="text-base font-semibold text-[#1460aa] underline decoration-solid underline-offset-4"
            to="/toggle"
          >
            Toggle
          </Link>
          <p className="max-w-sm text-center text-xs text-neutral-500">
            Each component page shows the full variant matrix; All variants lists every matrix on one page.
          </p>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/buttons" element={<ButtonPage />} />
      <Route path="/components" element={<ComponentsPage />} />
      <Route path="/text-links" element={<TextLinkPage />} />
      <Route path="/dropdown" element={<DropdownPage />} />
      <Route path="/checkbox" element={<CheckboxPage />} />
      <Route path="/radio" element={<RadioPage />} />
      <Route path="/text-field" element={<TextFieldPage />} />
      <Route path="/toggle" element={<TogglePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
