import { Link, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import RequireOpen from './components/RequireOpen'
import Account from './pages/Account'
import Blog from './pages/Blog'
import About from './pages/About'
import Product from './pages/Product'
import Database from './pages/Database'
import SourceCode from './pages/SourceCode'
import Home from './pages/Home'
import Show from './pages/Show'
import Stubs from './pages/Stubs'
import Window from './pages/Window'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route
          path="/shows/:id"
          element={
            <RequireOpen>
              <Show />
            </RequireOpen>
          }
        />
        <Route
          path="/window"
          element={
            <RequireOpen>
              <Window />
            </RequireOpen>
          }
        />
        <Route
          path="/stubs"
          element={
            <RequireOpen>
              <Stubs />
            </RequireOpen>
          }
        />
        <Route
          path="/account"
          element={
            <RequireOpen>
              <Account />
            </RequireOpen>
          }
        />
        <Route path="/blog" element={<Blog />} />
        <Route path="/about" element={<About />} />
        <Route path="/product" element={<Product />} />
        <Route path="/database" element={<Database />} />
        <Route path="/source" element={<SourceCode />} />
        <Route
          path="*"
          element={
            <p className="empty">
              Nothing at this address. <Link to="/">Listings.</Link>
            </p>
          }
        />
      </Route>
    </Routes>
  )
}
