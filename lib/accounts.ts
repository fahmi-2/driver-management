export type Role = 'requester' | 'approver' | 'approver_manager' | 'approver_pool' | 'direktur' | 'admin' | 'admin_lobby' | 'driver' | 'security' | 'coupon'

// Golongan karyawan (1, 2, 3 → SSPV Section, 4 → Manager Departemen)
export type Golongan = 1 | 2 | 3 | 4
export const GOLONGAN_OPTIONS: Golongan[] = [1, 2, 3, 4]

export type OrgMatrixItem = {
  dept: string
  managerName: string
  managerEmail: string
  section: string
  sspvName: string
  sspvEmail: string
  adminNames: { name: string; email: string; username: string }[]
}

export type Account = {
  username: string
  password: string
  name: string
  email?: string
  role: Role
  dept?: string
  section?: string
  nik?: string
  driverId?: string // Relasi ke ID driver jika role === 'driver'
  title: string
  avatar?: string
  // Konfigurasi Approval Khusus (Hanya untuk Requester & Admin Lobby)
  approver1_username?: string // Akun Approver Tahap 1 (Manager / SSPV spesifik)
  approver2_username?: string // Akun Approver Tahap 2 (SPV Kendaraan spesifik)
}

// Master Matriks Struktur Organisasi PT. JAI (Dept, Section 1-per-1, Manager, SSPV, Admin/Requester)
export const ORG_MATRIX = [
  // 1. PGA
  {
    dept: 'PGA',
    managerName: 'CAHYO ADI NUGROHO',
    managerEmail: 'cahyo@jai.co.id',
    section: 'GAGS',
    sspvName: 'HAYU PRASETYO UTOMO',
    sspvEmail: 'hayu.p@jai.co.id',
    adminNames: [
      { name: 'DEWI PURNAMA S.', email: 'gags7@jai.co.id', username: 'dewi.p' },
      { name: 'RICHA FEBRIANI', email: 'gags4@jai.co.id', username: 'richa.f' },
    ],
  },
  {
    dept: 'PGA',
    managerName: 'CAHYO ADI NUGROHO',
    managerEmail: 'cahyo@jai.co.id',
    section: 'STATIONARY & UTILITY',
    sspvName: 'HAYU PRASETYO UTOMO',
    sspvEmail: 'hayu.p@jai.co.id',
    adminNames: [
      { name: 'DEWI PURNAMA S.', email: 'gags7@jai.co.id', username: 'dewi.p' },
      { name: 'RICHA FEBRIANI', email: 'gags4@jai.co.id', username: 'richa.f' },
    ],
  },
  {
    dept: 'PGA',
    managerName: 'CAHYO ADI NUGROHO',
    managerEmail: 'cahyo@jai.co.id',
    section: 'INTERPRETER',
    sspvName: 'HAYU PRASETYO UTOMO',
    sspvEmail: 'hayu.p@jai.co.id',
    adminNames: [
      { name: 'DEWI PURNAMA S.', email: 'gags7@jai.co.id', username: 'dewi.p' },
      { name: 'RICHA FEBRIANI', email: 'gags4@jai.co.id', username: 'richa.f' },
    ],
  },
  {
    dept: 'PGA',
    managerName: 'CAHYO ADI NUGROHO',
    managerEmail: 'cahyo@jai.co.id',
    section: 'HR / IR',
    sspvName: 'ARIE TRI HERTATI',
    sspvEmail: 'arie.t@jai.co.id',
    adminNames: [
      { name: 'RIZKY AMALIA', email: 'rizky.a@jai.co.id', username: 'rizky.a' },
      { name: 'DILLA NAVI', email: 'dilla.n@jai.co.id', username: 'dilla.n' },
    ],
  },
  {
    dept: 'PGA',
    managerName: 'EVIS METHAWAN',
    managerEmail: 'evis.m@jai.co.id',
    section: 'SHE',
    sspvName: 'AGUNG INDRAYANA',
    sspvEmail: 'agung.i@jai.co.id',
    adminNames: [
      { name: 'EKA ANGGRAENI', email: 'gags3@jai.co.id', username: 'eka.a' },
      { name: 'ANITA NUR KUMALA', email: 'gags6@jai.co.id', username: 'anita.k' },
    ],
  },
  {
    dept: 'PGA',
    managerName: 'EVIS METHAWAN',
    managerEmail: 'evis.m@jai.co.id',
    section: 'QSA',
    sspvName: 'AGUNG INDRAYANA',
    sspvEmail: 'agung.i@jai.co.id',
    adminNames: [
      { name: 'EKA ANGGRAENI', email: 'gags3@jai.co.id', username: 'eka.a' },
      { name: 'ANITA NUR KUMALA', email: 'gags6@jai.co.id', username: 'anita.k' },
    ],
  },
  {
    dept: 'PGA',
    managerName: 'EVIS METHAWAN',
    managerEmail: 'evis.m@jai.co.id',
    section: 'PURCHASE',
    sspvName: 'AGUNG INDRAYANA',
    sspvEmail: 'agung.i@jai.co.id',
    adminNames: [
      { name: 'EKA ANGGRAENI', email: 'gags3@jai.co.id', username: 'eka.a' },
      { name: 'ANITA NUR KUMALA', email: 'gags6@jai.co.id', username: 'anita.k' },
    ],
  },

  // 2. FATP-EXIM
  {
    dept: 'FATP-EXIM',
    managerName: 'DEDY HARIAWAN',
    managerEmail: 'dedy.h@jai.co.id',
    section: 'FATP & EXIM',
    sspvName: 'YULI FIKRIYAH',
    sspvEmail: 'yuli.f@jai.co.id',
    adminNames: [
      { name: 'WIJIATI', email: 'exim7@jai.co.id', username: 'wijiati' },
      { name: 'WAHYU MENTARI MAYA', email: 'fin.acc@jai.co.id', username: 'wahyu.m' },
    ],
  },

  // 3. QA
  {
    dept: 'QA',
    managerName: 'KHOLIQ IMAM WAHYUDI',
    managerEmail: 'kholiq@jai.co.id',
    section: 'QA',
    sspvName: 'TONI WIJAYA',
    sspvEmail: 'toni.w@jai.co.id',
    adminNames: [
      { name: 'TITA INDAH', email: 'qa1@jai.co.id', username: 'tita.i' },
      { name: 'FEBY', email: 'febbi.k@jai.co.id', username: 'feby' },
    ],
  },

  // 4. PRODUKSI
  {
    dept: 'PRODUKSI',
    managerName: 'ROBERTUS EDY P.',
    managerEmail: 'robertus.e@jai.co.id',
    section: 'PRODUKSI',
    sspvName: 'ENDANG SRININGSIH',
    sspvEmail: 'endang.s@jai.co.id',
    adminNames: [
      { name: 'NURWIYANTI', email: 'nurwiyanti@jai.co.id', username: 'nurwiyanti' },
      { name: 'NINIS', email: 'nisfiyah.a@jai.co.id', username: 'ninis' },
    ],
  },
  {
    dept: 'PRODUKSI',
    managerName: 'ROBERTUS EDY P.',
    managerEmail: 'robertus.e@jai.co.id',
    section: 'TRAINING',
    sspvName: 'WIWIN WINDARWATI',
    sspvEmail: 'wiwin.w@jai.co.id',
    adminNames: [
      { name: 'DWI ISMAYA', email: 'dwi.i@jai.co.id', username: 'dwi.i' },
      { name: 'SITI NURMUHLISA', email: 'sitinurmuhlisa@jai.co.id', username: 'siti.n' },
    ],
  },

  // 5. PPIC
  {
    dept: 'PPIC',
    managerName: 'DEDI KURNIAWAN PERBAWA',
    managerEmail: 'dedi.k@jai.co.id',
    section: 'PPC',
    sspvName: 'EVANINGSIH MUJIASTUTIK',
    sspvEmail: 'evaningsih@jai.co.id',
    adminNames: [
      { name: 'KETANG PUJI', email: 'ppc7@jai.co.id', username: 'ketang.p' },
    ],
  },
  {
    dept: 'PPIC',
    managerName: 'DEDI KURNIAWAN PERBAWA',
    managerEmail: 'dedi.k@jai.co.id',
    section: 'MPC',
    sspvName: 'EVANINGSIH MUJIASTUTIK',
    sspvEmail: 'evaningsih@jai.co.id',
    adminNames: [
      { name: 'AHMAD DAROJI', email: 'ic4@jai.co.id', username: 'ahmad.d' },
      { name: 'KARTIKA', email: 'kartika.m@jai.co.id', username: 'kartika' },
    ],
  },
  {
    dept: 'PPIC',
    managerName: 'DEDI KURNIAWAN PERBAWA',
    managerEmail: 'dedi.k@jai.co.id',
    section: 'WHS',
    sspvName: 'EVANINGSIH MUJIASTUTIK',
    sspvEmail: 'evaningsih@jai.co.id',
    adminNames: [
      { name: 'BUNGA TALENTA', email: 'bunga.p@jai.co.id', username: 'bunga.t' },
      { name: 'LINDA FURI', email: 'linda.f@jai.co.id', username: 'linda.f' },
    ],
  },

  // 6. PP - NYS
  {
    dept: 'PP - NYS',
    managerName: 'TEGUH WICAKSONO',
    managerEmail: 'teguh.w@jai.co.id',
    section: 'PP',
    sspvName: 'LITA DARMAWANTI',
    sspvEmail: 'lita.d@jai.co.id',
    adminNames: [
      { name: 'LAILA', email: 'lailatul.k@jai.co.id', username: 'laila' },
    ],
  },
  {
    dept: 'PP - NYS',
    managerName: 'TEGUH WICAKSONO',
    managerEmail: 'teguh.w@jai.co.id',
    section: 'NYS',
    sspvName: 'UMAR FAHRONI',
    sspvEmail: 'umar.f@jai.co.id',
    adminNames: [
      { name: 'ELLY', email: 'elly.s@jai.co.id', username: 'elly' },
    ],
  },
  {
    dept: 'PP - NYS',
    managerName: 'TEGUH WICAKSONO',
    managerEmail: 'teguh.w@jai.co.id',
    section: 'DE',
    sspvName: 'UMAR FAHRONI',
    sspvEmail: 'umar.f@jai.co.id',
    adminNames: [
      { name: 'FAJAR YULIANI', email: 'yuliani@jai.co.id', username: 'fajar.y' },
    ],
  },
  {
    dept: 'PP - NYS',
    managerName: 'TEGUH WICAKSONO',
    managerEmail: 'teguh.w@jai.co.id',
    section: 'IT & QC',
    sspvName: 'UMAR FAHRONI',
    sspvEmail: 'umar.f@jai.co.id',
    adminNames: [
      { name: 'ARVITA', email: 'it2.jai@jai.co.id', username: 'arvita' },
    ],
  },

  // 7. ME
  {
    dept: 'ME',
    managerName: 'RATNA ADI YUNIAR',
    managerEmail: 'adi.y@jai.co.id',
    section: 'PE',
    sspvName: 'DANNY HARLI',
    sspvEmail: 'danny.h@jai.co.id',
    adminNames: [
      { name: 'ELLY SUYANTI', email: 'engprod1@jai.co.id', username: 'elly.suyanti' },
    ],
  },
  {
    dept: 'ME',
    managerName: 'RATNA ADI YUNIAR',
    managerEmail: 'adi.y@jai.co.id',
    section: 'PD',
    sspvName: 'DANNY HARLI',
    sspvEmail: 'danny.h@jai.co.id',
    adminNames: [
      { name: 'JAZILA', email: 'engprocess1@jai.co.id', username: 'jazila' },
    ],
  },
  {
    dept: 'ME',
    managerName: 'RATNA ADI YUNIAR',
    managerEmail: 'adi.y@jai.co.id',
    section: 'STOCK CONTROL & SPARE PART CONTROL',
    sspvName: 'M. CHASAN BASRI',
    sspvEmail: 'm.chasan@jai.co.id',
    adminNames: [
      { name: 'SRI NURMAYANTI', email: 'sri.n@jai.co.id', username: 'sri.n' },
    ],
  },
  {
    dept: 'ME',
    managerName: 'RATNA ADI YUNIAR',
    managerEmail: 'adi.y@jai.co.id',
    section: 'MAINTENANCE',
    sspvName: 'M. CHASAN BASRI',
    sspvEmail: 'm.chasan@jai.co.id',
    adminNames: [
      { name: 'DEVI CAROLINA', email: 'mtc2@jai.co.id', username: 'devi.c' },
    ],
  },
]

