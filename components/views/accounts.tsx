'use client'

import { useState, useEffect } from 'react'
import {
  Users,
  Plus,
  Search,
  KeyRound,
  Eye,
  EyeOff,
  Edit3,
  Trash2,
  ShieldCheck,
  ShieldAlert,
  Lock,
  UserCheck,
  AlertCircle,
  X,
  Check,
  Info,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Mail,
} from 'lucide-react'
import {
  type Account,
  type Role,
  ROLE_LABEL,
  DEPARTMENTS,
  getDynamicDepartments,
  getSectionsByDept,
  parseSections,
  matchesSection,
  normalizeSectionName,
  getAllAccounts,
  resetToDefaultAccounts,
  addAccount,
  updateAccount,
  deleteAccount,
  verifyAdminPassword,
  syncAccountsWithSupabase,
} from '@/lib/accounts'
import {
  getLocalRoles,
  fetchMasterDeptsFromSupabase,
  fetchMasterSectionsFromSupabase,
  saveLocalDepartments,
  saveLocalSections,
  type MasterRole
} from '@/lib/master-data'
import { useStore } from '@/lib/store'
import { Card, PageHeader, Pill, btnGhost, btnPrimary, inputCls, useToast } from '../ui-bits'
import { ModalPortal } from '../modal-portal'

