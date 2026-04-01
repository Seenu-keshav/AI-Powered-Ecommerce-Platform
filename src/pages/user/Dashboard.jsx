import React, { useState } from 'react'
import DashboardAddresses from './DashboardAddresses.jsx'
import DashboardOrders from './DashboardOrders.jsx'
import DashboardWishlist from './DashboardWishlist.jsx'
import DashboardSettings from './DashboardSettings.jsx'

export default function Dashboard() {
  const [section, setSection] = useState('orders')

  const renderSection = () => {
    switch (section) {
      case 'orders': return <DashboardOrders />
      case 'address': return <DashboardAddresses />
      case 'wishlist': return <DashboardWishlist />
      case 'settings': return <DashboardSettings />
      default: return <DashboardOrders />
    }
  }

  return (
    <div className="flex p-4 gap-6">
      {/* Sidebar */}
      <aside className="w-64 p-4 border rounded-xl shadow-md h-[80vh] sticky top-4">
        <h2 className="text-xl font-bold mb-4">My Account</h2>
        <nav className="flex flex-col gap-2">
          <button onClick={() => setSection('orders')} className={`text-left p-2 rounded ${section==='orders' ? 'bg-blue-100 font-semibold' : ''}`}>Orders</button>
          <button onClick={() => setSection('address')} className={`text-left p-2 rounded ${section==='address' ? 'bg-blue-100 font-semibold' : ''}`}>Address</button>
          <button onClick={() => setSection('wishlist')} className={`text-left p-2 rounded ${section==='wishlist' ? 'bg-blue-100 font-semibold' : ''}`}>Wishlist</button>
          <button onClick={() => setSection('settings')} className={`text-left p-2 rounded ${section==='settings' ? 'bg-blue-100 font-semibold' : ''}`}>Settings</button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-white p-6 rounded-xl shadow-md">
        {renderSection()}
      </main>
    </div>
  )
}
