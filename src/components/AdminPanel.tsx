import Sidebar from './admin/Sidebar';
import LawyersManagement from './admin/LawyersManagement';

function AdminPanel() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />
      <div className="flex-1 ml-64">
        <LawyersManagement />
      </div>
    </div>
  );
}

export default AdminPanel;