// Daftar Departemen Unik Bawaan
export const DEPARTMENTS = Array.from(new Set(ORG_MATRIX.map((m) => m.dept)))

// Fungsi bantu mendapatkan daftar departemen dinamis (menggabungkan master data aktif)
export function getDynamicDepartments(): { id: string; name: string }[] {
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem('ff_master_depts_v1')
      if (raw) {
        const parsed: any[] = JSON.parse(raw)
        const active = parsed.filter((d) => !d.is_deleted)
        if (active.length > 0) return active.map((d) => ({ id: d.id, name: d.name }))
      }
    } catch {}
  }
  return DEPARTMENTS.map((d) => ({ id: `dept_${d.toLowerCase().replace(/[^a-z0-9]/g, '_')}`, name: d }))
}

// Fungsi normalisasi string section agar format spasi di sekitar slash konsisten ('HR/IR' -> 'HR / IR')
export function normalizeSectionName(str: string): string {
  if (!str) return ''
  return str.trim().replace(/\s*\/\s*/g, ' / ').replace(/\s+/g, ' ').toUpperCase()
}

// Helper: Parse sections string into normalized individual uppercase strings
// Menangani secara pintar section dengan slash bawaan (seperti 'HR / IR' atau 'PE / PD')
// agar pemisahan multi-pilihan (' / ') tidak memotong nama section menjadi kata terpisah!
export function parseSections(str?: string): string[] {
  if (!str) return []

  let s = str.trim()
  const tokenMap = new Map<string, string>()
  let tokenCounter = 0

  // Pola nama section resmi yang memiliki tanda garis miring internal
  const internalSlashPatterns = [
    /\bHR\s*\/\s*IR\b/gi,
    /\bPE\s*\/\s*PD\b/gi,
    /\bIT\s*&\s*QC\b/gi,
  ]

  for (const pat of internalSlashPatterns) {
    s = s.replace(pat, (matched) => {
      const token = `___SEC_TOKEN_${tokenCounter++}___`
      tokenMap.set(token, normalizeSectionName(matched))
      return token
    })
  }

  // Pecah berdasarkan pemisah ' / ' (spasi slash spasi) atau koma atau titik koma
  const rawParts = s.split(/\s+\/\s+|[,;]/)
  const result: string[] = []

  for (const part of rawParts) {
    let restored = part.trim()
    for (const [token, val] of tokenMap.entries()) {
      restored = restored.replace(new RegExp(token, 'g'), val)
    }
    const clean = normalizeSectionName(restored)
    if (clean) result.push(clean)
  }

  return Array.from(new Set(result))
}

// Helper: Check if an account's section matches a target section
export function matchesSection(accSection?: string, targetSection?: string): boolean {
  if (!accSection || !targetSection) return true
  const accList = parseSections(accSection)
  const targetNorm = normalizeSectionName(targetSection)
  return (
    accList.includes(targetNorm) ||
    accList.some((s) => targetNorm.includes(s) || s.includes(targetNorm))
  )
}

