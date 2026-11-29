import { CalendarDays, LayoutDashboard, LogOut, User, Wand2 } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'

const Sidebar = ({isOpen, setIsOpen} : {isOpen: boolean, setIsOpen: (val: boolean) => void}) => {


  const {logout, user} = {
    logout: () => {
      window.location.href = '/';
    },
    user: {name: 'Reel Enzo', email: 'enzo@gmail.com'}
  }

   const location = useLocation()

  const navItems = [
    {name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard'},
    {name: 'Accounts', icon: User, path: '/accounts'},
    {name: 'Scheduler', icon: CalendarDays, path: '/schedule'},
    {name: 'Ai Composer ', icon: Wand2, path: '/ai-composer'},
    
  ]

  return (
    <div className={`fixed inset-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col h-full transform transition-transform duration-200 ease-in-out md:relative md:translate-x-0 ${isOpen ? 'translate-x-0 ' : '-translate-x-full'} `}>

      {/*Logo */}

      <div className='p-6 pb-4'>
        <div className='text-xl tracking-light text-slate-800 flex items-center gap-1.5'>
          <img src="/logo.svg" alt="logo" className='size-6'/>
          AiSchedule
        </div>

      </div>

      {/*Nav Section Label */}
      <div className='px-6 py-2'>
        <span className='text-xs text-slate-500 uppercase tracking-wider'>Menu</span>
      </div>

      {/* Nav Links */}
      <nav className='flex-1 px-3 space-y-1'>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
          <NavLink 
          key={item.name} 
          to={item.path} 
          end={item.path === '/dashboard'} 
          onClick={() => setIsOpen(false)}
          className={`flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-all duration-150 border ${isActive ? 'bg-red-50 text-red-600 border-red-100' : 'hover:bg-green-50 text-green-600 border-transparent hover:text-green-700'}`}>
              <item.icon className={`size-4.5 shrink-0 ${isActive ? 'text-red-600' : 'text-green-600'}`} />
              {item.name}
              {isActive && <span className='ml-auto w-1.25 h-5 rounded-full bg-red-500'/>}
            </NavLink>
          )
        })}
      </nav>

      {/* User Footer */}
      <div className='p-4 border-t border-slate-500'>
        <div className='flex items-center gap-3 p-2 hover:bg-green-50 transition-colors'>
          <div className='size-8 rounded-full bg-linear-to-br from-red-400 to-pink-400 flex items-center justify-center text-white text-sm font-medium shrink-0'>
            {user?.name.charAt(0).toUpperCase() || 'User'}
          </div>

          <div className='flex-1 min-w-0'>
            <div className='text-sm truncate text-slate-800'>{user?.name}</div>
            <div className='text-sm text-slate-400 truncate'>{user?.email}</div>
          </div>

        </div>

        <button onClick={logout} className='mt-1 flex items-center gap-2 px-3 py-2 w-full rounded text-sm text-slate-500 duration-150 transition-all hover:bg-red-50'>
          <LogOut className='size-4' />
           Sign Out
        </button>

      </div>


    </div>
  )
}

export default Sidebar