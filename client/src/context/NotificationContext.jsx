import React, { createContext, useState, useEffect } from 'react';
import { notificationService } from '../services/notificationService';

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [permission, setPermission] = useState('default');

  useEffect(() => {
    checkNotificationPermission();
  }, []);

  const checkNotificationPermission = () => {
    if ('Notification' in window) {
      setPermission(Notification.permission);
    }
  };

  const requestPermission = async () => {
    if ('Notification' in window) {
      const result = await Notification.requestPermission();
      setPermission(result);
      return result;
    }
  };

  const addNotification = (notification) => {
    const id = Date.now();
    setNotifications([...notifications, { ...notification, id }]);
    
    setTimeout(() => {
      removeNotification(id);
    }, 5000);

    if (permission === 'granted') {
      notificationService.showBrowserNotification(notification.title, notification.message);
    }
  };

  const removeNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  return (
    <NotificationContext.Provider value={{
      notifications,
      permission,
      requestPermission,
      addNotification,
      removeNotification
    }}>
      {children}
    </NotificationContext.Provider>
  );
};