// Fungsi bantu mendapatkan daftar section per departemen (SATU PINTU: dinamis 1 per 1 dari master data / localStorage, fallback ke ORG_MATRIX)
export function getSectionsByDept(dept: string): string[] {
  if (!dept) return []
  if (typeof window !== 'undefined') {
    try {
      const rawDepts = window.localStorage.getItem('ff_master_depts_v1')
      const rawSecs = window.localStorage.getItem('ff_master_secs_v1')
      if (rawSecs) {
        const secs: any[] = JSON.parse(rawSecs)
        const depts: any[] = rawDepts ? JSON.parse(rawDepts) : []
        
        // Cari target departemen berdasarkan ID (misal '11' atau 'dept_produksi') atau nama ('PRODUKSI')
        const targetDept = depts.find(
          (d) =>
            (d.id && String(d.id).toLowerCase() === String(dept).toLowerCase()) ||
            (d.name && d.name.trim().toUpperCase() === dept.trim().toUpperCase())
        )

        const targetDeptId = targetDept ? String(targetDept.id) : String(dept)
        const targetDeptName = targetDept?.name ? targetDept.name.trim().toUpperCase() : dept.trim().toUpperCase()
        const targetSlug = `dept_${targetDeptName.toLowerCase().replace(/[^a-z0-9]/g, '_')}`

        // Ambil seluruh section aktif yang cocok dengan ID numeric, slug, nama dept, atau targetDept.id
        const matched = secs
          .filter(
            (s) =>
              s &&
              !s.is_deleted &&
              (
                String(s.department_id).toLowerCase() === targetDeptId.toLowerCase() ||
                String(s.department_id).toLowerCase() === targetSlug ||
                String(s.department_id).toUpperCase() === targetDeptName ||
                (targetDept && String(s.department_id) === String(targetDept.id))
              )
          )
          .map((s) => s.name?.trim())
          .filter(Boolean)

        if (matched.length > 0) {
          return Array.from(new Set(matched))
        }
      }
    } catch (err) {
      console.warn('Error reading master sections from localStorage:', err)
    }
  }

  // Fallback jika belum tersimpan di localStorage (mengambil dari matriks bawaan dan memecahnya satu per satu)
  const defaultSections: string[] = []
  ORG_MATRIX.filter((m) => m.dept.toUpperCase() === dept.trim().toUpperCase()).forEach((m) => {
    const parts = m.section.split(',').map((s) => s.trim()).filter(Boolean)
    parts.forEach((p) => {
      if (!defaultSections.includes(p)) defaultSections.push(p)
    })
  })

  return defaultSections
}

// Fungsi bantu mendapatkan data Manajer resmi berdasarkan Section & Dept
// Prioritas 1: Langsung ambil profil & email yang TERDAFTAR di database akun (termasuk hasil editan user)
export function getManagerBySection(dept: string, section?: string): { name: string; email: string } {
  const allAcc = getAllAccounts()
  const matchedMatrix = ORG_MATRIX.find(
    (m) => m.dept.toUpperCase() === dept.toUpperCase() && (!section || matchesSection(m.section, section))
  )
  const expectedManagerName = matchedMatrix?.managerName?.toUpperCase()

  // Prioritas 1: Cari akun terdaftar di database yang punya title/role Manager & section cocok
  const liveMgrBySection = allAcc.find(
    (a) =>
      a.dept?.toUpperCase() === dept.toUpperCase() &&
      (a.role === 'approver_manager' || (a.role === 'approver' && a.title && a.title.toLowerCase().includes('manager'))) &&
      (!section || matchesSection(a.section, section))
  )
  if (liveMgrBySection) {
    return {
      name: `${liveMgrBySection.name} (Manager)`,
      email: liveMgrBySection.email || '',
    }
  }

  // Prioritas 2: Cari akun terdaftar yang namanya cocok dengan manajer matriks (misal CAHYO ADI NUGROHO)
  if (expectedManagerName) {
    const accByName = allAcc.find(
      (a) =>
        (a.role === 'approver_manager' || a.role === 'approver' || a.role === 'admin' || a.role === 'approver_pool') &&
        (a.name.toUpperCase().includes(expectedManagerName) || expectedManagerName.includes(a.name.toUpperCase()))
    )
    if (accByName) {
      return {
        name: `${accByName.name} (Manager)`,
        email: accByName.email !== undefined && accByName.email !== null ? accByName.email : (matchedMatrix?.managerEmail || ''),
      }
    }
  }

  // Prioritas 3: Cari akun approver manapun di departemen ini yang role approver_manager atau title Manager
  const anyDeptManager = allAcc.find(
    (a) =>
      a.dept?.toUpperCase() === dept.toUpperCase() &&
      (a.role === 'approver_manager' || (a.role === 'approver' && a.title && a.title.toLowerCase().includes('manager')))
  )
  if (anyDeptManager) {
    return {
      name: `${anyDeptManager.name} (Manager)`,
      email: anyDeptManager.email || '',
    }
  }

  // Fallback terakhir: jika belum ada akun di database, gunakan data default ORG_MATRIX
  if (matchedMatrix && matchedMatrix.managerName) {
    return {
      name: `${matchedMatrix.managerName} (Manager)`,
      email: matchedMatrix.managerEmail || '',
    }
  }

  return {
    name: `Manager ${dept}`,
    email: '',
  }
}

// Fungsi bantu mendapatkan approver (Utama: Manajer, Opsi: SSPV) berdasarkan Section & Dept
export function getApproversBySection(dept: string, section?: string): { name: string; email: string; role: string }[] {
  const allAcc = getAllAccounts()
  const approvers: { name: string; email: string; role: string }[] = []
  const seen = new Set<string>()

  // 1. Manager: Ambil dari getManagerBySection (mengikuti akun database terupdate)
  const dynamicMgr = getManagerBySection(dept, section)
  if (dynamicMgr.name && !seen.has(dynamicMgr.name)) {
    seen.add(dynamicMgr.name)
    approvers.push({
      name: dynamicMgr.name,
      email: dynamicMgr.email,
      role: 'Manager',
    })
  }

  // 2. SSPV: Cek akun database langsung (role approver & title SSPV & section cocok)
  const liveSspvs = allAcc.filter(
    (a) =>
      a.dept?.toUpperCase() === dept.toUpperCase() &&
      (a.role === 'approver' || a.role === 'approver_pool') &&
      (!a.title || !a.title.toLowerCase().includes('manager')) &&
      (!section || matchesSection(a.section, section))
  )

  liveSspvs.forEach((a) => {
    const sspvNameLabel = `${a.name} (SSPV)`
    if (!seen.has(sspvNameLabel)) {
      seen.add(sspvNameLabel)
      approvers.push({
        name: sspvNameLabel,
        email: a.email || '',
        role: 'SSPV',
      })
    }
  })

  // 3. Fallback matriks organisasi jika belum ada akun database SSPV
  if (approvers.length <= 1) {
    const matching = ORG_MATRIX.filter(
      (m) => m.dept.toUpperCase() === dept.toUpperCase() && (!section || matchesSection(m.section, section))
    )
    matching.forEach((m) => {
      if (m.sspvName) {
        const sspvUpper = m.sspvName.toUpperCase()
        const liveSspvAcc = allAcc.find(
          (a) =>
            (a.role === 'approver' || a.role === 'approver_pool') &&
            (a.name.toUpperCase().includes(sspvUpper) || sspvUpper.includes(a.name.toUpperCase()))
        )
        const sspvEmail = liveSspvAcc?.email || m.sspvEmail
        const sspvNameLabel = `${m.sspvName} (SSPV)`
        if (!seen.has(sspvNameLabel)) {
          seen.add(sspvNameLabel)
          approvers.push({
            name: sspvNameLabel,
            email: sspvEmail,
            role: 'SSPV',
          })
        }
      }
    })
  }

  return approvers
}

