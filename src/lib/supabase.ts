import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Only create Supabase client if environment variables are provided
export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

// Check if Supabase is configured
export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey);

// Contact form interface
export interface ContactForm {
  id?: string;
  name: string;
  email: string;
  message: string;
  created_at?: string;
}

// Function to submit contact form
export async function submitContactForm(
  data: Omit<ContactForm, 'id' | 'created_at'>
) {
  // If Supabase is not configured, use fallback behavior
  if (!supabase || !isSupabaseConfigured) {
    console.log('📝 Contact form submission (Supabase not configured):', {
      name: data.name,
      email: data.email,
      message: data.message,
      timestamp: new Date().toISOString(),
    });

    // Simulate a delay like a real API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return {
      success: true,
      data: {
        id: 'demo-' + Date.now(),
        message:
          'Form submitted successfully (demo mode - Supabase not configured)',
      },
    };
  }

  try {
    const { data: result, error } = await supabase
      .from('contact_submissions')
      .insert([
        {
          name: data.name,
          email: data.email,
          message: data.message,
        },
      ])
      .select();

    if (error) {
      throw error;
    }

    return { success: true, data: result };
  } catch (error) {
    console.error('Error submitting contact form:', error);
    return { success: false, error };
  }
}
