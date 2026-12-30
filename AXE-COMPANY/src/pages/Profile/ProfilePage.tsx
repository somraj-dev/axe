import { zodResolver } from '@hookform/resolvers/zod'
import { Heart, LogOut, MapPin, Package, Plus, Settings, Trash2, User } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Link, Navigate } from 'react-router-dom'
import { z } from 'zod'
import { useAuthStore } from '../../store/authStore'
import { useWishlistStore } from '../../store/wishlistStore'
import { formatPrice } from '../../utils/format'

type Tab = 'overview' | 'orders' | 'addresses' | 'settings'

const addressSchema = z.object({
  fullName: z.string().min(2, 'Required'),
  phone: z.string().regex(/^\d{10}$/, '10-digit number required'),
  pincode: z.string().regex(/^\d{6}$/, '6-digit PIN required'),
  street: z.string().min(5, 'Enter street address'),
  city: z.string().min(2, 'Required'),
  state: z.string().min(2, 'Required'),
  type: z.enum(['Home', 'Work']),
})

type AddressFormValues = z.infer<typeof addressSchema>

export function ProfilePage() {
  const [tab, setTab] = useState<Tab>('overview')
  const [showAddrForm, setShowAddrForm] = useState(false)

  const user = useAuthStore((s) => s.user)
  const orders = useAuthStore((s) => s.orders)
  const addresses = useAuthStore((s) => s.addresses)
  const logout = useAuthStore((s) => s.logout)
  const updateProfile = useAuthStore((s) => s.updateProfile)
  const addAddress = useAuthStore((s) => s.addAddress)
  const removeAddress = useAuthStore((s) => s.removeAddress)
  const setDefaultAddress = useAuthStore((s) => s.setDefaultAddress)
  const wishlistCount = useWishlistStore((s) => s.productIds.length)

  const [editName, setEditName] = useState(user?.fullName || '')
  const [editPhone, setEditPhone] = useState(user?.phone || '')

  const addrForm = useForm<AddressFormValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: { type: 'Home' },
  })

  if (!user) {
    return <Navigate to="/login" replace />
  }

  function handleSaveAddress(values: AddressFormValues) {
    addAddress({ ...values, isDefault: addresses.length === 0 })
    addrForm.reset({ type: 'Home' })
    setShowAddrForm(false)
    toast.success('Address saved')
  }

  function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault()
    updateProfile({ fullName: editName, phone: editPhone })
    toast.success('Profile updated')
  }

  const navItems: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Overview', icon: <User className="h-4 w-4" /> },
    { id: 'orders', label: 'My Orders', icon: <Package className="h-4 w-4" /> },
    { id: 'addresses', label: 'Saved Addresses', icon: <MapPin className="h-4 w-4" /> },
    { id: 'settings', label: 'Account Settings', icon: <Settings className="h-4 w-4" /> },
  ]

  return (
    <div className="mx-auto max-w-[1160px] px-4 lg:px-8 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#eaeaec] pb-4">
        <div>
          <h1 className="text-[20px] font-extrabold text-[#282c3f]">Account</h1>
          <p className="text-[13.5px] text-[#696e79]">
            {user.fullName} • <span className="text-[#ff3f6c] font-semibold">Demo Session</span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            logout()
            toast.success('Signed out')
          }}
          className="inline-flex items-center gap-1.5 rounded border border-[#d4d5d9] px-4 py-2 text-[12.5px] font-bold text-[#282c3f] hover:border-[#ff3f6c] hover:text-[#ff3f6c]"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Sidebar */}
        <aside className="md:col-span-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex w-full items-center gap-2.5 rounded px-3.5 py-2.5 text-[13.5px] font-bold transition-colors ${
                tab === item.id
                  ? 'bg-[#fff0f4] text-[#ff3f6c]'
                  : 'text-[#535766] hover:bg-[#f5f5f6]'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
          <Link
            to="/wishlist"
            className="flex w-full items-center gap-2.5 rounded px-3.5 py-2.5 text-[13.5px] font-bold text-[#535766] hover:bg-[#f5f5f6]"
          >
            <Heart className="h-4 w-4" />
            My Wishlist ({wishlistCount})
          </Link>
        </aside>

        {/* Main Content */}
        <div className="md:col-span-9">
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="rounded-lg border border-[#eaeaec] bg-white p-6">
                <h2 className="text-[15px] font-extrabold text-[#282c3f] mb-4">
                  Profile Information
                </h2>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13.5px]">
                  <div>
                    <dt className="text-[#7e818c]">Full Name</dt>
                    <dd className="font-bold text-[#282c3f] mt-0.5">{user.fullName}</dd>
                  </div>
                  <div>
                    <dt className="text-[#7e818c]">Email</dt>
                    <dd className="font-bold text-[#282c3f] mt-0.5">{user.email}</dd>
                  </div>
                  <div>
                    <dt className="text-[#7e818c]">Phone</dt>
                    <dd className="font-bold text-[#282c3f] mt-0.5">{user.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-[#7e818c]">Member Since</dt>
                    <dd className="font-bold text-[#282c3f] mt-0.5">{user.joinedAt}</dd>
                  </div>
                </dl>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => setTab('orders')}
                  className="text-left rounded-lg border border-[#eaeaec] p-5 hover:border-[#ff3f6c] transition-colors"
                >
                  <Package className="h-6 w-6 text-[#ff3f6c] mb-2" />
                  <p className="text-[20px] font-extrabold text-[#282c3f]">{orders.length}</p>
                  <p className="text-[12.5px] text-[#696e79]">Total Orders</p>
                </button>
                <Link
                  to="/wishlist"
                  className="rounded-lg border border-[#eaeaec] p-5 hover:border-[#ff3f6c] transition-colors"
                >
                  <Heart className="h-6 w-6 text-[#ff3f6c] mb-2" />
                  <p className="text-[20px] font-extrabold text-[#282c3f]">{wishlistCount}</p>
                  <p className="text-[12.5px] text-[#696e79]">Wishlist Items</p>
                </Link>
                <button
                  type="button"
                  onClick={() => setTab('addresses')}
                  className="text-left rounded-lg border border-[#eaeaec] p-5 hover:border-[#ff3f6c] transition-colors"
                >
                  <MapPin className="h-6 w-6 text-[#ff3f6c] mb-2" />
                  <p className="text-[20px] font-extrabold text-[#282c3f]">{addresses.length}</p>
                  <p className="text-[12.5px] text-[#696e79]">Saved Addresses</p>
                </button>
              </div>
            </div>
          )}

          {tab === 'orders' && (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-lg border border-[#eaeaec] bg-white overflow-hidden"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#fafbfc] px-5 py-3 border-b border-[#eaeaec] text-[12.5px]">
                    <div>
                      <span className="font-bold text-[#282c3f]">{order.id}</span>
                      <span className="text-[#696e79] ml-2">Placed on {order.placedAt}</span>
                    </div>
                    <span className="rounded-full bg-[#e6f7f5] px-2.5 py-0.5 font-bold text-[#14958f]">
                      {order.status}
                    </span>
                  </div>
                  <div className="p-5 space-y-3">
                    {order.items.map((item, idx) => (
                      <div key={`${item.productId}-${idx}`} className="flex items-center gap-3.5">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-16 w-12 object-cover rounded-sm bg-[#f5f5f6]"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-[13.5px] font-bold text-[#282c3f]">{item.brand}</p>
                          <p className="text-[12.5px] text-[#535766] truncate">{item.name}</p>
                          <p className="text-[12px] text-[#7e818c]">
                            Size: {item.size} • Qty: {item.quantity}
                          </p>
                        </div>
                        <span className="text-[13.5px] font-bold text-[#282c3f]">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                    <div className="pt-3 border-t border-[#f5f5f6] flex flex-wrap justify-between gap-2 text-[13px]">
                      <span className="text-[#696e79] truncate max-w-md">
                        Ship to: {order.shippingAddress}
                      </span>
                      <span className="font-extrabold text-[#282c3f]">
                        Total: {formatPrice(order.totalAmount)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'addresses' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-[16px] font-extrabold text-[#282c3f]">Saved Addresses</h2>
                <button
                  type="button"
                  onClick={() => setShowAddrForm((v) => !v)}
                  className="inline-flex items-center gap-1 rounded border border-[#ff3f6c] px-3.5 py-1.5 text-[12.5px] font-bold text-[#ff3f6c] hover:bg-[#fff0f4]"
                >
                  <Plus className="h-4 w-4" />
                  Add New Address
                </button>
              </div>

              {showAddrForm && (
                <form
                  onSubmit={addrForm.handleSubmit(handleSaveAddress)}
                  className="rounded-lg border border-[#eaeaec] bg-[#fafbfc] p-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5"
                >
                  <input
                    placeholder="Full Name"
                    {...addrForm.register('fullName')}
                    className="rounded border border-[#d4d5d9] bg-white px-3 py-2 text-[13.5px]"
                  />
                  <input
                    placeholder="10-digit Phone"
                    maxLength={10}
                    {...addrForm.register('phone')}
                    className="rounded border border-[#d4d5d9] bg-white px-3 py-2 text-[13.5px]"
                  />
                  <input
                    placeholder="Street Address"
                    {...addrForm.register('street')}
                    className="sm:col-span-2 rounded border border-[#d4d5d9] bg-white px-3 py-2 text-[13.5px]"
                  />
                  <input
                    placeholder="City"
                    {...addrForm.register('city')}
                    className="rounded border border-[#d4d5d9] bg-white px-3 py-2 text-[13.5px]"
                  />
                  <input
                    placeholder="State"
                    {...addrForm.register('state')}
                    className="rounded border border-[#d4d5d9] bg-white px-3 py-2 text-[13.5px]"
                  />
                  <input
                    placeholder="6-digit PIN Code"
                    maxLength={6}
                    {...addrForm.register('pincode')}
                    className="rounded border border-[#d4d5d9] bg-white px-3 py-2 text-[13.5px]"
                  />
                  <select
                    {...addrForm.register('type')}
                    className="rounded border border-[#d4d5d9] bg-white px-3 py-2 text-[13.5px]"
                  >
                    <option value="Home">Home</option>
                    <option value="Work">Work</option>
                  </select>
                  <div className="sm:col-span-2 flex gap-2">
                    <button
                      type="submit"
                      className="rounded bg-[#ff3f6c] px-5 py-2 text-[13px] font-bold text-white"
                    >
                      Save Address
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddrForm(false)}
                      className="rounded border border-[#d4d5d9] px-5 py-2 text-[13px] font-bold text-[#535766]"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className={`rounded-lg border p-4 bg-white ${
                      addr.isDefault ? 'border-[#ff3f6c]' : 'border-[#eaeaec]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="inline-block rounded bg-[#f5f5f6] px-2 py-0.5 text-[10.5px] font-bold uppercase text-[#535766] mb-1.5">
                          {addr.type}
                        </span>
                        <h3 className="text-[14px] font-bold text-[#282c3f]">{addr.fullName}</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeAddress(addr.id)}
                        className="text-[#94969f] hover:text-red-500 p-1"
                        aria-label="Delete address"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-[13px] text-[#535766] mt-1">
                      {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
                    </p>
                    <p className="text-[12.5px] text-[#696e79] mt-1">Mobile: {addr.phone}</p>
                    <div className="mt-3 pt-2 border-t border-[#f5f5f6]">
                      {addr.isDefault ? (
                        <span className="text-[12px] font-bold text-[#14958f]">Default Address</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setDefaultAddress(addr.id)}
                          className="text-[12px] font-bold text-[#ff3f6c] hover:underline"
                        >
                          Set as Default
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'settings' && (
            <form
              onSubmit={handleSaveSettings}
              className="rounded-lg border border-[#eaeaec] bg-white p-6 space-y-4 max-w-lg"
            >
              <h2 className="text-[16px] font-extrabold text-[#282c3f]">Account Settings</h2>
              <div>
                <label className="block text-[12.5px] font-bold text-[#282c3f] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full rounded border border-[#d4d5d9] px-3.5 py-2 text-[14px] focus:border-[#ff3f6c] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[12.5px] font-bold text-[#282c3f] mb-1">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full rounded border border-[#d4d5d9] px-3.5 py-2 text-[14px] focus:border-[#ff3f6c] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded bg-[#ff3f6c] px-6 py-2.5 text-[13px] font-bold uppercase tracking-wider text-white hover:bg-[#e5325d]"
              >
                Save Changes
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