// Mendapatkan SSPV berdasarkan Section & Dept (Prioritas: akun database → fallback matriks)
export function getSspvBySection(dept: string, section?: string): { name: string; email: string } {
  const allAcc = getAllAccounts()
  
  // Prioritas 1: Cari akun terdaftar di database yang punya title SSPV dan section cocok
  const liveSspvBySection = allAcc.find(
    (a) =>
      a.dept?.toUpperCase() === dept.toUpperCase() &&
      (a.role === 'approver' || a.role === 'approver_pool') &&
      a.title &&
      a.title.toLowerCase().includes('sspv') &&
      (!section || matchesSection(a.section, section))
  )
  if (liveSspvBySection) {
    return {
      name: `${liveSspvBySection.name} (SSPV)`,
      email: liveSspvBySection.email || '',
    }
  }

  // Prioritas 2: Cari akun approver non-manager apapun di departemen ini yang cocok sectionnya
  const liveSspvMatchSec = allAcc.find(
    (a) =>
      a.dept?.toUpperCase() === dept.toUpperCase() &&
      (a.role === 'approver' || a.role === 'approver_pool') &&
      (!a.title || !a.title.toLowerCase().includes('manager')) &&
      (!section || matchesSection(a.section, section))
  )
  if (liveSspvMatchSec) {
    return {
      name: `${liveSspvMatchSec.name} (SSPV)`,
      email: liveSspvMatchSec.email || '',
    }
  }

  // Prioritas 3: Cari dari matriks organisasi resmi
  const matching = ORG_MATRIX.filter(
    (m) => m.dept.toUpperCase() === dept.toUpperCase() && (!section || matchesSection(m.section, section))
  )

  for (const m of matching) {
    if (m.sspvName) {
      const sspvUpper = m.sspvName.toUpperCase()
      const liveSspvAcc = allAcc.find(
        (a) =>
          (a.role === 'approver' || a.role === 'approver_pool') &&
          (a.name.toUpperCase().includes(sspvUpper) || sspvUpper.includes(a.name.toUpperCase()))
      )
      return {
        name: `${m.sspvName} (SSPV)`,
        email: liveSspvAcc?.email || m.sspvEmail,
      }
    }
  }

  // Fallback 4: cari akun approver dengan title SSPV di departemen ini
  const fallbackSspv = allAcc.find(
    (a) =>
      a.dept?.toUpperCase() === dept.toUpperCase() &&
      (a.role === 'approver' || a.role === 'approver_pool') &&
      (!a.title || !a.title.toLowerCase().includes('manager'))
  )
  if (fallbackSspv) {
    return {
      name: `${fallbackSspv.name} (SSPV)`,
      email: fallbackSspv.email || '',
    }
  }

  return {
    name: `SSPV ${dept}`,
    email: '',
  }
}

/**
 * Routing Dinamis Approval Tahap 1 berdasarkan Golongan Karyawan & Akun Pemohon.
 * - Jika akun pemohon memiliki custom approver1_username (diset Super Admin), langsung gunakan akun tersebut!
 * - Golongan 1, 2, 3: Diarahkan ke SSPV (Section) dari departemen pemohon.
 * - Golongan 4: Langsung diarahkan ke Manager (Departemen), melewati SSPV.
 */
export function getApproverByGolongan(
  dept: string,
  section?: string,
  golongan?: Golongan | number,
  requesterUsername?: string
): { name: string; email: string; approverRole: 'SSPV' | 'Manager' } {
  // Cek konfigurasi spesifik dari Akun Requester / Admin Lobby
  if (requesterUsername) {
    const all = getAllAccounts()
    const reqAcc = all.find((a) => a.username.toLowerCase() === requesterUsername.toLowerCase())
    if (reqAcc?.approver1_username) {
      const targetAppr = all.find((a) => a.username.toLowerCase() === reqAcc.approver1_username?.toLowerCase())
      if (targetAppr) {
        const isMgr = targetAppr.role === 'approver_manager' || (targetAppr.title && targetAppr.title.toLowerCase().includes('manager'))
        const roleLabel: 'SSPV' | 'Manager' = isMgr ? 'Manager' : 'SSPV'
        return {
          name: `${targetAppr.name} (${roleLabel})`,
          email: targetAppr.email || '',
          approverRole: roleLabel,
        }
      }
    }
  }

  if (golongan === 4) {
    // Golongan 4 → langsung ke Manager Departemen
    const manager = getManagerBySection(dept, section)
    return {
      name: manager.name,
      email: manager.email,
      approverRole: 'Manager',
    }
  }

  // Golongan 1, 2, 3 → diarahkan ke SSPV Section
  const sspv = getSspvBySection(dept, section)
  return {
    name: sspv.name,
    email: sspv.email,
    approverRole: 'SSPV',
  }
}

/**
 * Mendapatkan Akun Approver Tahap 2 (SPV Kendaraan) untuk Requester tertentu
 */
export function getApproverPoolForRequester(requesterUsername?: string): { name: string; email: string; username?: string } {
  const all = getAllAccounts()
  if (requesterUsername) {
    const reqAcc = all.find((a) => a.username.toLowerCase() === requesterUsername.toLowerCase())
    if (reqAcc?.approver2_username) {
      const targetPool = all.find((a) => a.username.toLowerCase() === reqAcc.approver2_username?.toLowerCase())
      if (targetPool) {
        return {
          name: targetPool.name,
          email: targetPool.email || '',
          username: targetPool.username,
        }
      }
    }
  }

  // Fallback: cari akun approver_pool
  const defaultPool = all.find((a) => a.role === 'approver_pool' || a.username === 'hayu.p' || a.username === 'spv_pool')
  return {
    name: defaultPool?.name || 'HAYU PRASETYO UTOMO',
    email: defaultPool?.email || 'hayu.p@jai.co.id',
    username: defaultPool?.username || 'hayu.p',
  }
}

// Fallback DEPARTMENT_APPROVERS compatibility
export const DEPARTMENT_APPROVERS: Record<string, string[]> = ORG_MATRIX.reduce((acc, cur) => {
  if (!acc[cur.dept]) acc[cur.dept] = []
  const mgr = `${cur.managerName} (Manager)`
  const sspv = `${cur.sspvName} (SSPV)`
  if (!acc[cur.dept].includes(mgr)) acc[cur.dept].push(mgr)
  if (!acc[cur.dept].includes(sspv)) acc[cur.dept].push(sspv)
  return acc
}, {} as Record<string, string[]>)

