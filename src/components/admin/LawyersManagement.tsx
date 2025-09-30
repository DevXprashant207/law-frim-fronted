import { useEffect, useState } from 'react';
import { Plus, CreditCard as Edit, Trash2 } from 'lucide-react';

const API = 'https://law-firm-backend-e082.onrender.com/api/admin/lawyers';

function getToken() {
  return localStorage.getItem('admin_jwt') || '';
}

export default function LawyersManagement() {
  const [lawyers, setLawyers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', title: '', photo: '', services: '' });
  const [editId, setEditId] = useState(null);

  // Fetch lawyers
  useEffect(() => {
    setLoading(true);
    fetch('https://law-firm-backend-e082.onrender.com/api/lawyers')
      .then(res => res.json())
      .then(data => {
        setLawyers(data.lawyers || []);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load lawyers.');
        setLoading(false);
      });
  }, [success]);

  // Handle add/edit form
  const handleFormChange = e => {
    const { name, value } = e.target;
    setFormData(f => ({ ...f, [name]: value }));
  };

  const handleAddLawyer = () => {
    setFormData({ name: '', title: '', photo: '', services: '' });
    setEditId(null);
    setShowForm(true);
  };

  const handleEditLawyer = lawyer => {
    setFormData({
      name: lawyer.name,
      title: lawyer.designation || lawyer.title,
      photo: lawyer.image || lawyer.photo,
      services: (lawyer.services || []).join(', ')
    });
    setEditId(lawyer._id);
    setShowForm(true);
  };

  const handleDeleteLawyer = async id => {
    if (!window.confirm('Are you sure you want to delete this lawyer?')) return;
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await fetch(`${API}/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${getToken()}` }
      });
      if (res.ok) {
        setSuccess('Lawyer deleted successfully.');
      } else {
        setError('Failed to delete lawyer.');
      }
    } catch {
      setError('Network error.');
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    const payload = {
      name: formData.name,
      designation: formData.title,
      image: formData.photo,
      services: formData.services.split(',').map(s => s.trim()).filter(Boolean)
    };
    try {
      let res;
      if (editId) {
        res = await fetch(`${API}/${editId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${getToken()}`
          },
          body: JSON.stringify(payload)
        });
      } else {
        res = await fetch(API, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${getToken()}`
          },
          body: JSON.stringify(payload)
        });
      }
      if (res.ok) {
        setSuccess(editId ? 'Lawyer updated successfully.' : 'Lawyer added successfully.');
        setShowForm(false);
      } else {
        setError('Failed to save lawyer.');
      }
    } catch {
      setError('Network error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Manage Lawyers</h1>
        <button onClick={handleAddLawyer} className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors flex items-center space-x-2 shadow-md">
          <Plus className="h-5 w-5" />
          <span className="font-semibold">Add New Lawyer</span>
        </button>
      </div>

      {/* Feedback */}
      {error && <div className="mb-4 text-red-600 text-center font-semibold animate-shake">{error}</div>}
      {success && <div className="mb-4 text-green-600 text-center font-semibold animate-fade-in">{success}</div>}

      {/* Add/Edit Form */}
      {showForm && (
        <form onSubmit={handleFormSubmit} className="bg-white p-6 rounded-xl shadow-lg mb-8 max-w-xl mx-auto animate-fade-in">
          <h2 className="text-xl font-bold mb-4">{editId ? 'Edit Lawyer' : 'Add New Lawyer'}</h2>
          <div className="mb-4">
            <label className="block mb-1 font-semibold">Name</label>
            <input name="name" value={formData.name} onChange={handleFormChange} required className="w-full border border-gray-300 rounded px-3 py-2" />
          </div>
          <div className="mb-4">
            <label className="block mb-1 font-semibold">Title</label>
            <input name="title" value={formData.title} onChange={handleFormChange} required className="w-full border border-gray-300 rounded px-3 py-2" />
          </div>
          <div className="mb-4">
            <label className="block mb-1 font-semibold">Photo URL</label>
            <input name="photo" value={formData.photo} onChange={handleFormChange} className="w-full border border-gray-300 rounded px-3 py-2" />
          </div>
          <div className="mb-4">
            <label className="block mb-1 font-semibold">Associated Services (comma separated)</label>
            <input name="services" value={formData.services} onChange={handleFormChange} className="w-full border border-gray-300 rounded px-3 py-2" />
          </div>
          <div className="flex space-x-2 mt-6">
            <button type="submit" className="bg-amber-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-amber-700 transition-all" disabled={loading}>
              {loading ? 'Saving...' : (editId ? 'Update Lawyer' : 'Add Lawyer')}
            </button>
            <button type="button" className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 transition-all" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Data Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {loading ? (
          <div className="py-12 flex justify-center items-center">
            <span className="loader w-8 h-8 border-4 border-amber-600 border-t-transparent rounded-full animate-spin"></span>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Photo</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Title</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Associated Services</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {lawyers.map((lawyer) => (
                <tr key={lawyer._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <img src={lawyer.image || lawyer.photo || '/default-lawyer.png'} alt={lawyer.name} className="h-12 w-12 rounded-full object-cover" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">{lawyer.name}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-600">{lawyer.designation || lawyer.title}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-2">
                      {(lawyer.services || []).map((service, idx) => (
                        <span key={idx} className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-medium">{service}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" onClick={() => handleEditLawyer(lawyer)}>
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" onClick={() => handleDeleteLawyer(lawyer._id)}>
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}