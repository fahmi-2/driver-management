import { supabase } from './supabase'
import type { Trip, Vehicle, Driver, Passenger } from './store'
import type { Account } from './accounts'

// --- ACCOUNTS SYNC ---
export async function fetchAccountsFromSupabase(): Promise<Account[] | null> {
  try {
    const { data, error } = await supabase.from('accounts').select('*')
    if (error || !data) return null
    return data.map((row: any) => {
      // Map 'approver' kembali ke 'approver_manager' jika title akun mengandung Manager
      let appRole: any = row.role
      if (appRole === 'approver' && row.title && row.title.toLowerCase().includes('manager')) {
        appRole = 'approver_manager'
      }
      return {
        username: row.username,
        password: row.password_hash,
        name: row.name,
        email: row.email,
        role: appRole,
        dept: row.department_name,
        section: row.section_name,
        nik: row.nik,
        driverId: row.driver_id,
        title: row.title,
        avatar: row.avatar_url,
        approver1_username: row.approver1_username || undefined,
        approver2_username: row.approver2_username || undefined,
      }
    })
  } catch (err) {
    console.error('Error fetching accounts from Supabase:', err)
    return null
  }
}

export async function upsertAccountToSupabase(acc: Account): Promise<boolean> {
  try {
    // Supabase enum `user_role` memiliki nilai: 'requester', 'approver', 'approver_pool', 'admin', 'driver', 'security', 'coupon'
    // 'approver_manager' disimpan sebagai 'approver' di level Supabase database enum agar tidak melanggar enum constraint,
    // sedangkan title / jabatan tetap membedakannya sebagai Manager.
    const dbRole = acc.role === 'approver_manager' ? 'approver' : acc.role

    // Cari dept_id dari tabel departments jika ada
    let deptId: number | null = null
    if (acc.dept) {
      const { data: deptRow } = await supabase
        .from('departments')
        .select('id')
        .ilike('name', acc.dept.trim())
        .maybeSingle()
      if (deptRow?.id) {
        deptId = deptRow.id
      }
    }

    const { error } = await supabase.from('accounts').upsert({
      username: acc.username,
      password_hash: acc.password,
      name: acc.name,
      email: acc.email || null,
      nik: acc.nik || null,
      role: dbRole,
      dept_id: deptId,
      department_name: acc.dept || null,
      section_name: acc.section || null,
      driver_id: acc.driverId || null,
      title: acc.title,
      avatar_url: acc.avatar || null,
      approver1_username: acc.approver1_username || null,
      approver2_username: acc.approver2_username || null,
      updated_at: new Date().toISOString(),
    })
    if (error) {
      console.warn('Upsert account error:', error.message)
      return false
    }

    // Sinkronisasi tabel relasi account_sections (Many-to-Many) jika tabel tersedia
    try {
      if (acc.dept && acc.section) {
        // Ambil ID semua section yang cocok
        const { data: matchedSecs } = await supabase
          .from('sections')
          .select('id, name')
        
        if (matchedSecs && matchedSecs.length > 0) {
          const userSecUpper = acc.section.toUpperCase()
          const matchedIds = matchedSecs
            .filter((s: any) => userSecUpper.includes(s.name.toUpperCase()))
            .map((s: any) => s.id)

          // Bersihkan relasi lama user ini, lalu insert yang baru
          await supabase.from('account_sections').delete().eq('username', acc.username)
          if (matchedIds.length > 0) {
            await supabase.from('account_sections').insert(
              matchedIds.map((sid: number) => ({
                username: acc.username,
                section_id: sid,
              }))
            )
          }
        }
      }
    } catch (relErr) {
      console.warn('account_sections sync notice (optional):', relErr)
    }

    return true
  } catch (err) {
    console.error('Failed to upsert account to Supabase:', err)
    return false
  }
}