// Master Akun Resmi Sistem PT. JAI (Semua Dept, Section, Manager, SSPV, Requester, Driver, Security, Kupon)
export const ACCOUNTS: Account[] = [
  // 1. Akun Admin Utama (Pool GA) & Admin Lobby
  {
    username: 'admin1',
    password: 'admin123',
    name: 'Admin Pool GA',
    email: 'admin.pool@jai.co.id',
    role: 'admin',
    dept: 'PGA',
    section: 'GAGS, STATIONARY & UTILITY, INTERPRETER',
    title: 'Admin Operasional Pool GA',
  },
  {
    username: 'admin_lobby',
    password: 'admin123',
    name: 'Admin Lobby Frontdesk',
    email: 'admin.lobby@jai.co.id',
    role: 'admin_lobby',
    dept: 'PGA',
    section: 'GAGS, STATIONARY & UTILITY, INTERPRETER',
    title: 'Admin Lobby Frontdesk',
  },

  // 2. Akun SPV Kendaraan (Approver Tahap 2 - Pool GA)
  {
    username: 'hayu.p',
    password: 'spv123',
    name: 'HAYU PRASETYO UTOMO',
    email: 'hayu.p@jai.co.id',
    role: 'approver_pool',
    dept: 'PGA',
    section: 'GAGS, STATIONARY & UTILITY, INTERPRETER',
    title: 'SPV Kendaraan & Pool GA',
  },

  // 3. Akun Para Manager (Approver Tahap 1)
  {
    username: 'cahyo.n',
    password: 'app123',
    name: 'CAHYO ADI NUGROHO',
    email: 'cahyo@jai.co.id',
    role: 'approver_manager',
    dept: 'PGA',
    title: 'Manager PGA',
  },
  {
    username: 'evis.m',
    password: 'app123',
    name: 'EVIS METHAWAN',
    email: 'evis.m@jai.co.id',
    role: 'approver_manager',
    dept: 'PGA',
    section: 'SHE, QSA, PURCHASE',
    title: 'Manager PGA (SHE, QSA, Purchase)',
  },
  {
    username: 'dedy.h',
    password: 'app123',
    name: 'DEDY HARIAWAN',
    email: 'dedy.h@jai.co.id',
    role: 'approver_manager',
    dept: 'FATP-EXIM',
    section: 'FATP & EXIM',
    title: 'Manager FATP-EXIM',
  },
  {
    username: 'kholiq.w',
    password: 'app123',
    name: 'KHOLIQ IMAM WAHYUDI',
    email: 'kholiq@jai.co.id',
    role: 'approver_manager',
    dept: 'QA',
    section: 'QA',
    title: 'Manager QA',
  },
  {
    username: 'robertus.e',
    password: 'app123',
    name: 'ROBERTUS EDY P.',
    email: 'robertus.e@jai.co.id',
    role: 'approver_manager',
    dept: 'PRODUKSI',
    title: 'Manager PRODUKSI',
  },
  {
    username: 'dedi.k',
    password: 'app123',
    name: 'DEDI KURNIAWAN PERBAWA',
    email: 'dedi.k@jai.co.id',
    role: 'approver_manager',
    dept: 'PPIC',
    title: 'Manager PPIC',
  },
  {
    username: 'teguh.w',
    password: 'app123',
    name: 'TEGUH WICAKSONO',
    email: 'teguh.w@jai.co.id',
    role: 'approver_manager',
    dept: 'PP - NYS',
    title: 'Manager PP - NYS',
  },
  {
    username: 'adi.y',
    password: 'app123',
    name: 'RATNA ADI YUNIAR',
    email: 'adi.y@jai.co.id',
    role: 'approver_manager',
    dept: 'ME',
    title: 'Manager ME',
  },

  // 4. Akun Para SSPV (Approver Tahap 1)
  {
    username: 'arie.t',
    password: 'app123',
    name: 'ARIE TRI HERTATI',
    email: 'arie.t@jai.co.id',
    role: 'approver',
    dept: 'PGA',
    section: 'HR / IR',
    title: 'SSPV HR / IR',
  },
  {
    username: 'agung.i',
    password: 'app123',
    name: 'AGUNG INDRAYANA',
    email: 'agung.i@jai.co.id',
    role: 'approver',
    dept: 'PGA',
    section: 'SHE, QSA, PURCHASE',
    title: 'SSPV SHE, QSA, PURCHASE',
  },
  {
    username: 'yuli.f',
    password: 'app123',
    name: 'YULI FIKRIYAH',
    email: 'yuli.f@jai.co.id',
    role: 'approver',
    dept: 'FATP-EXIM',
    section: 'FATP & EXIM',
    title: 'SSPV FATP & EXIM',
  },
  {
    username: 'toni.w',
    password: 'app123',
    name: 'TONI WIJAYA',
    email: 'toni.w@jai.co.id',
    role: 'approver',
    dept: 'QA',
    section: 'QA',
    title: 'SSPV QA',
  },
  {
    username: 'endang.s',
    password: 'app123',
    name: 'ENDANG SRININGSIH',
    email: 'endang.s@jai.co.id',
    role: 'approver',
    dept: 'PRODUKSI',
    section: 'PRODUKSI',
    title: 'SSPV PRODUKSI',
  },
  {
    username: 'wiwin.w',
    password: 'app123',
    name: 'WIWIN WINDARWATI',
    email: 'wiwin.w@jai.co.id',
    role: 'approver',
    dept: 'PRODUKSI',
    section: 'TRAINING',
    title: 'SSPV TRAINING',
  },
  {
    username: 'evaningsih.m',
    password: 'app123',
    name: 'EVANINGSIH MUJIASTUTIK',
    email: 'evaningsih@jai.co.id',
    role: 'approver',
    dept: 'PPIC',
    section: 'PPC / MPC / WHS',
    title: 'SSPV PPIC (PPC, MPC, WHS)',
  },
  {
    username: 'lita.d',
    password: 'app123',
    name: 'LITA DARMAWANTI',
    email: 'lita.d@jai.co.id',
    role: 'approver',
    dept: 'PP - NYS',
    section: 'PP',
    title: 'SSPV PP',
  },
  {
    username: 'umar.f',
    password: 'app123',
    name: 'UMAR FAHRONI',
    email: 'umar.f@jai.co.id',
    role: 'approver',
    dept: 'PP - NYS',
    section: 'NYS / DE / IT & QC',
    title: 'SSPV NYS, DE, IT & QC',
  },
  {
    username: 'danny.h',
    password: 'app123',
    name: 'DANNY HARLI',
    email: 'danny.h@jai.co.id',
    role: 'approver',
    dept: 'ME',
    section: 'PE / PD',
    title: 'SSPV PE & PD',
  },
  {
    username: 'm.chasan',
    password: 'app123',
    name: 'M. CHASAN BASRI',
    email: 'm.chasan@jai.co.id',
    role: 'approver',
    dept: 'ME',
    section: 'STOCK CONTROL & SPARE PART CONTROL / MAINTENANCE',
    title: 'SSPV Stock Control, Spare Part, Maintenance',
  },

  // 5. Akun Admin / Requester (Pemohon Sesuai Tabel Excel PT. JAI)
  // --- PGA ---
  {
    username: 'dewi.p',
    password: 'user123',
    name: 'DEWI PURNAMA S.',
    email: 'gags7@jai.co.id',
    role: 'requester',
    dept: 'PGA',
    section: 'GAGS, STATIONARY & UTILITY, INTERPRETER',
    nik: 'JAI-PGA-001',
    title: 'Admin GAGS, Stationary, Utility, Interpreter',
  },
  {
    username: 'richa.f',
    password: 'user123',
    name: 'RICHA FEBRIANI',
    email: 'gags4@jai.co.id',
    role: 'requester',
    dept: 'PGA',
    section: 'GAGS, STATIONARY & UTILITY, INTERPRETER',
    nik: 'JAI-PGA-002',
    title: 'Admin GAGS, Stationary, Utility, Interpreter',
  },
  {
    username: 'rizky.a',
    password: 'user123',
    name: 'RIZKY AMALIA',
    email: 'rizky.a@jai.co.id',
    role: 'requester',
    dept: 'PGA',
    section: 'HR / IR',
    nik: 'JAI-PGA-003',
    title: 'Admin HR / IR',
  },
  {
    username: 'dilla.n',
    password: 'user123',
    name: 'DILLA NAVI',
    email: 'dilla.n@jai.co.id',
    role: 'requester',
    dept: 'PGA',
    section: 'HR / IR',
    nik: 'JAI-PGA-004',
    title: 'Admin HR / IR',
  },
  {
    username: 'eka.a',
    password: 'user123',
    name: 'EKA ANGGRAENI',
    email: 'gags3@jai.co.id',
    role: 'requester',
    dept: 'PGA',
    section: 'SHE, QSA, PURCHASE',
    nik: 'JAI-PGA-005',
    title: 'Admin SHE, QSA, Purchase',
  },
  {
    username: 'anita.k',
    password: 'user123',
    name: 'ANITA NUR KUMALA',
    email: 'gags6@jai.co.id',
    role: 'requester',
    dept: 'PGA',
    section: 'SHE, QSA, PURCHASE',
    nik: 'JAI-PGA-006',
    title: 'Admin SHE, QSA, Purchase',
  },

  // --- FATP-EXIM ---
  {
    username: 'wijiati',
    password: 'user123',
    name: 'WIJIATI',
    email: 'exim7@jai.co.id',
    role: 'requester',
    dept: 'FATP-EXIM',
    section: 'FATP & EXIM',
    nik: 'JAI-EXIM-001',
    title: 'Admin Exim',
  },
  {
    username: 'wahyu.m',
    password: 'user123',
    name: 'WAHYU MENTARI MAYA',
    email: 'fin.acc@jai.co.id',
    role: 'requester',
    dept: 'FATP-EXIM',
    section: 'FATP & EXIM',
    nik: 'JAI-FIN-001',
    title: 'Admin Finance & Accounting',
  },

  // --- QA ---
  {
    username: 'tita.i',
    password: 'user123',
    name: 'TITA INDAH',
    email: 'qa1@jai.co.id',
    role: 'requester',
    dept: 'QA',
    section: 'QA',
    nik: 'JAI-QA-001',
    title: 'Admin QA',
  },
  {
    username: 'feby',
    password: 'user123',
    name: 'FEBY',
    email: 'febbi.k@jai.co.id',
    role: 'requester',
    dept: 'QA',
    section: 'QA',
    nik: 'JAI-QA-002',
    title: 'Admin QA',
  },

  // --- PRODUKSI ---
  {
    username: 'nurwiyanti',
    password: 'user123',
    name: 'NURWIYANTI',
    email: 'nurwiyanti@jai.co.id',
    role: 'requester',
    dept: 'PRODUKSI',
    section: 'PRODUKSI',
    nik: 'JAI-PRD-001',
    title: 'Admin Produksi',
  },
  {
    username: 'ninis',
    password: 'user123',
    name: 'NINIS',
    email: 'nisfiyah.a@jai.co.id',
    role: 'requester',
    dept: 'PRODUKSI',
    section: 'PRODUKSI',
    nik: 'JAI-PRD-002',
    title: 'Admin Produksi',
  },
  {
    username: 'dwi.i',
    password: 'user123',
    name: 'DWI ISMAYA',
    email: 'dwi.i@jai.co.id',
    role: 'requester',
    dept: 'PRODUKSI',
    section: 'TRAINING',
    nik: 'JAI-TRN-001',
    title: 'Admin Training',
  },
  {
    username: 'siti.n',
    password: 'user123',
    name: 'SITI NURMUHLISA',
    email: 'sitinurmuhlisa@jai.co.id',
    role: 'requester',
    dept: 'PRODUKSI',
    section: 'TRAINING',
    nik: 'JAI-TRN-002',
    title: 'Admin Training',
  },

  // --- PPIC ---
  {
    username: 'ketang.p',
    password: 'user123',
    name: 'KETANG PUJI',
    email: 'ppc7@jai.co.id',
    role: 'requester',
    dept: 'PPIC',
    section: 'PPC',
    nik: 'JAI-PPC-001',
    title: 'Admin PPC',
  },
  {
    username: 'ahmad.d',
    password: 'user123',
    name: 'AHMAD DAROJI',
    email: 'ic4@jai.co.id',
    role: 'requester',
    dept: 'PPIC',
    section: 'MPC',
    nik: 'JAI-MPC-001',
    title: 'Admin MPC',
  },
  {
    username: 'kartika',
    password: 'user123',
    name: 'KARTIKA',
    email: 'kartika.m@jai.co.id',
    role: 'requester',
    dept: 'PPIC',
    section: 'MPC',
    nik: 'JAI-MPC-002',
    title: 'Admin MPC',
  },
  {
    username: 'bunga.t',
    password: 'user123',
    name: 'BUNGA TALENTA',
    email: 'bunga.p@jai.co.id',
    role: 'requester',
    dept: 'PPIC',
    section: 'WHS',
    nik: 'JAI-WHS-001',
    title: 'Admin Warehouse (WHS)',
  },
  {
    username: 'linda.f',
    password: 'user123',
    name: 'LINDA FURI',
    email: 'linda.f@jai.co.id',
    role: 'requester',
    dept: 'PPIC',
    section: 'WHS',
    nik: 'JAI-WHS-002',
    title: 'Admin Warehouse (WHS)',
  },

  // --- PP - NYS ---
  {
    username: 'laila',
    password: 'user123',
    name: 'LAILA',
    email: 'lailatul.k@jai.co.id',
    role: 'requester',
    dept: 'PP - NYS',
    section: 'PP',
    nik: 'JAI-PP-001',
    title: 'Admin PP',
  },
  {
    username: 'elly',
    password: 'user123',
    name: 'ELLY',
    email: 'elly.s@jai.co.id',
    role: 'requester',
    dept: 'PP - NYS',
    section: 'NYS',
    nik: 'JAI-NYS-001',
    title: 'Admin NYS',
  },
  {
    username: 'fajar.y',
    password: 'user123',
    name: 'FAJAR YULIANI',
    email: 'yuliani@jai.co.id',
    role: 'requester',
    dept: 'PP - NYS',
    section: 'DE',
    nik: 'JAI-DE-001',
    title: 'Admin DE',
  },
  {
    username: 'arvita',
    password: 'user123',
    name: 'ARVITA',
    email: 'it2.jai@jai.co.id',
    role: 'requester',
    dept: 'PP - NYS',
    section: 'IT & QC',
    nik: 'JAI-IT-001',
    title: 'Admin IT & QC',
  },

  // --- ME ---
  {
    username: 'elly.suyanti',
    password: 'user123',
    name: 'ELLY SUYANTI',
    email: 'engprod1@jai.co.id',
    role: 'requester',
    dept: 'ME',
    section: 'PE',
    nik: 'JAI-ME-001',
    title: 'Admin PE',
  },
  {
    username: 'jazila',
    password: 'user123',
    name: 'JAZILA',
    email: 'engprocess1@jai.co.id',
    role: 'requester',
    dept: 'ME',
    section: 'PD',
    nik: 'JAI-ME-002',
    title: 'Admin PD',
  },
  {
    username: 'sri.n',
    password: 'user123',
    name: 'SRI NURMAYANTI',
    email: 'sri.n@jai.co.id',
    role: 'requester',
    dept: 'ME',
    section: 'STOCK CONTROL & SPARE PART CONTROL',
    nik: 'JAI-ME-003',
    title: 'Admin Stock & Spare Part Control',
  },
  {
    username: 'devi.c',
    password: 'user123',
    name: 'DEVI CAROLINA',
    email: 'mtc2@jai.co.id',
    role: 'requester',
    dept: 'ME',
    section: 'MAINTENANCE',
    nik: 'JAI-ME-004',
    title: 'Admin Maintenance',
  },

  // 6. Akun Expat (Requester VIP)
  { username: 'fujiyoshi', password: 'user123', name: 'FUJIYOSHI', role: 'requester', dept: 'PGA', title: 'Expat User' },
  { username: 'isoda', password: 'user123', name: 'ISODA', role: 'requester', dept: 'PGA', title: 'Expat User' },
  { username: 'kato', password: 'user123', name: 'KATO', role: 'requester', dept: 'PGA', title: 'Expat User' },
  { username: 'tateishi', password: 'user123', name: 'TATEISHI', role: 'requester', dept: 'PGA', title: 'Expat User' },

  // 7. Akun Driver Operasional (8 Driver Resmi PT. JAI)
  { username: 'taufik', password: 'drv123', name: 'TAUFIK', role: 'driver', driverId: 'DRV-001', title: 'Driver Innova Zenix W 1318 TI' },
  { username: 'ghofur', password: 'drv123', name: 'GHOFUR', role: 'driver', driverId: 'DRV-002', title: 'Driver Innova Reborn W 1156 QY' },
  { username: 'hendro', password: 'drv123', name: 'HENDRO', role: 'driver', driverId: 'DRV-003', title: 'Driver Innova Reborn W 1460 NE' },
  { username: 'thamrin', password: 'drv123', name: 'THAMRIN', role: 'driver', driverId: 'DRV-004', title: 'Driver Innova Zenix L 1005 DBU' },
  { username: 'sahari', password: 'drv123', name: 'SAHARI', role: 'driver', driverId: 'DRV-005', title: 'Driver Avanza W 1458 NE' },
  { username: 'ichsan', password: 'drv123', name: 'ICHSAN', role: 'driver', driverId: 'DRV-006', title: 'Driver Avanza L 1508 DBR' },
  { username: 'karyadi', password: 'drv123', name: 'KARYADI', role: 'driver', driverId: 'DRV-007', title: 'Driver Avanza L 1910 DAS' },
  { username: 'indra', password: 'drv123', name: 'INDRA', role: 'driver', driverId: 'DRV-008', title: 'Driver Avanza W 1459 NE' },

  // 8. Security, Kupon & Direktur
  { username: 'security', password: 'security123', name: 'Pak Slamet', role: 'security', title: 'Security Gerbang' },
  { username: 'kupon', password: 'kupon123', name: 'Siska Wulandari', role: 'coupon', title: 'Admin Kupon' },
  { username: 'direktur', password: 'dir123', name: 'Direktur PT. JAI', role: 'direktur', title: 'Direktur Operasional' },
]

