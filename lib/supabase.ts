import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://xgawweflyccbrmrqemik.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_gh-_Y_i8muo4-ETexWRWXQ_xBOZq4t_'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
