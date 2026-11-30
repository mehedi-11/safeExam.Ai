import api from '../api/axiosConfig';

export const NOTIF_EVENT = 'sexam-notifications-updated';

export async function fetchAdminNotifications() {
  try {
    const res = await api.get('/admin/notifications');
    return Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function markNotificationRead(id) {
  try {
    await api.patch(`/admin/notifications/${id}/read`);
    window.dispatchEvent(new Event(NOTIF_EVENT));
  } catch (err) {
    console.error(err);
  }
}

export async function markAllNotificationsRead() {
  try {
    await api.patch('/admin/notifications/read-all');
    window.dispatchEvent(new Event(NOTIF_EVENT));
  } catch (err) {
    console.error(err);
  }
}

export async function deleteNotification(id) {
  try {
    await api.delete(`/admin/notifications/${id}`);
    window.dispatchEvent(new Event(NOTIF_EVENT));
  } catch (err) {
    console.error(err);
  }
}

export async function clearReadNotifications() {
  try {
    await api.delete('/admin/notifications/clear-read');
    window.dispatchEvent(new Event(NOTIF_EVENT));
  } catch (err) {
    console.error(err);
  }
}