export const ROLE_LABEL: Record<Role, string> = {
  requester: 'Requester (Pemohon)',
  approver: 'Approver SSPV (Tahap 1)',
  approver_manager: 'Approver Manager (Tahap 1)',
  approver_pool: 'Approver SPV Kendaraan (Tahap 2)',
  direktur: 'Direktur (Approver Manager)',
  admin: 'Super Admin (Pool GA)',
  admin_lobby: 'Admin Lobby Frontdesk',
  driver: 'Driver (Sopir)',
  security: 'Security Gerbang',
  coupon: 'Admin Kupon',
}

export function getDynamicRoleLabel(role: string): string {
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem('ff_master_roles_v1')
      if (raw) {
        const roles: any[] = JSON.parse(raw)
        const found = roles.find((r) => r.id === role)
        if (found && found.name) return found.name
      }
    } catch {}
  }
  return (ROLE_LABEL as any)[role] || role
}

const PROFILES_KEY = 'ff_custom_profiles'

export function getCustomProfiles(): Record<string, Partial<Account>> {
  if (typeof window === 'undefined') return {}
  try {
    const raw = window.localStorage.getItem(PROFILES_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export function saveUserProfile(username: string, updates: Partial<Account>) {
  if (typeof window === 'undefined') return
  try {
    const current = getCustomProfiles()
    current[username] = { ...current[username], ...updates }
    window.localStorage.setItem(PROFILES_KEY, JSON.stringify(current))
    // Trigger custom event so any listener updates state
    window.dispatchEvent(new Event('profile_updated'))

    // Sinkronkan ke database Supabase (kolom avatar_url & name)
    const all = getAllAccounts()
    const target = all.find((a) => a.username.toLowerCase() === username.toLowerCase())
    if (target) {
      const mergedAccount: Account = { ...target, ...updates }
      import('./sync').then(({ upsertAccountToSupabase }) => {
        upsertAccountToSupabase(mergedAccount).catch((e) =>
          console.warn('Sync profile to Supabase warning:', e)
        )
      })
    }
  } catch (err) {
    console.error('Failed to save profile', err)
  }
}

const ACCOUNTS_STORAGE_KEY = 'ff_all_accounts_v2'
const DELETED_ACCOUNTS_KEY = 'ff_deleted_accounts_v1'

export function getDeletedUsernames(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(DELETED_ACCOUNTS_KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

export function markAccountAsDeleted(username: string) {
  if (typeof window === 'undefined') return
  try {
    const clean = username.trim().toLowerCase()
    const deleted = getDeletedUsernames()
    if (!deleted.includes(clean)) {
      deleted.push(clean)
      window.localStorage.setItem(DELETED_ACCOUNTS_KEY, JSON.stringify(deleted))
    }
  } catch (err) {
    console.error('Failed to mark account as deleted', err)
  }
}

export function unmarkAccountAsDeleted(username: string) {
  if (typeof window === 'undefined') return
  try {
    const clean = username.trim().toLowerCase()
    const deleted = getDeletedUsernames().filter((u) => u !== clean)
    window.localStorage.setItem(DELETED_ACCOUNTS_KEY, JSON.stringify(deleted))
  } catch (err) {
    console.error('Failed to unmark account as deleted', err)
  }
}

export function resetToDefaultAccounts(): Account[] {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(DELETED_ACCOUNTS_KEY)
    window.localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(ACCOUNTS))
    window.dispatchEvent(new Event('accounts_updated'))
  }
  return ACCOUNTS
}

export function getAllAccounts(): Account[] {
  if (typeof window === 'undefined') return ACCOUNTS
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_STORAGE_KEY)
    const deletedUsernames = getDeletedUsernames()

    if (!raw) {
      // Inisialisasi awal dengan ACCOUNTS bawaan matriks resmi
      const initial = ACCOUNTS.filter((a) => !deletedUsernames.includes(a.username.toLowerCase()))
      window.localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(initial))
      return initial
    }

    let parsed = JSON.parse(raw) as Account[]

    // Filter keluar akun yang sudah dihapus/direname
    parsed = parsed.filter((a) => !deletedUsernames.includes(a.username.toLowerCase()))

    // Hanya injeksi akun admin sistem wajib jika belum ada dan tidak sengaja dihapus
    const essentialAdmins = ACCOUNTS.filter((a) => a.role === 'admin' || a.role === 'admin_lobby')
    let needsUpdate = false
    for (const defAcc of essentialAdmins) {
      if (
        !deletedUsernames.includes(defAcc.username.toLowerCase()) &&
        !parsed.some((p) => p.username.toLowerCase() === defAcc.username.toLowerCase())
      ) {
        parsed.unshift(defAcc)
        needsUpdate = true
      }
    }

    if (needsUpdate) {
      window.localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(parsed))
    }

    // Gabungkan dengan custom profiles jika ada
    const customs = getCustomProfiles()
    return parsed.map((acc) => {
      const custom = customs[acc.username]
      return custom ? { ...acc, ...custom } : acc
    })
  } catch {
    return ACCOUNTS
  }
}

