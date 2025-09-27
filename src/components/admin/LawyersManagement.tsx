import { Plus, CreditCard as Edit, Trash2 } from 'lucide-react';

function LawyersManagement() {
  const lawyers = [
    {
      id: 1,
      photo: 'https://images.pexels.com/photos/5669602/pexels-photo-5669602.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      name: 'Sarah Sterling',
      title: 'Managing Partner',
      services: ['Litigation', 'Corporate Law', 'Real Estate']
    },
    {
      id: 2,
      photo: 'https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      name: 'Michael Chen',
      title: 'Senior Partner',
      services: ['Criminal Defense', 'Litigation', 'Family Law']
    },
    {
      id: 3,
      photo: 'https://images.pexels.com/photos/5669619/pexels-photo-5669619.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      name: 'Emily Rodriguez',
      title: 'Partner',
      services: ['Estate Planning', 'Corporate Law', 'Real Estate']
    },
    {
      id: 4,
      photo: 'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      name: 'David Thompson',
      title: 'Associate Partner',
      services: ['Family Law', 'Estate Planning', 'Litigation']
    }
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Manage Lawyers</h1>
        <button className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors flex items-center space-x-2 shadow-md">
          <Plus className="h-5 w-5" />
          <span className="font-semibold">Add New Lawyer</span>
        </button>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Photo
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Title
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Associated Services
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {lawyers.map((lawyer) => (
              <tr key={lawyer.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <img
                    src={lawyer.photo}
                    alt={lawyer.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-semibold text-gray-900">{lawyer.name}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-600">{lawyer.title}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-2">
                    {lawyer.services.map((service, idx) => (
                      <span
                        key={idx}
                        className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex space-x-2">
                    <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LawyersManagement;