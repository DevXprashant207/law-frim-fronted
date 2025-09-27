import { Scale, BarChart3, MessageSquare, Users, Briefcase, FileText, Camera, LogOut } from 'lucide-react';

function Sidebar() {
  const menuItems = [
    { name: 'Dashboard', icon: BarChart3, active: false },
    { name: 'Enquiries', icon: MessageSquare, active: false },
    { name: 'Lawyers', icon: Users, active: true },
    { name: 'Services', icon: Briefcase, active: false },
    { name: 'Blog & News', icon: FileText, active: false },
    { name: 'Media Coverage', icon: Camera, active: false },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-gray-800 text-white">
      {/* Logo */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="bg-amber-600 p-2 rounded-lg">
            <Scale className="h-6 w-6 text-white" />
          </div>
          <div className="text-lg font-semibold">Sterling & Associates</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-6">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <li key={item.name}>
                <a
                  href="#"
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    item.active
                      ? 'bg-amber-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  <IconComponent className="h-5 w-5" />
                  <span className="font-medium">{item.name}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="absolute bottom-6 left-6 right-6">
        <a
          href="#"
          className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg transition-colors"
        >
          <LogOut className="h-5 w-5" />
          <span className="font-medium">Logout</span>
        </a>
      </div>
    </div>
  );
}

export default Sidebar;