export async function syncAccountsWithSupabase(): Promise<Account[]> {
  if (typeof window === 'undefined') return ACCOUNTS
  try {
    const { fetchAccountsFromSupabase } = await import('./sync')
    const remote = await fetchAccountsFromSupabase()
    const deletedUsernames = getDeletedUsernames()

    if (remote && remote.length > 0) {
      // Saring akun remote yang sudah tercatat dihapus/direname di client
      let merged = remote.filter((r) => !deletedUsernames.includes(r.username.toLowerCase()))

      // Pastikan akun admin utama tetap ada jika remote belum lengkap
      const essentialAdmins = ACCOUNTS.filter((a) => a.role === 'admin' || a.role === 'admin_lobby')
      for (const defAcc of essentialAdmins) {
        if (
          !deletedUsernames.includes(defAcc.username.toLowerCase()) &&
          !merged.some((m) => m.username.toLowerCase() === defAcc.username.toLowerCase())
        ) {
          merged.unshift(defAcc)
        }
      }

      window.localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(merged))
      window.dispatchEvent(new Event('accounts_updated'))
      return merged
    }
  } catch (err) {
    console.error('Failed to sync accounts from Supabase:', err)
  }
  return getAllAccounts()
}

export function saveAllAccounts(accounts: Account[]) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts))
    window.dispatchEvent(new Event('accounts_updated'))
  } catch (err) {
    console.error('Failed to save accounts', err)
  }
}

