import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://zfebajjowhuenzmgockd.supabase.co' 
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpmZWJhampvd2h1ZW56bWdvY2tkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc5NDI0ODgsImV4cCI6MjA5MzUxODQ4OH0.FDBrZBkVLQg6N_ZkSTKnY0sUSxakEd1lFNxL5_THWT0'

const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
  const { data, error } = await supabase
    .from('estudiantes') 
    .select('*')          

  if (error) {
    console.log('Error:', error)
  } else {
    console.log('Datos:', data)
  }
}

obtenerEstudiantes()