export const notificationService = {
  requestPermission() {
    if ('Notification' in window) {
      return Notification.requestPermission();
    }
    return Promise.resolve('denied');
  },

  showBrowserNotification(title, body, options = {}) {
    if ('Notification' in window && Notification.permission === 'granted') {
      return new Notification(title, {
        body,
        icon: '/favicon.ico',
        badge: '/favicon.ico',
        ...options
      });
    }
  },

  scheduleNotification(title, body, time) {
    const delay = new Date(time).getTime() - Date.now();
    if (delay > 0) {
      setTimeout(() => {
        this.showBrowserNotification(title, body);
      }, delay);
    }
  }
};