export async function deleteAccountFromSupabase(username: string): Promise<boolean> {
  try {
    const { error } = await supabase.from('accounts').delete().eq('username', username)
    return !error
  } catch (err) {
    console.error('Failed to delete account from Supabase:', err)
    return false
  }
}

// --- VEHICLES SYNC ---
export async function fetchVehiclesFromSupabase(): Promise<Vehicle[] | null> {
  try {
    const { data, error } = await supabase.from('vehicles').select('*')
    if (error) {
      console.error('Error fetching vehicles from Supabase:', error)
      return null
    }
    if (!data) return null
    return data.map((v: any) => ({
      plate: v.plate,
      type: v.type,
      capacity: v.capacity,
      status: v.status,
      category: v.category,
      dedicatedUser: v.dedicated_user,
      fuelEfficiency: v.fuel_efficiency !== undefined && v.fuel_efficiency !== null ? Number(v.fuel_efficiency) : undefined,
      fuelType: v.fuel_type || undefined,
    }))
  } catch (err) {
    console.error('Error fetching vehicles from Supabase:', err)
    return null
  }
}

export async function upsertVehicleToSupabase(v: Vehicle): Promise<{ success: boolean; error?: string }> {
  try {
    // Siapkan payload dasar yang dijamin ada di skema SQL
    const payload: any = {
      plate: v.plate,
      type: v.type,
      capacity: v.capacity || 7,
      status: v.status || 'Active',
      category: v.category || 'Mobil Operasional',
      dedicated_user: v.dedicatedUser || null,
      updated_at: new Date().toISOString(),
    }
    // Jika kolom baru didukung Supabase, kirimkan juga
    if (v.fuelEfficiency !== undefined) {
      payload.fuel_efficiency = v.fuelEfficiency
    }
    if (v.fuelType !== undefined) {
      payload.fuel_type = v.fuelType
    }

    const { error } = await supabase.from('vehicles').upsert(payload)
    if (error) {
      // Jika kolom fuel_efficiency/fuel_type belum ada di tabel Supabase PostgreSQL user, fallback simpan tanpa kolom tersebut
      if (error.message.includes('fuel_efficiency') || error.message.includes('fuel_type') || error.message.includes('column')) {
        const { error: fallbackErr } = await supabase.from('vehicles').upsert({
          plate: v.plate,
          type: v.type,
          capacity: v.capacity || 7,
          status: v.status || 'Active',
          category: v.category || 'Mobil Operasional',
          dedicated_user: v.dedicatedUser || null,
          updated_at: new Date().toISOString(),
        })
        if (fallbackErr) {
          console.error('Failed to upsert vehicle fallback to Supabase:', fallbackErr)
          return { success: false, error: fallbackErr.message }
        }
        return { success: true }
      }
      console.error('Failed to upsert vehicle to Supabase:', error)
      return { success: false, error: error.message }
    }
    return { success: true }
  } catch (err: any) {
    console.error('Failed to upsert vehicle to Supabase:', err)
    return { success: false, error: err?.message || 'Unknown error' }
  }
}

export async function deleteVehicleFromSupabase(plate: string): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await supabase.from('vehicles').delete().eq('plate', plate)
    if (error) {
      console.error('Failed to delete vehicle from Supabase:', error)
      return { success: false, error: error.message }
    }
    return { success: true }
  } catch (err: any) {
    console.error('Failed to delete vehicle from Supabase:', err)
    return { success: false, error: err?.message || 'Unknown error' }
  }
}

// --- DRIVERS SYNC ---
export async function fetchDriversFromSupabase(): Promise<Driver[] | null> {
  try {
    const { data, error } = await supabase.from('drivers').select('*')
    if (error || !data || data.length === 0) return null
    return data.map((d: any) => ({
      id: d.id,
      name: d.name,
      phone: d.phone,
      simType: d.sim_type,
      shift: d.shift,
      defaultPlate: d.default_plate,
      onLeave: d.on_leave,
    }))
  } catch (err) {
    console.error('Error fetching drivers from Supabase:', err)
    return null
  }
}