export function addAccount(newAcc: Account): { success: boolean; message?: string } {
  const cleanUsername = newAcc.username.trim().toLowerCase()
  unmarkAccountAsDeleted(cleanUsername)
  const current = getAllAccounts()
  if (current.some((a) => a.username.toLowerCase() === cleanUsername)) {
    return { success: false, message: 'Username sudah digunakan!' }
  }
  const fullAcc = { ...newAcc, username: cleanUsername }
  const updated = [...current, fullAcc]
  saveAllAccounts(updated)
  // Async sync ke Supabase
  import('./sync').then(({ upsertAccountToSupabase }) => upsertAccountToSupabase(fullAcc))
  return { success: true }
}

export function updateAccount(
  originalUsername: string,
  updates: Partial<Account>
): { success: boolean; message?: string } {
  const current = getAllAccounts()
  const origClean = originalUsername.trim().toLowerCase()
  const targetIdx = current.findIndex((a) => a.username.toLowerCase() === origClean)
  if (targetIdx === -1) {
    return { success: false, message: 'Akun tidak ditemukan!' }
  }

  const isRenaming = updates.username && updates.username.trim().toLowerCase() !== origClean
  let newClean = origClean

  // Jika username diubah, validasi dan hapus ID lama di Supabase agar tidak menjadi akun ganda!
  if (isRenaming) {
    newClean = updates.username!.trim().toLowerCase()
    if (current.some((a, idx) => idx !== targetIdx && a.username.toLowerCase() === newClean)) {
      return { success: false, message: 'Username baru sudah digunakan oleh akun lain!' }
    }
    updates.username = newClean
    unmarkAccountAsDeleted(newClean)

    // Update juga session jika akun yang sedang login diubah usernamenya
    const curSession = getSession()
    if (curSession && curSession.username.toLowerCase() === origClean) {
      setSession(newClean)
    }

    // Tandai username lama agar tidak dibangkitkan lagi dari default
    markAccountAsDeleted(origClean)

    // Hapus row username lama di Supabase secara fisik
    import('./sync').then(({ deleteAccountFromSupabase }) => {
      deleteAccountFromSupabase(origClean).catch((err) =>
        console.warn('Gagal menghapus username lama di Supabase:', err)
      )
    })
  }

  const updatedAcc = { ...current[targetIdx], ...updates, username: newClean }
  const updatedList = [...current]
  updatedList[targetIdx] = updatedAcc
  saveAllAccounts(updatedList)

  // Update custom profile storage jika ada
  const customs = getCustomProfiles()
  if (customs[origClean]) {
    const customData = { ...customs[origClean], ...updates, username: newClean }
    delete customs[origClean]
    customs[newClean] = customData
    window.localStorage.setItem(PROFILES_KEY, JSON.stringify(customs))
  } else if (updates.name) {
    customs[newClean] = { ...customs[newClean], name: updates.name }
    window.localStorage.setItem(PROFILES_KEY, JSON.stringify(customs))
  }

  // Async sync akun yang sudah diupdate ke Supabase
  import('./sync').then(({ upsertAccountToSupabase }) => upsertAccountToSupabase(updatedAcc))
  return { success: true }
}

export function deleteAccount(username: string): { success: boolean; message?: string } {
  const cleanUsername = username.trim().toLowerCase()
  // Admin utama & Admin lobby bawaan tidak boleh dihapus
  if (cleanUsername === 'admin' || cleanUsername === 'admin1' || cleanUsername === 'admin_lobby') {
    return { success: false, message: 'Akun Admin Sistem tidak boleh dihapus!' }
  }

  const curSession = getSession()
  if (curSession && curSession.username.toLowerCase() === cleanUsername) {
    return { success: false, message: 'Tidak dapat menghapus akun yang sedang Anda gunakan saat ini!' }
  }

  // Tandai sebagai terhapus agar getAllAccounts dan syncAccountsWithSupabase tidak membangkitkan kembali
  markAccountAsDeleted(cleanUsername)

  const current = getAllAccounts()
  const filtered = current.filter((a) => a.username.toLowerCase() !== cleanUsername)
  saveAllAccounts(filtered)

  // Bersihkan custom profiles jika ada
  const customs = getCustomProfiles()
  if (customs[cleanUsername]) {
    delete customs[cleanUsername]
    window.localStorage.setItem(PROFILES_KEY, JSON.stringify(customs))
  }

  // Async delete dari Supabase
  import('./sync').then(({ deleteAccountFromSupabase }) => deleteAccountFromSupabase(cleanUsername))
  return { success: true }
}

export function verifyAdminPassword(adminPasswordInput: string): boolean {
  const all = getAllAccounts()
  const adminAcc = all.find((a) => a.role === 'admin' && a.username.toLowerCase() === 'admin') || all.find((a) => a.role === 'admin')
  if (!adminAcc) return adminPasswordInput === 'admin123'
  return adminAcc.password === adminPasswordInput
}

export function findAccount(username: string, password: string) {
  const all = getAllAccounts()
  const base = all.find((a) => a.username === username.trim().toLowerCase() && a.password === password)
  if (!base) return null
  const customs = getCustomProfiles()
  const custom = customs[base.username]
  return custom ? { ...base, ...custom } : base
}

const KEY = 'ff_session'
const SESSION_TIME_KEY = 'ff_session_time'
// Sesi kedaluwarsa setelah 4 jam tidak aktif jika memilih remember, atau 1 jam jika sesi standar
const SESSION_MAX_AGE_MS = 4 * 60 * 60 * 1000

export function getSession(): Account | null {
  if (typeof window === 'undefined') return null

  // 1. Cek waktu login / aktivitas terakhir untuk mencegah session menggantung selamanya
  const storedTime = window.sessionStorage.getItem(SESSION_TIME_KEY) || window.localStorage.getItem(SESSION_TIME_KEY)
  if (storedTime) {
    const elapsed = Date.now() - parseInt(storedTime, 10)
    if (elapsed > SESSION_MAX_AGE_MS) {
      // Sesi kedaluwarsa, bersihkan dan minta user login ulang
      setSession(null)
      return null
    }
  }

  // Cek sessionStorage terlebih dahulu (per tab aktif agar mandiri per tab/jendela)
  // kemudian localStorage jika user mencentang 'Ingat Saya'
  const u = window.sessionStorage.getItem(KEY) || window.localStorage.getItem(KEY)
  if (!u) return null

  const all = getAllAccounts()
  const base = all.find((a) => a.username.toLowerCase() === u.toLowerCase())
  if (!base) {
    setSession(null)
    return null
  }

  // Refresh timestamp aktivitas sesi
  const now = Date.now().toString()
  if (window.sessionStorage.getItem(KEY)) {
    window.sessionStorage.setItem(SESSION_TIME_KEY, now)
  }
  if (window.localStorage.getItem(KEY)) {
    window.localStorage.setItem(SESSION_TIME_KEY, now)
  }

  const customs = getCustomProfiles()
  const custom = customs[base.username]
  return custom ? { ...base, ...custom } : base
}

export function setSession(username: string | null, remember: boolean = false) {
  if (typeof window === 'undefined') return
  if (username) {
    const now = Date.now().toString()
    // Simpan selalu di sessionStorage untuk tab saat ini
    window.sessionStorage.setItem(KEY, username)
    window.sessionStorage.setItem(SESSION_TIME_KEY, now)

    if (remember) {
      window.localStorage.setItem(KEY, username)
      window.localStorage.setItem(SESSION_TIME_KEY, now)
    } else {
      // Jika tidak dicentang remember, hapus dari localStorage agar device/browser lain tidak otomatis login
      window.localStorage.removeItem(KEY)
      window.localStorage.removeItem(SESSION_TIME_KEY)
    }
  } else {
    window.sessionStorage.removeItem(KEY)
    window.sessionStorage.removeItem(SESSION_TIME_KEY)
    window.localStorage.removeItem(KEY)
    window.localStorage.removeItem(SESSION_TIME_KEY)
  }
}
