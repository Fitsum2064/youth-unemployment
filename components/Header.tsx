'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Briefcase, Menu, X, LogOut, User, LayoutDashboard, UserCircle, Bell, Trash2, CheckCircle2, Zap, MessageSquare, BriefcaseIcon, Volume2, VolumeX } from 'lucide-react'
import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

interface HeaderProps {
  user?: {
    name: string
    role: 'youth' | 'employer'
  } | null
  onLogout?: () => void
}

export function Header({ user, onLogout }: HeaderProps) {
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const pathname = usePathname()

  // Mock notifications state with types and links
  const [notifications, setNotifications] = useState([
    { 
      id: 1, 
      type: 'match',
      title: 'New Job Match', 
      message: 'A new Delivery role matches your skills.', 
      time: '2m ago', 
      read: false,
      link: '/youth'
    },
    { 
      id: 2, 
      type: 'update',
      title: 'Application Update', 
      message: 'Your application for "Waitstaff" was viewed.', 
      time: '1h ago', 
      read: false,
      link: '/youth'
    },
  ])

  // Sound effect for notifications
  const playNotificationSound = () => {
    if (isMuted) return;
    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
    audio.volume = 0.5;
    audio.play().catch(e => console.log('Audio playback blocked by browser policy until user interaction.'));
  }

  // Watch for new notifications to play sound automatically
  useEffect(() => {
    if (notifications.length > 0) {
      const latestNotification = notifications[0];
      if (!latestNotification.read && latestNotification.time === 'Just now') {
        playNotificationSound();
      }
    }
  }, [notifications.length])

  // Demo: Send an automatic notification after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      if (user) {
        const autoNotif = {
          id: Date.now(),
          type: 'system',
          title: 'System Alert',
          message: 'Your profile is getting high visibility today!',
          time: 'Just now',
          read: false,
          link: user.role === 'youth' ? '/youth/profile' : '/employer'
        }
        setNotifications(prev => [autoNotif, ...prev])
      }
    }, 5000)
    return () => clearTimeout(timer)
  }, [user])

  // Close dropdowns on route change
  useEffect(() => {
    setMobileMenuOpen(false)
    setNotificationsOpen(false)
    setProfileMenuOpen(false)
  }, [pathname])

  const markAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  }

  const handleNotificationClick = (n: any) => {
    markAsRead(n.id)
    setNotificationsOpen(false)
    if (n.link) router.push(n.link)
  }

  const removeNotification = (e: React.MouseEvent, id: number) => {
    e.stopPropagation()
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const clearAll = () => {
    setNotifications([])
  }

  const addMockNotification = () => {
    const newNotif = {
      id: Date.now(),
      type: 'match',
      title: 'Demo Notification',
      message: 'This is what happens when a new notification arrives!',
      time: 'Just now',
      read: false,
      link: '#'
    }
    setNotifications(prev => [newNotif, ...prev])
  }

  const unreadCount = notifications.filter(n => !n.read).length

  const getIcon = (type: string) => {
    switch (type) {
      case 'match': return <Zap className="w-4 h-4 text-yellow-500" />;
      case 'update': return <MessageSquare className="w-4 h-4 text-blue-500" />;
      case 'system': return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      default: return <Bell className="w-4 h-4 text-gray-400" />;
    }
  }
  
  return (
    <header className={cn(
      'sticky top-0 z-[100] transition-all duration-500',
      scrolled 
        ? 'py-3 bg-white/70 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.05)] border-b border-white/20' 
        : 'py-5 bg-transparent'
    )}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-primary-500/20 rounded-xl blur-lg group-hover:blur-xl transition-all" />
              <div className="relative w-11 h-11 bg-[#0f172a] rounded-xl flex items-center justify-center shadow-2xl group-hover:rotate-[10deg] transition-transform duration-500">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black text-gray-900 tracking-tight leading-none">
              CityWorks
            </span>
              <span className="text-[10px] font-bold text-primary-600 uppercase tracking-[0.2em] mt-1">
                Platform
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2 bg-gray-100/50 p-1.5 rounded-2xl backdrop-blur-md border border-gray-200/50">
            {user ? (
              <>
                <Link 
                  href={user.role === 'youth' ? '/youth' : '/employer'}
                  className={cn(
                    "flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-bold transition-all",
                    pathname === (user.role === 'youth' ? '/youth' : '/employer')
                      ? "bg-white text-gray-900 shadow-lg shadow-black/5"
                      : "text-gray-500 hover:text-gray-900 hover:bg-white/50"
                  )}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
                <Link 
                  href={user.role === 'youth' ? '/youth/profile' : '/employer/profile'}
                  className={cn(
                    "flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-bold transition-all",
                    pathname.includes('profile')
                      ? "bg-white text-gray-900 shadow-lg shadow-black/5"
                      : "text-gray-500 hover:text-gray-900 hover:bg-white/50"
                  )}
                >
                  <UserCircle className="w-4 h-4" />
                    Profile
                  </Link>
              </>
            ) : (
              <div className="flex items-center gap-1">
                <Link href="/login" className="px-6 py-2 rounded-xl text-sm font-bold text-gray-600 hover:text-gray-900 transition-all">
                  Login
                </Link>
                <Link href="/signup" className="px-6 py-2 bg-[#0f172a] text-white rounded-xl text-sm font-bold hover:bg-black transition-all shadow-xl shadow-black/10">
                  Join Now
                </Link>
              </div>
            )}
          </div>

          {/* User & Notifications */}
          <div className="hidden md:flex items-center gap-4">
            {user && (
              <div className="flex items-center gap-3">
                <div className="relative">
                  <button 
                    onClick={() => setNotificationsOpen(!notificationsOpen)}
                    className={cn(
                      "p-2.5 rounded-xl transition-all relative group/bell",
                      notificationsOpen ? "bg-primary-50 text-primary-600" : "text-gray-400 hover:text-gray-900 hover:bg-gray-100"
                    )}
                  >
                    <Bell className={cn(
                      "w-5 h-5 transition-transform duration-300",
                      notificationsOpen ? "scale-110" : "group-hover/bell:rotate-[15deg]"
                    )} />
                    {unreadCount > 0 && (
                      <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary-500 rounded-full border-2 border-white animate-pulse" />
                    )}
                  </button>

                  {/* Notifications Dropdown */}
                  {notificationsOpen && (
                    <div className="absolute right-0 mt-3 w-80 bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden animate-scale-in z-50">
                      <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-gray-50/50">
                        <h3 className="font-black text-gray-900 uppercase tracking-widest text-[10px]">Recent Activity</h3>
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => setIsMuted(!isMuted)}
                            className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors text-gray-500"
                            title={isMuted ? "Unmute" : "Mute"}
                          >
                            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                          </button>
                          <button 
                            onClick={addMockNotification}
                            className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-bold hover:bg-emerald-100 transition-colors"
                          >
                            + Test
                          </button>
                          {notifications.length > 0 && (
                            <button onClick={clearAll} className="text-[10px] font-bold text-gray-400 hover:text-red-500 transition-colors uppercase tracking-widest">Clear</button>
                          )}
                        </div>
                      </div>
                      <div className="max-h-[350px] overflow-y-auto custom-scrollbar">
                        {notifications.length > 0 ? (
                          notifications.map((n) => (
                            <div 
                              key={n.id} 
                              onClick={() => handleNotificationClick(n)}
                              className={cn(
                                "p-5 hover:bg-gray-50 transition-all border-b border-gray-50 last:border-0 group/item cursor-pointer relative",
                                !n.read && "bg-primary-50/20"
                              )}
                            >
                              {!n.read && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-500" />}
                              <div className="flex items-start gap-4">
                                <div className={cn(
                                  "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover/item:scale-110",
                                  n.read ? "bg-gray-100" : "bg-white border border-gray-100"
                                )}>
                                  {getIcon(n.type)}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex justify-between items-start mb-1">
                                    <p className={cn(
                                      "text-sm group-hover/item:text-primary-600 transition-colors truncate pr-2",
                                      n.read ? "text-gray-600 font-medium" : "text-gray-900 font-black"
                                    )}>{n.title}</p>
                                    <span className="text-[10px] text-gray-400 font-bold whitespace-nowrap">{n.time}</span>
                                  </div>
                                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{n.message}</p>
                                </div>
                              </div>
                              
                              <button 
                                onClick={(e) => removeNotification(e, n.id)}
                                className="absolute right-4 bottom-4 p-1.5 text-gray-300 hover:text-red-500 opacity-0 group-hover/item:opacity-100 transition-all bg-white rounded-lg shadow-md border border-gray-100"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          ))
                        ) : (
                          <div className="py-12 px-6 text-center">
                            <div className="w-16 h-16 bg-gray-50 rounded-[2rem] flex items-center justify-center mx-auto mb-4 shadow-inner">
                              <CheckCircle2 className="w-8 h-8 text-gray-200" />
                            </div>
                            <p className="text-sm font-black text-gray-900 uppercase tracking-widest">Perfect Silence</p>
                            <p className="text-xs text-gray-400 mt-2 font-medium">You've cleared all your alerts.</p>
                          </div>
                        )}
                      </div>
                      <button 
                        onClick={() => router.push(user.role === 'youth' ? '/youth' : '/employer')}
                        className="w-full py-5 text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 hover:text-primary-600 hover:bg-primary-50 transition-all border-t border-gray-50 bg-gray-50/30"
                      >
                        Launch Activity Hub
                      </button>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center gap-3 pl-2 relative">
                  <div className="text-right hidden lg:block">
                    <p className="text-xs font-black text-gray-900 leading-none truncate max-w-[100px] uppercase tracking-wider">{user.name}</p>
                    <p className="text-[10px] font-bold text-primary-600 uppercase tracking-widest mt-1">{user.role}</p>
                  </div>
                  
                  <div className="relative flex items-center gap-2">
                    <button
                      onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                      className="relative group/avatar focus:outline-none"
                    >
                      <div className={cn(
                        "absolute -inset-1 rounded-full blur transition-opacity duration-500",
                        profileMenuOpen ? "bg-primary-500/20 opacity-100" : "bg-primary-500/0 group-hover/avatar:opacity-20"
                      )} />
                      <div className={cn(
                        "relative w-10 h-10 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 border-2 transition-all duration-300 flex items-center justify-center shadow-md overflow-hidden",
                        profileMenuOpen ? "border-primary-500 scale-110 shadow-lg" : "border-white group-hover/avatar:scale-105"
                      )}>
                        <User className={cn("w-5 h-5 transition-colors", profileMenuOpen ? "text-primary-600" : "text-gray-500")} />
                      </div>
                    </button>

                    <button
                      onClick={onLogout}
                      className="p-2.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all group/logout relative"
                      title="Quick Sign Out"
                    >
                      <div className="absolute inset-0 bg-red-500/0 group-hover/logout:bg-red-500/5 rounded-xl transition-all" />
                      <LogOut className="w-5 h-5 relative z-10" />
                    </button>

                    {/* Profile Dropdown Menu */}
                    {profileMenuOpen && (
                      <div className="absolute right-0 mt-3 w-56 bg-white rounded-[2rem] shadow-2xl border border-gray-100 overflow-hidden animate-scale-in z-50">
                        <div className="p-5 border-b border-gray-50 bg-gray-50/50">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Signed in as</p>
                          <p className="text-sm font-black text-gray-900 truncate uppercase tracking-tight">{user.name}</p>
                        </div>
                        
                        <div className="p-2">
                          <Link 
                            href={user.role === 'youth' ? '/youth/profile' : '/employer/profile'}
                            className={cn(
                              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all group/item relative overflow-hidden",
                              pathname.includes('profile') 
                                ? "bg-primary-50 text-primary-600" 
                                : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                            )}
                          >
                            <div className={cn(
                              "w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 group-hover/item:scale-110",
                              pathname.includes('profile') 
                                ? "bg-white shadow-sm text-primary-600" 
                                : "bg-gray-100 group-hover/item:bg-white group-hover/item:shadow-sm"
                            )}>
                              <UserCircle className="w-4 h-4" />
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[10px] font-black uppercase tracking-widest leading-none">My Profile</span>
                              <span className="text-[9px] font-bold opacity-50 mt-1">Manage Account</span>
                            </div>
                            {pathname.includes('profile') && (
                              <div className="absolute right-4 w-1.5 h-1.5 bg-primary-500 rounded-full animate-pulse" />
                            )}
                          </Link>
                          
                          <Link 
                            href={user.role === 'youth' ? '/youth' : '/employer'}
                            className={cn(
                              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all group/item relative mt-1 overflow-hidden",
                              pathname === (user.role === 'youth' ? '/youth' : '/employer')
                                ? "bg-primary-50 text-primary-600" 
                                : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                            )}
                          >
                            <div className={cn(
                              "w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 group-hover/item:scale-110",
                              pathname === (user.role === 'youth' ? '/youth' : '/employer')
                                ? "bg-white shadow-sm text-primary-600" 
                                : "bg-gray-100 group-hover/item:bg-white group-hover/item:shadow-sm"
                            )}>
                              <LayoutDashboard className="w-4 h-4" />
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[10px] font-black uppercase tracking-widest leading-none">Dashboard</span>
                              <span className="text-[9px] font-bold opacity-50 mt-1">View Progress</span>
                            </div>
                            {pathname === (user.role === 'youth' ? '/youth' : '/employer') && (
                              <div className="absolute right-4 w-1.5 h-1.5 bg-primary-500 rounded-full animate-pulse" />
                            )}
                          </Link>

                          <div className="my-2 h-px bg-gray-50" />
                          
                          <button
                            onClick={onLogout}
                            className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all group/item"
                          >
                            <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center group-hover/item:bg-white group-hover/item:shadow-sm transition-all">
                              <LogOut className="w-4 h-4" />
                            </div>
                            <span className="text-xs font-black uppercase tracking-widest">Sign Out</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-11 h-11 flex items-center justify-center bg-gray-100 rounded-xl text-gray-600 active:scale-95 transition-all"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 p-4 bg-white rounded-3xl border border-gray-100 shadow-2xl animate-scale-in">
            <div className="flex flex-col gap-2">
              {user ? (
                <>
                  <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl mb-2">
                    <div className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm">
                      <User className="w-6 h-6 text-gray-400" />
                    </div>
                    <div>
                      <p className="font-black text-gray-900 uppercase tracking-wider">{user.name}</p>
                      <p className="text-xs font-bold text-primary-600 uppercase tracking-widest">{user.role}</p>
                    </div>
                  </div>
                  <Link 
                    href={user.role === 'youth' ? '/youth' : '/employer'}
                    className="flex items-center gap-3 px-4 py-3 text-gray-600 font-bold hover:bg-gray-50 rounded-xl transition-all"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <LayoutDashboard className="w-5 h-5" />
                    Dashboard
                  </Link>
                    <Link 
                    href={user.role === 'youth' ? '/youth/profile' : '/employer/profile'}
                    className="flex items-center gap-3 px-4 py-3 text-gray-600 font-bold hover:bg-gray-50 rounded-xl transition-all"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                    <UserCircle className="w-5 h-5" />
                      Profile
                    </Link>
                  <button
                    onClick={onLogout}
                    className="flex items-center gap-3 px-4 py-3 text-red-600 font-bold hover:bg-red-50 rounded-xl transition-all mt-2"
                  >
                    <LogOut className="w-5 h-5" />
                    Logout
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <Link 
                    href="/login" 
                    className="flex items-center justify-center h-12 text-gray-600 font-bold border border-gray-200 rounded-xl active:bg-gray-50 transition-all"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link 
                    href="/signup" 
                    className="flex items-center justify-center h-12 bg-[#0f172a] text-white font-bold rounded-xl shadow-xl shadow-black/10 active:scale-95 transition-all"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Join Now
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