export async function upsertDriverToSupabase(d: Driver): Promise<boolean> {
  try {
    const { error } = await supabase.from('drivers').upsert({
      id: d.id,
      name: d.name,
      phone: d.phone || null,
      sim_type: d.simType || 'SIM A',
      shift: d.shift || null,
      default_plate: d.defaultPlate || null,
      on_leave: d.onLeave,
      updated_at: new Date().toISOString(),
    })
    return !error
  } catch (err) {
    console.error('Failed to upsert driver to Supabase:', err)
    return false
  }
}

export async function deleteDriverFromSupabase(id: string): Promise<boolean> {
  try {
    const { error } = await supabase.from('drivers').delete().eq('id', id)
    return !error
  } catch (err) {
    console.error('Failed to delete driver from Supabase:', err)
    return false
  }
}

// --- TRIPS SYNC ---
export async function fetchTripsFromSupabase(): Promise<Trip[] | null> {
  try {
    const { data, error } = await supabase
      .from('trips')
      .select('*, trip_passengers(*)')
      .order('created_at', { ascending: false })

    if (error || !data) return null

    return data.map((t: any) => {
      const passengers: Passenger[] = (t.trip_passengers || []).map((p: any) => ({
        name: p.name,
        nik: p.nik,
        dept: p.dept,
      }))

      let origin = 'PT. JAI'
      let delayReason: string | undefined = undefined
      let returnToOrigin = true
      let destinationsList: string[] = []

      let isEdited: boolean | undefined = undefined
      let editedAt: string | undefined = undefined

      if (t.destinations && typeof t.destinations === 'object' && !Array.isArray(t.destinations)) {
        origin = t.destinations.origin || t.origin || 'PT. JAI'
        delayReason = t.destinations.delayReason || t.delay_reason
        returnToOrigin = t.destinations.returnToOrigin !== false
        destinationsList = Array.isArray(t.destinations.stops) ? t.destinations.stops : [t.destination]
        isEdited = t.destinations.isEdited
        editedAt = t.destinations.editedAt
      } else if (Array.isArray(t.destinations)) {
        destinationsList = t.destinations
        origin = t.origin || 'PT. JAI'
        delayReason = t.delay_reason
      } else {
        destinationsList = t.destination ? [t.destination] : []
        origin = t.origin || 'PT. JAI'
        delayReason = t.delay_reason
      }

      return {
        id: t.id,
        date: t.date,
        category: t.category,
        purpose: t.purpose,
        guest: t.guest,
        requesterUser: t.requester_username,
        requesterName: t.requester_name,
        requesterNik: t.requester_nik,
        dept: t.department_name,
        section: t.section_name,
        origin,
        destination: t.destination,
        destinations: destinationsList,
        returnToOrigin,
        delayReason,
        isEdited: isEdited || (t.admin_note && t.admin_note.includes('[EDITED]')),
        editedAt,
        distance_km: t.distance_km != null ? Number(t.distance_km) : undefined,
        estimated_duration_minutes: t.estimated_duration_minutes != null ? Number(t.estimated_duration_minutes) : undefined,
        estDeparture: t.est_departure ? String(t.est_departure).slice(0, 5) : '08:00',
        estReturn: t.est_return ? String(t.est_return).slice(0, 5) : undefined,
        driverOnly: t.driver_only,
        isOtherVehicle: t.is_other_vehicle,
        otherVehicleName: t.other_vehicle_name,
        blockedDefaultPlate: t.blocked_default_plate,
        blockedReason: t.blocked_reason,
        plate: t.plate || (t.is_other_vehicle ? t.other_vehicle_name : undefined),
        driverId: t.driver_id,
        adminNote: t.admin_note,
        spvName: t.spv_name || `SPV ${t.department_name}`,
        spvEmail: t.spv_email || t.approver_email,
        approverEmail: t.approver_email || t.spv_email,
        spvAt: t.spv_at,
        spvNote: t.spv_note,
        poolSpvName: t.pool_spv_name,
        poolSpvAt: t.pool_spv_at,
        poolSpvNote: t.pool_spv_note,
        rejectReason: t.reject_reason,
        timeGo: t.time_go,
        securityGo: t.security_go,
        timeBack: t.time_back,
        securityBack: t.security_back,
        durationMin: t.duration_min,
        status: t.status,
        coupon: t.coupon,
        claimedAt: t.claimed_at,
        paidAt: t.paid_at,
        paidBy: t.paid_by,
        prNumber: t.pr_number,
        prCreatedAt: t.pr_created_at,
        prCreatedBy: t.pr_created_by,
        createdAt: t.created_at,
        passengers,
      }
    })
  } catch (err) {
    console.error('Error fetching trips from Supabase:', err)
    return null
  }
}

