import { supabase } from '@/lib/supabase'
import type { Notification } from '@/types'

export async function listNotifications(userId: string) {
  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(50)
  return { data: (data as Notification[]) || [], error }
}

export async function markNotificationRead(id: string) {
  return supabase.from('notifications').update({ is_read: true }).eq('id', id)
}

export async function markAllNotificationsRead(userId: string) {
  return supabase.from('notifications').update({ is_read: true }).eq('user_id', userId).eq('is_read', false)
}

export async function createNotification(params: {
  userId: string
  type: Notification['type']
  title: string
  body?: string
  link?: string
  metadata?: Record<string, unknown>
}) {
  return supabase.from('notifications').insert({
    user_id: params.userId,
    type: params.type,
    title: params.title,
    body: params.body || null,
    link: params.link || null,
    metadata: params.metadata || {},
  })
}
