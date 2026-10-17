const { createClient } = require('@supabase/supabase-js')
const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '.env') })

const supabaseUrl = process.env.SUPABASE_URL?.trim()
const supabaseKey = process.env.SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing SUPABASE_URL or SUPABASE_ANON_KEY in .env')
  process.exit(1)
}

try {
  const url = new URL(supabaseUrl)
  if (!['http:', 'https:'].includes(url.protocol) || !url.hostname) {
    throw new Error('Invalid URL')
  }
} catch {
  console.error('❌ Invalid SUPABASE_URL. Use the Project URL from Supabase Settings → API (for example, https://<project-ref>.supabase.co).')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

async function initDB() {
  // Verify connection by fetching one row (table must already exist in Supabase)
  const { error } = await supabase.from('messages').select('id').limit(1)
  if (error) {
    console.error('❌ Supabase connection error:', error.message)
    console.error('   Make sure the "messages" table exists in your Supabase project.')
    process.exit(1)
  }
  console.log('✅ Supabase connected — messages table ready.')
}

module.exports = { supabase, initDB }