export type SyncResult = {
  success: boolean
  error?: string
  code?: string
  details?: string
  hint?: string
}

export async function upsertTripToSupabase(trip: Trip): Promise<SyncResult> {
  try {
    const validRequester = (!trip.requesterUser || trip.requesterUser === 'admin') ? 'admin1' : trip.requesterUser
    const plateValue = trip.isOtherVehicle ? null : (trip.plate || null)

    // security_go & security_back memiliki foreign key REFERENCES accounts(username).
    // Nilai seperti 'driver-app' atau string sistem bukan merupakan record username di tabel accounts,
    // sehingga harus dikonversi ke null agar tidak memicu error constraint 23503.
    const sanitizeSecurityUser = (val?: string | null) => {
      if (!val) return null
      const trimmed = val.trim()
      if (trimmed === 'driver-app' || trimmed === 'system' || trimmed === '') return null
      return trimmed
    }

    let securityGoVal = sanitizeSecurityUser(trip.securityGo)
    let securityBackVal = sanitizeSecurityUser(trip.securityBack)

    const payload = {
      id: trip.id,
      date: trip.date,
      category: trip.category,
      purpose: trip.purpose,
      guest: trip.guest,
      requester_username: validRequester,
      requester_name: trip.requesterName,
      requester_nik: trip.requesterNik || null,
      department_name: trip.dept,
      section_name: trip.section || null,
      destination: trip.destination,
      destinations: {
        origin: trip.origin || 'PT. JAI',
        stops: trip.destinations || (trip.destination ? [trip.destination] : []),
        delayReason: trip.delayReason || null,
        returnToOrigin: trip.returnToOrigin !== false,
        isEdited: !!trip.isEdited,
        editedAt: trip.editedAt || null,
        securityGoChannel: trip.securityGo || null,
        securityBackChannel: trip.securityBack || null,
      },
      distance_km: trip.distance_km != null ? trip.distance_km : null,
      estimated_duration_minutes: trip.estimated_duration_minutes != null ? trip.estimated_duration_minutes : null,
      est_departure: trip.estDeparture ? (trip.estDeparture.length === 5 ? `${trip.estDeparture}:00` : trip.estDeparture) : '08:00:00',
      est_return: trip.estReturn ? (trip.estReturn.length === 5 ? `${trip.estReturn}:00` : trip.estReturn) : null,
      driver_only: !!trip.driverOnly,
      is_other_vehicle: !!trip.isOtherVehicle,
      other_vehicle_name: trip.otherVehicleName || (trip.isOtherVehicle ? trip.plate : null),
      blocked_default_plate: trip.blockedDefaultPlate || null,
      blocked_reason: trip.blockedReason || null,
      plate: plateValue,
      driver_id: trip.driverId || null,
      admin_note: trip.adminNote || null,
      spv_name: trip.spvName || null,
      spv_email: trip.spvEmail || trip.approverEmail || null,
      approver_email: trip.approverEmail || trip.spvEmail || null,
      spv_at: trip.spvAt || null,
      spv_note: trip.spvNote || null,
      pool_spv_name: trip.poolSpvName || null,
      pool_spv_at: trip.poolSpvAt || null,
      pool_spv_note: trip.poolSpvNote || null,
      reject_reason: trip.rejectReason || null,
      time_go: trip.timeGo || null,
      security_go: securityGoVal,
      time_back: trip.timeBack || null,
      security_back: securityBackVal,
      duration_min: trip.durationMin || null,
      status: trip.status,
      coupon: trip.coupon || 'NONE',
      claimed_at: trip.claimedAt || null,
      paid_at: trip.paidAt || null,
      paid_by: trip.paidBy || null,
      pr_number: trip.prNumber || null,
      pr_created_at: trip.prCreatedAt || null,
      pr_created_by: trip.prCreatedBy || null,
      updated_at: new Date().toISOString(),
    }

    let { error } = await supabase.from('trips').upsert(payload)

    // Fallback otomatis jika masih terjadi FK violation pada security_go / security_back
    // (misalnya user security lokal belum terdaftar di database Supabase remote)
    if (
      error &&
      error.code === '23503' &&
      (error.message.includes('trips_security_go_fkey') ||
        error.message.includes('trips_security_back_fkey') ||
        error.details?.includes('security_go') ||
        error.details?.includes('security_back'))
    ) {
      console.warn('Foreign key violation pada security user, mencoba fallback dengan security_go & security_back = null...')
      const fallbackPayload = {
        ...payload,
        security_go: null,
        security_back: null,
      }
      const retryResult = await supabase.from('trips').upsert(fallbackPayload)
      error = retryResult.error
    }

    if (error) {
      console.error('Trip upsert error in Supabase:', {
        message: error.message,
        code: error.code,
        details: error.details,
        hint: error.hint,
      })

      let friendlyMsg = error.message
      if (error.message.includes('row-level security') || error.code === '42501') {
        friendlyMsg = `Supabase RLS Policy memblokir penyimpanan trip: "${error.message}". Silakan periksa atau jalankan query supabase_rls.sql di SQL Editor Supabase untuk mengizinkan role anon.`
      }

      return {
        success: false,
        error: friendlyMsg,
        code: error.code,
        details: error.details,
        hint: error.hint,
      }
    }

    // Upsert passengers jika ada
    if (trip.passengers && trip.passengers.length > 0) {
      // Hapus data penumpang lama trip ini lalu insert ulang
      const { error: delErr } = await supabase.from('trip_passengers').delete().eq('trip_id', trip.id)
      if (delErr) {
        console.warn('Trip passenger delete warning:', delErr)
      }
      const { error: insErr } = await supabase.from('trip_passengers').insert(
        trip.passengers.map((p) => ({
          trip_id: trip.id,
          name: p.name,
          nik: p.nik || null,
          dept: p.dept,
        }))
      )
      if (insErr) {
        console.error('Trip passenger insert error in Supabase:', insErr)
        return {
          success: false,
          error: `Trip tersimpan, namun data penumpang gagal disimpan: ${insErr.message}`,
          code: insErr.code,
        }
      }
    }

    return { success: true }
  } catch (err: any) {
    console.error('Failed to upsert trip to Supabase:', err)
    return {
      success: false,
      error: err?.message || 'Terjadi kesalahan saat menghubungi server Supabase.',
    }
  }
}

export async function deleteTripFromSupabase(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    // Hapus juga penumpang jika ada foreign key / relasi
    await supabase.from('trip_passengers').delete().eq('trip_id', id)
    const { error } = await supabase.from('trips').delete().eq('id', id)
    if (error) {
      console.error('Failed to delete trip from Supabase:', error)
      return { success: false, error: error.message }
    }
    return { success: true }
  } catch (err: any) {
    console.error('Failed to delete trip from Supabase:', err)
    return { success: false, error: err?.message || 'Unknown error' }
  }
}