export function AdminAccounts({ currentUser }: { currentUser: Account }) {
  const notify = useToast()
  const { db } = useStore()

  const [accounts, setAccounts] = useState<Account[]>([])
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState<'ALL' | Role>('ALL')
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 10

  // Password Reveal States (Verifikasi Password Admin)
  const [revealedPasswords, setRevealedPasswords] = useState<Record<string, boolean>>({})
  const [verifyModalTarget, setVerifyModalTarget] = useState<Account | null>(null)
  const [adminPasswordInput, setAdminPasswordInput] = useState('')
  const [verifyError, setVerifyError] = useState('')

  // Add / Edit Modal State
  const [formModalOpen, setFormModalOpen] = useState(false)
  const [editingAccount, setEditingAccount] = useState<Account | null>(null)
  const [formData, setFormData] = useState<{
    username: string
    password: string
    name: string
    email: string
    role: Role
    dept: string
    section: string
    nik: string
    title: string
    driverId: string
    approver1_username: string
    approver2_username: string
  }>({
    username: '',
    password: '',
    name: '',
    email: '',
    role: 'requester',
    dept: 'PGA',
    section: getSectionsByDept('PGA')[0] || '',
    nik: '',
    title: '',
    driverId: '',
    approver1_username: '',
    approver2_username: '',
  })
  const [formShowPassword, setFormShowPassword] = useState(false)
  const [approver1Search, setApprover1Search] = useState('')
  const [approver2Search, setApprover2Search] = useState('')

  // Dynamic Master Roles & Departments State
  const [dynamicRoles, setDynamicRoles] = useState<MasterRole[]>([])
  const [dynamicDepts, setDynamicDepts] = useState<{ id: string; name: string }[]>([])

  const refreshMasterData = () => {
    setDynamicRoles(getLocalRoles())
    setDynamicDepts(getDynamicDepartments())
  }

  // Load accounts
  const refreshAccounts = () => {
    setAccounts(getAllAccounts())
  }

  useEffect(() => {
    refreshAccounts()
    refreshMasterData()

    // Sync master data (departments & sections) langsung dari Supabase agar selalu up-to-date
    Promise.all([
      fetchMasterDeptsFromSupabase(),
      fetchMasterSectionsFromSupabase(),
    ]).then(([remDepts, remSecs]) => {
      if (remDepts && remDepts.length > 0) saveLocalDepartments(remDepts)
      if (remSecs && remSecs.length > 0) saveLocalSections(remSecs)
      refreshMasterData()
    }).catch((err) => {
      console.warn('Sync master data to accounts view warning:', err)
    })

    syncAccountsWithSupabase().then((latest) => {
      if (latest && latest.length > 0) setAccounts(latest)
    })

    // Listener Supabase realtime untuk tabel accounts
    let channel: any = null
    let isCancelled = false

    import('@/lib/supabase').then(({ supabase }) => {
      if (isCancelled) return
      const channelName = `accounts-live-sync-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`
      channel = supabase
        .channel(channelName)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'accounts' }, () => {
          syncAccountsWithSupabase().then((latest) => {
            if (latest && latest.length > 0 && !isCancelled) setAccounts(latest)
          })
        })
        .subscribe()
    })

    const handleUpdate = () => refreshAccounts()
    const handleMasterUpdate = () => refreshMasterData()
    const handleFocus = () => {
      refreshMasterData()
      syncAccountsWithSupabase().then((latest) => {
        if (latest && latest.length > 0 && !isCancelled) setAccounts(latest)
      })
    }

    window.addEventListener('accounts_updated', handleUpdate)
    window.addEventListener('profile_updated', handleUpdate)
    window.addEventListener('master_roles_updated', handleMasterUpdate)
    window.addEventListener('master_depts_updated', handleMasterUpdate)
    window.addEventListener('master_secs_updated', handleMasterUpdate)
    window.addEventListener('focus', handleFocus)

    return () => {
      isCancelled = true
      window.removeEventListener('accounts_updated', handleUpdate)
      window.removeEventListener('profile_updated', handleUpdate)
      window.removeEventListener('master_roles_updated', handleMasterUpdate)
      window.removeEventListener('master_depts_updated', handleMasterUpdate)
      window.removeEventListener('master_secs_updated', handleMasterUpdate)
      window.removeEventListener('focus', handleFocus)
      if (channel) {
        import('@/lib/supabase').then(({ supabase }) => {
          supabase.removeChannel(channel)
        })
      }
    }
  }, [])

  // Reset halaman saat filter atau search berubah
  useEffect(() => {
    setCurrentPage(1)
  }, [search, roleFilter])

  // Filtered accounts
  const filteredAccounts = accounts.filter((a) => {
    const q = search.toLowerCase()
    const matchSearch =
      a.username.toLowerCase().includes(q) ||
      a.name.toLowerCase().includes(q) ||
      (a.nik && a.nik.toLowerCase().includes(q)) ||
      (a.title && a.title.toLowerCase().includes(q)) ||
      (a.dept && a.dept.toLowerCase().includes(q)) ||
      (a.section && a.section.toLowerCase().includes(q))
    const matchRole = roleFilter === 'ALL' || a.role === roleFilter
    return matchSearch && matchRole
  })

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filteredAccounts.length / pageSize))
  const paginatedAccounts = filteredAccounts.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  // Open Add Modal
  const openAddModal = () => {
    setEditingAccount(null)
    const currentDepts = dynamicDepts.length > 0 ? dynamicDepts.map((d) => d.name) : DEPARTMENTS
    const defaultDept = currentDepts[0] || 'PGA'
    const defaultSecs = getSectionsByDept(defaultDept)
    setFormData({
      username: '',
      password: '',
      name: '',
      email: '',
      role: 'requester',
      dept: defaultDept,
      section: defaultSecs[0] || '',
      nik: '',
      title: '',
      driverId: '',
      approver1_username: '',
      approver2_username: '',
    })
    setApprover1Search('')
    setApprover2Search('')
    setFormShowPassword(true)
    setFormModalOpen(true)
  }

  // Open Edit Modal
  const openEditModal = (acc: Account) => {
    setEditingAccount(acc)
    const currentDepts = dynamicDepts.length > 0 ? dynamicDepts.map((d) => d.name) : DEPARTMENTS
    const curDept = acc.dept || currentDepts[0] || 'PGA'
    const secList = getSectionsByDept(curDept)

    // Pertahankan section yang sudah ada pada akun:
    // Jika acc.section sudah ada, rapikan dengan pemisah ' / ', tanpa di-reset paksa ke secList[0]
    let initialSection = acc.section || ''
    if (initialSection) {
      const parsed = parseSections(initialSection)
      // Cocokkan kembali dengan nama asli dari secList berdasarkan normalisasi
      const matchedList = parsed.map((p) => {
        const found = secList.find((s) => normalizeSectionName(s) === p)
        return found || p
      })
      if (matchedList.length > 0) {
        initialSection = Array.from(new Set(matchedList)).join(' / ')
      }
    } else if (secList.length > 0) {
      initialSection = secList[0]
    }

    setFormData({
      username: acc.username,
      password: acc.password,
      name: acc.name,
      email: acc.email || '',
      role: acc.role,
      dept: curDept,
      section: initialSection,
      nik: acc.nik || '',
      title: acc.title || '',
      driverId: acc.driverId || '',
      approver1_username: acc.approver1_username || '',
      approver2_username: acc.approver2_username || '',
    })
    setApprover1Search('')
    setApprover2Search('')
    setFormShowPassword(false)
    setFormModalOpen(true)
  }

  // Handle Form Submit
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const cleanUsername = formData.username.trim().toLowerCase()
    const cleanPassword = formData.password.trim()
    const cleanName = formData.name.trim()

    if (!cleanUsername || !cleanPassword || !cleanName) {
      alert('Username, Password, dan Nama Lengkap wajib diisi!')
      return
    }

    const isOrgRole = ['requester', 'approver', 'approver_manager', 'approver_pool'].includes(formData.role)
    const isApprovalConfigurable = formData.role === 'requester' || formData.role === 'admin_lobby'
    const cleanEmail = formData.email.trim() || undefined
    if (editingAccount) {
      const res = updateAccount(editingAccount.username, {
        username: cleanUsername,
        password: cleanPassword,
        name: cleanName,
        email: cleanEmail,
        role: formData.role,
        dept: isOrgRole ? formData.dept : undefined,
        section: isOrgRole ? formData.section || undefined : undefined,
        nik: formData.nik.trim() || undefined,
        title: formData.title.trim() || `${ROLE_LABEL[formData.role]} - ${cleanName}`,
        driverId: formData.role === 'driver' ? formData.driverId || undefined : undefined,
        approver1_username: isApprovalConfigurable ? formData.approver1_username.trim() || undefined : undefined,
        approver2_username: isApprovalConfigurable ? formData.approver2_username.trim() || undefined : undefined,
      })
      if (!res.success) {
        alert(res.message)
        return
      }
      notify(`Akun "${cleanUsername}" berhasil diperbarui!`)
    } else {
      const res = addAccount({
        username: cleanUsername,
        password: cleanPassword,
        name: cleanName,
        email: cleanEmail,
        role: formData.role,
        dept: isOrgRole ? formData.dept : undefined,
        section: isOrgRole ? formData.section || undefined : undefined,
        nik: formData.nik.trim() || undefined,
        title: formData.title.trim() || `${ROLE_LABEL[formData.role]} - ${cleanName}`,
        driverId: formData.role === 'driver' ? formData.driverId || undefined : undefined,
        approver1_username: isApprovalConfigurable ? formData.approver1_username.trim() || undefined : undefined,
        approver2_username: isApprovalConfigurable ? formData.approver2_username.trim() || undefined : undefined,
      })
      if (!res.success) {
        alert(res.message)
        return
      }
      notify(`Akun baru "${cleanUsername}" berhasil ditambahkan!`)
    }

    setEditingAccount(null)
    setFormModalOpen(false)
    refreshAccounts()
  }

  // Handle Delete
  const handleDeleteAccount = (username: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus akun "${username}"? Tindakan ini tidak dapat dibatalkan.`)) {
      const res = deleteAccount(username)
      if (!res.success) {
        alert(res.message)
        return
      }
      notify(`Akun "${username}" berhasil dihapus!`)
      refreshAccounts()
    }
  }

  // Handle Password Reveal Trigger
  const handleTogglePassword = (acc: Account) => {
    // Jika sudah di-reveal, toggle sembunyikan kembali tanpa verifikasi
    if (revealedPasswords[acc.username]) {
      setRevealedPasswords((prev) => ({ ...prev, [acc.username]: false }))
      return
    }

    // Jika belum di-reveal, buka modal verifikasi password admin
    setVerifyModalTarget(acc)
    setAdminPasswordInput('')
    setVerifyError('')
  }

  // Handle Submit Verifikasi Password Admin
  const handleVerifyAdminPassword = (e: React.FormEvent) => {
    e.preventDefault()
    if (!verifyModalTarget) return

    if (!adminPasswordInput.trim()) {
      setVerifyError('Masukkan password admin!')
      return
    }

    const isValid = verifyAdminPassword(adminPasswordInput.trim())
    if (!isValid) {
      setVerifyError('Password Admin salah! Akses melihat password ditolak.')
      return
    }

    // Berhasil verifikasi: buka tampilan password akun target
    setRevealedPasswords((prev) => ({
      ...prev,
      [verifyModalTarget.username]: true,
    }))
    notify(`Password untuk akun "${verifyModalTarget.username}" berhasil ditampilkan!`)
    setVerifyModalTarget(null)
    setAdminPasswordInput('')
    setVerifyError('')
  }

  const [isSyncing, setIsSyncing] = useState(false)

  const handleSyncSupabase = async () => {
    setIsSyncing(true)
    try {
      const latest = await syncAccountsWithSupabase()
      if (latest && latest.length > 0) {
        setAccounts(latest)
        notify(`Berhasil sinkronisasi! ${latest.length} data akun dimuat dari Supabase & dicadangkan ke lokal.`)
      } else {
        notify('Sinkronisasi selesai (tidak ada pembaruan data remote).')
      }
    } catch {
      notify('Gagal sinkronisasi data dari Supabase. Menggunakan data lokal cadangan.')
    } finally {
      setIsSyncing(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <PageHeader
            title="Kelola Data Akun Pengguna"
            desc="Kelola kredensial akun, ID pengguna, peran, dan reset password. Terhubung langsung dengan Supabase & auto-backup ke database lokal."
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleSyncSupabase}
            disabled={isSyncing}
            className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-[#062417]/80 px-3.5 py-2.5 text-xs font-bold text-[#a3e635] shadow-xs transition hover:bg-[#062417] active:scale-[0.98] disabled:opacity-50"
          >
            <RefreshCw size={15} className={isSyncing ? 'animate-spin' : ''} />
            {isSyncing ? 'Sinkronisasi…' : 'Sinkron Supabase'}
          </button>
          <button
            onClick={openAddModal}
            className="flex items-center gap-2 rounded-xl bg-[#075b3d] px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-[#075b3d]/20 transition hover:bg-[#064e34] active:scale-[0.98]"
          >
            <Plus size={16} />
            Tambah Akun Baru
          </button>
        </div>
      </div>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {(['ALL', 'requester', 'approver', 'direktur', 'admin', 'admin_lobby', 'driver', 'security'] as const).map((r) => {
          const count = r === 'ALL' ? accounts.length : accounts.filter((a) => a.role === r).length
          const label = r === 'ALL' ? 'Total Semua' : ROLE_LABEL[r]
          const isSelected = roleFilter === r
          return (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`rounded-2xl border p-3 text-left transition-all ${
                isSelected
                  ? 'border-[#a3e635] bg-[#a3e635]/15 shadow-sm ring-1 ring-[#a3e635]/30'
                  : 'border-white/10 bg-black/20 hover:border-[#a3e635]/40 hover:bg-white/5'
              }`}
            >
              <p className={`text-[10px] font-bold uppercase tracking-wider truncate ${isSelected ? 'text-[#bef264]' : 'text-slate-400'}`}>
                {label}
              </p>
              <p className={`mt-1 text-xl font-extrabold ${isSelected ? 'text-white' : 'text-slate-100'}`}>
                {count}
              </p>
            </button>
          )
        })}
      </div>

      {/* Filter & Search Bar */}
      <Card className="p-4 bg-white border border-[#edf1ee] rounded-2xl shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-1 items-center gap-3 min-w-[260px]">
            <div className="relative flex-1">
              <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8b9b92]" />
              <input
                type="text"
                placeholder="Cari username, nama lengkap, NIK, jabatan, atau divisi…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-10 w-full rounded-xl border border-[#dce7df] bg-[#fafcfb] pl-9 pr-3 text-xs text-[#10251c] placeholder:text-[#8b9b92] focus:border-[#075b3d] focus:outline-none"
              />
            </div>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as any)}
              className="h-10 rounded-xl border border-[#dce7df] bg-[#fafcfb] px-3 text-xs font-semibold text-[#10251c] focus:border-[#075b3d] focus:outline-none"
            >
              <option value="ALL">Semua Peran (Role)</option>
              <option value="requester">Requester (Pemohon)</option>
              <option value="approver">Approver SSPV (Tahap 1)</option>
              <option value="approver_manager">Approver Manager (Tahap 1)</option>
              <option value="approver_pool">Approver SPV Kendaraan (Tahap 2)</option>
              <option value="direktur">Direktur (Approver Manager)</option>
              <option value="admin">Super Admin (Pool GA)</option>
              <option value="admin_lobby">Admin Lobby Frontdesk</option>
              <option value="driver">Driver (Sopir)</option>
              <option value="security">Security Gerbang</option>
              <option value="coupon">Admin Kupon</option>
            </select>
          </div>
          <div className="text-[11px] font-semibold text-[#62736b]">
            Menampilkan <span className="font-bold text-[#10251c]">{filteredAccounts.length}</span> dari {accounts.length} akun
          </div>
        </div>
      </Card>

      {/* Table of Accounts */}
      <div className="overflow-hidden rounded-2xl border border-[#edf1ee] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#edf1ee] bg-[#f8faf9] text-[11px] font-bold text-[#62736b]">
                <th className="py-3.5 pl-5 pr-3">User ID (Username)</th>
                <th className="px-3 py-3.5">Nama & Identitas</th>
                <th className="px-3 py-3.5">Email Pengguna</th>
                <th className="px-3 py-3.5">Peran & Divisi</th>
                <th className="px-3 py-3.5">Password</th>
                <th className="py-3.5 pl-3 pr-5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf1ee]">
              {filteredAccounts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-xs text-[#8fa096]">
                    Tidak ada data akun yang sesuai dengan pencarian.
                  </td>
                </tr>
              ) : (
                paginatedAccounts.map((acc) => {
                  const isRevealed = !!revealedPasswords[acc.username]
                  const isCurrentAdmin = acc.username === currentUser.username

                  return (
                    <tr key={acc.username} className="hover:bg-[#fafcfb] transition-colors">
                      {/* Username */}
                      <td className="py-4 pl-5 pr-3">
                        <div className="flex items-center gap-2.5">
                          <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#eef8f3] font-mono text-xs font-extrabold text-[#075b3d] ring-1 ring-[#b8cfc2]">
                            {acc.username.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <span className="font-mono font-bold text-[#10251c]">{acc.username}</span>
                            {isCurrentAdmin && (
                              <span className="ml-1.5 inline-block rounded bg-[#dff4e8] px-1.5 py-0.2 text-[9px] font-extrabold text-[#075b3d]">
                                Anda
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Name & Title */}
                      <td className="px-3 py-4">
                        <p className="font-bold text-[#10251c]">{acc.name}</p>
                        <p className="text-[10px] text-[#718279]">
                          {acc.nik ? `NIK: ${acc.nik} · ` : ''}
                          {acc.title}
                        </p>
                      </td>

                      {/* Email */}
                      <td className="px-3 py-4">
                        {acc.email ? (
                          <div className="flex items-center gap-1.5 text-xs font-medium text-[#10251c]">
                            <Mail size={13} className="text-[#075b3d] shrink-0" />
                            <span className="font-mono text-[11px] truncate max-w-[170px]" title={acc.email}>
                              {acc.email}
                            </span>
                          </div>
                        ) : (
                          <span className="text-[11px] text-[#93a097] italic">—</span>
                        )}
                      </td>

                      {/* Role & Dept */}
                      <td className="px-3 py-4">
                        <div className="flex flex-col items-start gap-1">
                          <span
                            className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                              acc.role === 'admin'
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                : acc.role === 'admin_lobby'
                                ? 'bg-teal-100 text-teal-800 border border-teal-300'
                                : acc.role === 'approver_pool'
                                ? 'bg-orange-100 text-orange-900 border border-orange-300'
                                : acc.role === 'approver_manager'
                                ? 'bg-blue-100 text-blue-900 border border-blue-300'
                                : acc.role === 'approver'
                                ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                : acc.role === 'driver'
                                ? 'bg-blue-100 text-blue-800 border border-blue-200'
                                : acc.role === 'security'
                                ? 'bg-slate-100 text-slate-800 border border-slate-200'
                                : acc.role === 'coupon'
                                ? 'bg-purple-100 text-purple-800 border border-purple-200'
                                : 'bg-[#eef5f0] text-[#075b3d] border border-[#c4ded0]'
                            }`}
                          >
                            {ROLE_LABEL[acc.role]}
                          </span>
                          {acc.dept && (
                            <span className="text-[10px] text-[#62736b] font-medium leading-tight">
                              {acc.dept}{acc.section ? ` · ${acc.section}` : ''}
                            </span>
                          )}
                          {(acc.approver1_username || acc.approver2_username) && (
                            <div className="mt-1 flex flex-col gap-0.5 text-[9px] font-mono text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-1.5 py-0.5 rounded">
                              {acc.approver1_username && (
                                <span title="Approver Tahap 1 Khusus">T1: @{acc.approver1_username}</span>
                              )}
                              {acc.approver2_username && (
                                <span title="Approver Tahap 2 Khusus">T2: @{acc.approver2_username}</span>
                              )}
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Password Cell with Protected Reveal */}
                      <td className="px-3 py-4">
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1.5 rounded-lg border border-[#e2ece5] bg-[#f8faf9] px-2.5 py-1 font-mono text-[11px] shadow-2xs">
                            <Lock size={12} className="text-[#889990]" />
                            <span className="font-semibold text-[#10251c] select-all">
                              {isRevealed ? acc.password : '••••••••'}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleTogglePassword(acc)}
                            title={isRevealed ? 'Sembunyikan password' : 'Lihat password (Verifikasi Admin)'}
                            className={`flex size-7 items-center justify-center rounded-lg border transition ${
                              isRevealed
                                ? 'border-[#b8cfc2] bg-[#eef8f3] text-[#075b3d] hover:bg-[#e2f3ea]'
                                : 'border-[#dce7df] bg-white text-[#62736b] hover:bg-[#f2f6f4] hover:text-[#10251c]'
                            }`}
                          >
                            {isRevealed ? <EyeOff size={13} /> : <Eye size={13} />}
                          </button>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-4 pl-3 pr-5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditModal(acc)}
                            title="Edit Akun & Ubah Password"
                            className="flex size-7 items-center justify-center rounded-lg border border-[#dce7df] bg-white text-[#62736b] transition hover:border-[#075b3d] hover:bg-[#eef8f3] hover:text-[#075b3d]"
                          >
                            <Edit3 size={13} />
                          </button>
                          {acc.username !== 'admin' && (
                            <button
                              type="button"
                              onClick={() => handleDeleteAccount(acc.username)}
                              title="Hapus Akun"
                              className="flex size-7 items-center justify-center rounded-lg border border-[#fee2e2] bg-white text-[#dc2626] transition hover:bg-[#fee2e2] hover:text-[#b91c1c]"
                            >
                              <Trash2 size={13} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        {filteredAccounts.length > pageSize && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#edf1ee] bg-[#f8faf9] px-5 py-3">
            <div className="text-[11px] font-medium text-[#62736b]">
              Halaman <span className="font-bold text-[#10251c]">{currentPage}</span> dari {totalPages} (Menampilkan {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, filteredAccounts.length)} dari {filteredAccounts.length} akun)
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="flex items-center gap-1 rounded-lg border border-[#dce7df] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#10251c] transition hover:bg-[#eef5f0] disabled:opacity-40 disabled:pointer-events-none"
              >
                <ChevronLeft size={14} />
                Sebelumnya
              </button>
              <div className="flex items-center gap-1 px-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
                  <button
                    key={pg}
                    type="button"
                    onClick={() => setCurrentPage(pg)}
                    className={`size-7 rounded-lg text-xs font-bold transition ${
                      currentPage === pg
                        ? 'bg-[#075b3d] text-white shadow-xs'
                        : 'border border-[#dce7df] bg-white text-[#62736b] hover:bg-[#eef5f0]'
                    }`}
                  >
                    {pg}
                  </button>
                ))}
              </div>
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="flex items-center gap-1 rounded-lg border border-[#dce7df] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#10251c] transition hover:bg-[#eef5f0] disabled:opacity-40 disabled:pointer-events-none"
              >
                Selanjutnya
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* MODAL 1: Verifikasi Password Admin untuk Melihat Password */}
      {verifyModalTarget && (
        <ModalPortal onClose={() => setVerifyModalTarget(null)}>
          <div className="relative w-full max-w-sm rounded-2xl bg-white shadow-2xl border border-[#dce7df] overflow-hidden max-h-[88vh] flex flex-col animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-[#edf1ee] bg-[#f8faf9] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <div className="flex size-8 items-center justify-center rounded-lg bg-[#075b3d] text-white">
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#10251c]">Verifikasi Keamanan Admin</h3>
                  <p className="text-[10px] text-[#62736b]">Otentikasi diperlukan untuk melihat password</p>
                </div>
              </div>
              <button
                onClick={() => setVerifyModalTarget(null)}
                className="rounded-lg p-1 text-[#8b9b92] hover:bg-[#eef3f0] hover:text-[#10251c]"
              >
                <X size={15} />
              </button>
            </div>

            <form onSubmit={handleVerifyAdminPassword} className="p-5 space-y-4">
              <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-3 text-xs text-blue-900">
                <p className="font-semibold flex items-center gap-1.5 text-blue-950">
                  <KeyRound size={13} />
                  Melihat Password Akun:
                </p>
                <p className="mt-1 font-mono text-[11px] font-bold text-blue-800">
                  {verifyModalTarget.name} ({verifyModalTarget.username})
                </p>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#10251c] mb-1">
                  Masukkan Password Admin Anda:
                </label>
                <div className="relative">
                  <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8b9b92]" />
                  <input
                    type="password"
                    autoFocus
                    placeholder="Password admin..."
                    value={adminPasswordInput}
                    onChange={(e) => {
                      setAdminPasswordInput(e.target.value)
                      setVerifyError('')
                    }}
                    className="h-10 w-full rounded-xl border border-[#dce7df] bg-[#fafcfb] pl-9 pr-3 text-xs text-[#10251c] focus:border-[#075b3d] focus:outline-none"
                    required
                  />
                </div>
                {verifyError && (
                  <p className="mt-1.5 text-[11px] font-semibold text-red-600 flex items-center gap-1">
                    <AlertCircle size={12} /> {verifyError}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#edf1ee]">
                <button
                  type="button"
                  onClick={() => setVerifyModalTarget(null)}
                  className="rounded-xl border border-[#dce7df] px-3.5 py-2 text-xs font-semibold text-[#62736b] hover:bg-[#f4f7f5]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 rounded-xl bg-[#075b3d] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#064e34]"
                >
                  <Check size={14} />
                  Verifikasi & Tampilkan
                </button>
              </div>
            </form>
          </div>
        </ModalPortal>
      )}

      {/* MODAL 2: Tambah / Edit Akun */}
      {formModalOpen && (
        <ModalPortal onClose={() => setFormModalOpen(false)}>
          <div className="relative w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-[#dce7df] overflow-hidden max-h-[88vh] flex flex-col animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-[#edf1ee] bg-[#f8faf9] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex size-9 items-center justify-center rounded-xl bg-[#075b3d] text-white">
                  <UserCheck size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#10251c]">
                    {editingAccount ? `Edit Akun: ${editingAccount.name} (@${editingAccount.username})` : 'Tambah Akun Pengguna Baru'}
                  </h3>
                  <p className="text-[10px] text-[#62736b]">
                    {editingAccount ? 'Perbarui nama, ID login, password, atau jabatan akun ini' : 'Daftarkan akun baru ke sistem JAI-Fleet'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setFormModalOpen(false)
                  setEditingAccount(null)
                }}
                className="rounded-lg p-1.5 text-[#8b9b92] hover:bg-[#eef3f0] hover:text-[#10251c]"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
              {/* Row 1: Nama Lengkap Pengguna & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-[#10251c] mb-1">
                    Nama Lengkap Pengguna <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="misal: Budi Santoso, Rina Kartika"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="h-10 w-full rounded-xl border border-[#dce7df] bg-[#fafcfb] px-3 text-xs text-[#10251c] focus:border-[#075b3d] focus:outline-none"
                  />
                  <p className="mt-1 text-[10px] text-[#718279]">
                    Nama resmi karyawan yang tampil di pengajuan & persetujuan.
                  </p>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#10251c] mb-1">
                    Email Pengguna (Notifikasi)
                  </label>
                  <input
                    type="email"
                    placeholder="misal: budi.s@jai.co.id"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="h-10 w-full rounded-xl border border-[#dce7df] bg-[#fafcfb] px-3 font-mono text-xs text-[#10251c] focus:border-[#075b3d] focus:outline-none"
                  />
                  <p className="mt-1 text-[10px] text-[#718279]">
                    Email penerima notifikasi persetujuan / pengajuan.
                  </p>
                </div>
              </div>

              {/* Row 2: Username / ID Login & Password */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-[11px] font-bold text-[#10251c]">
                      Username / ID Akun (Login) <span className="text-red-500">*</span>
                    </label>
                    {editingAccount && (
                      <span className="text-[10px] font-medium text-[#075b3d] bg-[#eef8f3] px-1.5 py-0.5 rounded">
                        ID Akun
                      </span>
                    )}
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="misal: requester3, driver5"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value.toLowerCase() })}
                    className="h-10 w-full rounded-xl border border-[#dce7df] bg-[#fafcfb] px-3 font-mono text-xs text-[#10251c] focus:border-[#075b3d] focus:outline-none"
                  />
                  {editingAccount && (
                    <p className="mt-1 text-[10px] text-[#718279]">
                      ID akun untuk login ke sistem. Mengubah ini akan mengganti ID akun yang ada.
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#10251c] mb-1">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={formShowPassword ? 'text' : 'password'}
                      required
                      placeholder="Masukkan password..."
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="h-10 w-full rounded-xl border border-[#dce7df] bg-[#fafcfb] pl-3 pr-9 font-mono text-xs text-[#10251c] focus:border-[#075b3d] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setFormShowPassword(!formShowPassword)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8b9b92] hover:text-[#10251c]"
                    >
                      {formShowPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Role */}
                <div>
                  <label className="block text-[11px] font-bold text-[#10251c] mb-1">
                    Peran (Role) <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value as Role })}
                    className="h-10 w-full rounded-xl border border-[#dce7df] bg-[#fafcfb] px-3 text-xs font-semibold text-[#10251c] focus:border-[#075b3d] focus:outline-none"
                  >
                    {dynamicRoles.length > 0 ? (
                      dynamicRoles.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name}
                        </option>
                      ))
                    ) : (
                      <>
                        <option value="requester">Requester (Pemohon)</option>
                        <option value="approver">Approver SSPV (Tahap 1)</option>
                        <option value="approver_manager">Approver Manager (Tahap 1)</option>
                        <option value="approver_pool">Approver SPV Kendaraan (Tahap 2)</option>
                        <option value="direktur">Direktur (Approver Manager)</option>
                        <option value="admin">Super Admin (Pool GA)</option>
                        <option value="admin_lobby">Admin Lobby Frontdesk</option>
                        <option value="driver">Driver (Sopir)</option>
                        <option value="security">Security Gerbang</option>
                        <option value="coupon">Admin Kupon</option>
                      </>
                    )}
                  </select>
                </div>

                {/* NIK */}
                <div>
                  <label className="block text-[11px] font-bold text-[#10251c] mb-1">
                    NIK Karyawan (Opsional)
                  </label>
                  <input
                    type="text"
                    placeholder="misal: JAI-2018042"
                    value={formData.nik}
                    onChange={(e) => setFormData({ ...formData, nik: e.target.value })}
                    className="h-10 w-full rounded-xl border border-[#dce7df] bg-[#fafcfb] px-3 font-mono text-xs text-[#10251c] focus:border-[#075b3d] focus:outline-none"
                  />
                </div>
              </div>

              {/* Department & Section (if requester or approver / approver_manager / approver_pool) */}
              {['requester', 'approver', 'approver_manager', 'approver_pool'].includes(formData.role) && (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-[#10251c] mb-1">
                        Departemen / Divisi <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.dept}
                        onChange={(e) => {
                          const newDept = e.target.value
                          const availableSecs = getSectionsByDept(newDept)
                          setFormData({
                            ...formData,
                            dept: newDept,
                            section: availableSecs[0] || '',
                          })
                        }}
                        className="h-10 w-full rounded-xl border border-[#dce7df] bg-[#fafcfb] px-3 text-xs font-semibold text-[#10251c] focus:border-[#075b3d] focus:outline-none"
                      >
                        {(dynamicDepts.length > 0 ? dynamicDepts.map((d) => d.name) : DEPARTMENTS).map((dept) => (
                          <option key={dept} value={dept}>{dept}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#10251c] mb-1">
                        Section Utama
                      </label>
                      <select
                        value={(() => {
                          const first = parseSections(formData.section)[0] || ''
                          if (!first) return ''
                          const secList = getSectionsByDept(formData.dept)
                          const matched = secList.find((s) => normalizeSectionName(s) === first)
                          return matched || first
                        })()}
                        onChange={(e) => {
                          const picked = e.target.value
                          const currentArr = parseSections(formData.section)
                          const secList = getSectionsByDept(formData.dept)
                          const targetNorm = normalizeSectionName(picked)
                          const others = currentArr
                            .filter((s) => s !== targetNorm)
                            .map((s) => secList.find((x) => normalizeSectionName(x) === s) || s)
                          const merged = picked ? [picked, ...others].join(' / ') : others.join(' / ')
                          setFormData({ ...formData, section: merged })
                        }}
                        className="h-10 w-full rounded-xl border border-[#dce7df] bg-[#fafcfb] px-3 text-xs font-semibold text-[#10251c] focus:border-[#075b3d] focus:outline-none"
                      >
                        <option value="">-- Tanpa Section / Seluruh Dept --</option>
                        {getSectionsByDept(formData.dept).map((sec) => (
                          <option key={sec} value={sec}>{sec}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Multi-Section Selector (Satu Pintu: Otomatis sinkron dari Master Organisasi) */}
                  <div className="rounded-xl border border-[#dce7df] bg-[#f8faf9] p-3.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="block text-[11px] font-bold text-[#10251c]">
                        Cakupan Section / Bagian (Sesuai Master Organisasi)
                      </label>
                      <span className="text-[10px] text-[#62736b] font-medium">
                        Centang section yang dipegang
                      </span>
                    </div>

                    {getSectionsByDept(formData.dept).length === 0 ? (
                      <div className="p-3 rounded-lg border border-dashed border-white/10 text-center text-xs text-slate-400">
                        Belum ada section di Departemen {formData.dept}. Tambahkan di menu <b>Master Organisasi</b>.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 max-h-48 overflow-y-auto">
                        {getSectionsByDept(formData.dept).map((sec) => {
                          const secNorm = normalizeSectionName(sec)
                          const currentArr = parseSections(formData.section)
                          const isChecked = currentArr.includes(secNorm)
                          
                          const handleToggle = () => {
                            let newArr: string[]
                            if (isChecked) {
                              newArr = currentArr.filter((s) => s !== secNorm)
                            } else {
                              newArr = Array.from(new Set([...currentArr, secNorm]))
                            }
                            setFormData({
                              ...formData,
                              section: newArr.join(' / '),
                            })
                          }

                          return (
                            <div
                              key={sec}
                              onClick={handleToggle}
                              className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-xs select-none cursor-pointer transition shadow-2xs ${
                                isChecked
                                  ? 'border-[#a3e635] bg-[#a3e635]/15 text-[#bef264] font-bold ring-1 ring-[#a3e635]/30'
                                  : 'border-white/10 bg-black/20 text-slate-300 hover:border-[#a3e635]/40 hover:bg-white/5'
                              }`}
                            >
                              <div
                                className={`flex size-4 shrink-0 items-center justify-center rounded border transition ${
                                  isChecked
                                    ? 'border-[#a3e635] bg-[#a3e635] text-[#052e16]'
                                    : 'border-white/30 bg-black/30'
                                }`}
                              >
                                {isChecked && <Check size={12} strokeWidth={3.5} />}
                              </div>
                              <span className="truncate flex-1 font-semibold" title={sec}>{sec}</span>
                            </div>
                          )
                        })}
                      </div>
                    )}

                    {formData.section ? (
                      <p className="text-[11px] text-[#bef264] font-bold pt-1.5 flex items-center gap-1.5 flex-wrap">
                        <Check size={13} className="text-[#a3e635] shrink-0" />
                        Terpilih: <span className="font-mono text-white bg-black/30 px-2 py-0.5 rounded border border-white/10">{formData.section}</span>
                      </p>
                    ) : (
                      <p className="text-[10px] text-slate-400 italic pt-1">
                        (Belum ada section yang dipilih - akun mencakup seluruh departemen)
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Driver Link (if role === driver) */}
              {formData.role === 'driver' && (
                <div>
                  <label className="block text-[11px] font-bold text-[#10251c] mb-1">
                    Hubungkan ke Data Master Sopir
                  </label>
                  <select
                    value={formData.driverId}
                    onChange={(e) => setFormData({ ...formData, driverId: e.target.value })}
                    className="h-10 w-full rounded-xl border border-[#dce7df] bg-[#fafcfb] px-3 text-xs font-semibold text-[#10251c] focus:border-[#075b3d] focus:outline-none"
                  >
                    <option value="">-- Pilih Personil Sopir --</option>
                    {db.drivers.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({d.id} · {d.defaultPlate || 'Tanpa Mobil Default'})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Title / Jabatan */}
              <div>
                <label className="block text-[11px] font-bold text-[#10251c] mb-1">
                  Deskripsi Jabatan / Title
                </label>
                <input
                  type="text"
                  placeholder="misal: SPV Departemen Procurement, Driver Operasional Innova"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="h-10 w-full rounded-xl border border-[#dce7df] bg-[#fafcfb] px-3 text-xs text-[#10251c] focus:border-[#075b3d] focus:outline-none"
                />
              </div>

              {/* Pengaturan Jalur Persetujuan (HANYA MUNCUL DI REQUESTER & ADMIN LOBBY) */}
              {(formData.role === 'requester' || formData.role === 'admin_lobby') && (
                <div className="rounded-2xl border border-emerald-500/40 bg-[#062417] p-4.5 space-y-4 shadow-sm text-white">
                  <div className="flex items-center gap-2.5 border-b border-emerald-500/30 pb-3">
                    <div className="flex size-7 items-center justify-center rounded-lg bg-[#a3e635]/20 text-[#bef264]">
                      <ShieldCheck size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-[#bef264]">
                        Konfigurasi Approver Tiket (Persetujuan Khusus)
                      </h4>
                      <p className="text-[11px] text-[#a7f3d0]">
                        Tentukan secara spesifik akun approver yang akan memproses tiket pengajuan dari akun ini.
                      </p>
                    </div>
                  </div>

                  {/* Approver Tahap 1: Manager / SSPV */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-bold text-white">
                        Approver Tahap 1 (Manager / SSPV Departemen)
                      </label>
                      {formData.approver1_username ? (
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, approver1_username: '' })}
                          className="text-[10px] text-amber-300 hover:underline font-semibold"
                        >
                          Reset ke Otomatis
                        </button>
                      ) : (
                        <span className="text-[10px] text-[#a3e635] font-semibold bg-[#a3e635]/15 px-2 py-0.5 rounded">
                          Mode Otomatis
                        </span>
                      )}
                    </div>

                    {/* Quick Search Approver 1 */}
                    <div className="relative">
                      <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-300/70" />
                      <input
                        type="text"
                        placeholder="Cari nama / jabatan / departemen approver tahap 1..."
                        value={approver1Search}
                        onChange={(e) => setApprover1Search(e.target.value)}
                        className="h-8.5 w-full rounded-xl border border-emerald-500/30 bg-black/40 pl-8 pr-3 text-xs text-white placeholder:text-emerald-200/50 focus:border-[#a3e635] focus:outline-none"
                      />
                    </div>

                    {/* Scrollable Compact List Approver 1 */}
                    <div className="rounded-xl border border-emerald-500/30 bg-black/40 overflow-hidden">
                      <div className="max-h-40 overflow-y-auto divide-y divide-white/5 p-1 space-y-0.5">
                        {/* Option 1: Otomatis */}
                        <div
                          onClick={() => setFormData({ ...formData, approver1_username: '' })}
                          className={`flex items-center justify-between p-2 rounded-lg text-xs cursor-pointer transition select-none ${
                            !formData.approver1_username
                              ? 'bg-[#a3e635]/20 text-[#bef264] font-bold border border-[#a3e635]/40'
                              : 'text-white/80 hover:bg-white/10'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono font-bold">AUTO</span>
                            <span className="truncate">Otomatis (Sesuai Dept &amp; Section Pemohon)</span>
                          </div>
                          {!formData.approver1_username && <Check size={14} className="text-[#a3e635] shrink-0 ml-2" />}
                        </div>

                        {/* Filtered list of accounts */}
                        {accounts
                          .filter(
                            (a) =>
                              a.role === 'approver' ||
                              a.role === 'approver_manager' ||
                              (a.title && a.title.toLowerCase().includes('manager')) ||
                              (a.title && a.title.toLowerCase().includes('sspv'))
                          )
                          .filter((a) => {
                            if (!approver1Search.trim()) return true
                            const q = approver1Search.toLowerCase()
                            return (
                              a.name.toLowerCase().includes(q) ||
                              (a.title && a.title.toLowerCase().includes(q)) ||
                              (a.dept && a.dept.toLowerCase().includes(q)) ||
                              a.username.toLowerCase().includes(q)
                            )
                          })
                          .map((appr) => {
                            const isSelected = formData.approver1_username === appr.username
                            const isMgr = appr.role === 'approver_manager' || (appr.title && appr.title.toLowerCase().includes('manager'))
                            return (
                              <div
                                key={appr.username}
                                onClick={() => setFormData({ ...formData, approver1_username: appr.username })}
                                className={`flex items-center justify-between p-2 rounded-lg text-xs cursor-pointer transition select-none ${
                                  isSelected
                                    ? 'bg-[#a3e635]/20 text-[#bef264] font-bold border border-[#a3e635]/40'
                                    : 'text-white hover:bg-white/10'
                                }`}
                              >
                                <div className="min-w-0 flex-1 pr-2">
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-bold truncate text-white">{appr.name}</span>
                                    <span className={`text-[9px] px-1.5 py-0.2 rounded font-semibold shrink-0 ${
                                      isMgr ? 'bg-blue-500/30 text-blue-200 border border-blue-400/30' : 'bg-amber-500/30 text-amber-200 border border-amber-400/30'
                                    }`}>
                                      {isMgr ? 'Manager' : 'SSPV'}
                                    </span>
                                  </div>
                                  <p className="text-[10px] text-emerald-200/70 truncate mt-0.5">
                                    {appr.title || appr.role} · <span className="font-semibold text-white/90">{appr.dept || 'Umum'}</span>
                                  </p>
                                </div>
                                {isSelected && <Check size={14} className="text-[#a3e635] shrink-0" />}
                              </div>
                            )
                          })}
                      </div>
                    </div>
                  </div>

                  {/* Approver Tahap 2: SPV Kendaraan */}
                  <div className="space-y-2 pt-1 border-t border-emerald-500/20">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-bold text-white">
                        Approver Tahap 2 (SPV Kendaraan / Pool GA)
                      </label>
                      {formData.approver2_username ? (
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, approver2_username: '' })}
                          className="text-[10px] text-amber-300 hover:underline font-semibold"
                        >
                          Reset ke Default
                        </button>
                      ) : (
                        <span className="text-[10px] text-[#a3e635] font-semibold bg-[#a3e635]/15 px-2 py-0.5 rounded">
                          Default Pool GA
                        </span>
                      )}
                    </div>

                    {/* Quick Search Approver 2 */}
                    <div className="relative">
                      <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-300/70" />
                      <input
                        type="text"
                        placeholder="Cari akun SPV Kendaraan..."
                        value={approver2Search}
                        onChange={(e) => setApprover2Search(e.target.value)}
                        className="h-8.5 w-full rounded-xl border border-emerald-500/30 bg-black/40 pl-8 pr-3 text-xs text-white placeholder:text-emerald-200/50 focus:border-[#a3e635] focus:outline-none"
                      />
                    </div>

                    {/* Scrollable Compact List Approver 2 */}
                    <div className="rounded-xl border border-emerald-500/30 bg-black/40 overflow-hidden">
                      <div className="max-h-36 overflow-y-auto divide-y divide-white/5 p-1 space-y-0.5">
                        {/* Option Default */}
                        <div
                          onClick={() => setFormData({ ...formData, approver2_username: '' })}
                          className={`flex items-center justify-between p-2 rounded-lg text-xs cursor-pointer transition select-none ${
                            !formData.approver2_username
                              ? 'bg-[#a3e635]/20 text-[#bef264] font-bold border border-[#a3e635]/40'
                              : 'text-white/80 hover:bg-white/10'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono font-bold">DEFAULT</span>
                            <span className="truncate">Default Sistem (Hayu Prasetyo Utomo / SPV Kendaraan)</span>
                          </div>
                          {!formData.approver2_username && <Check size={14} className="text-[#a3e635] shrink-0 ml-2" />}
                        </div>

                        {accounts
                          .filter(
                            (a) =>
                              a.role === 'approver_pool' ||
                              a.username === 'hayu.p' ||
                              a.username === 'spv_pool' ||
                              (a.title && a.title.toLowerCase().includes('kendaraan'))
                          )
                          .filter((a) => {
                            if (!approver2Search.trim()) return true
                            const q = approver2Search.toLowerCase()
                            return a.name.toLowerCase().includes(q) || a.username.toLowerCase().includes(q)
                          })
                          .map((pool) => {
                            const isSelected = formData.approver2_username === pool.username
                            return (
                              <div
                                key={pool.username}
                                onClick={() => setFormData({ ...formData, approver2_username: pool.username })}
                                className={`flex items-center justify-between p-2 rounded-lg text-xs cursor-pointer transition select-none ${
                                  isSelected
                                    ? 'bg-[#a3e635]/20 text-[#bef264] font-bold border border-[#a3e635]/40'
                                    : 'text-white hover:bg-white/10'
                                }`}
                              >
                                <div className="min-w-0 flex-1 pr-2">
                                  <p className="font-bold truncate text-white">{pool.name}</p>
                                  <p className="text-[10px] text-emerald-200/70 truncate">
                                    {pool.title || 'SPV Kendaraan'} · <span className="font-mono">@{pool.username}</span>
                                  </p>
                                </div>
                                {isSelected && <Check size={14} className="text-[#a3e635] shrink-0" />}
                              </div>
                            )
                          })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-[#edf1ee]">
                <button
                  type="button"
                  onClick={() => {
                    setFormModalOpen(false)
                    setEditingAccount(null)
                  }}
                  className="rounded-xl border border-[#dce7df] px-4 py-2.5 text-xs font-semibold text-[#62736b] hover:bg-[#f4f7f5]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#075b3d] px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-[#075b3d]/20 hover:bg-[#064e34]"
                >
                  {editingAccount ? 'Simpan Perubahan' : 'Tambahkan Akun'}
                </button>
              </div>
            </form>
          </div>
        </ModalPortal>
      )}
    </div>
  )
}
