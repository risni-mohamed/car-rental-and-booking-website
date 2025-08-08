import React from "react";
import { motion } from "framer-motion";
import { Edit, Lock, Bell, Sliders } from "lucide-react";

const Settings = () => {
  return (
    <div className="space-y-8">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold text-gray-800"
      >
        Settings
      </motion.h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <SettingCard
          title="Profile Settings"
          icon={<Edit size={24} />}
          description="Update your profile information"
        />
        <SettingCard
          title="Security"
          icon={<Lock size={24} />}
          description="Manage your password and security settings"
        />
        <SettingCard
          title="Notifications"
          icon={<Bell size={24} />}
          description="Manage your notification preferences"
        />
        <SettingCard
          title="App Settings"
          icon={<Sliders size={24} />}
          description="Adjust app preferences and appearance"
        />
      </div>
    </div>
  );
};

const SettingCard = ({ title, icon, description }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition"
  >
    <div className="flex items-center gap-4">
      {icon}
      <div>
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="text-gray-500">{description}</p>
      </div>
    </div>
  </motion.div>
);

export default Settings;
