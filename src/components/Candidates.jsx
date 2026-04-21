import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

function Candidates() {
  const [candidates, setCandidates] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    CandidateNationalId: '',
    FirstName: '',
    LastName: '',
    Gender: 'Male',
    DOB: '',
    ExamDate: '',
    PhoneNumber: ''
  });

  useEffect(() => {
    loadCandidates();
  }, []);

  const loadCandidates = async () => {
    try {
      const response = await api.getCandidates();
      const data = response.data || response;
      setCandidates(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Full error:', err);
      alert(err.error || err.message || 'Failed to load candidates - check console');
    }
  };

  const handleSubmit = async () => {
    try {
      if (editing) {
        await api.updateCandidate(editing, formData);
      } else {
        await api.createCandidate(formData);
      }
      setShowModal(false);
      setEditing(null);
      setFormData({
        CandidateNationalId: '',
        FirstName: '',
        LastName: '',
        Gender: 'Male',
        DOB: '',
        ExamDate: '',
        PhoneNumber: ''
      });
      loadCandidates();
    } catch (err) {
      alert(err.error || 'Operation failed');
    }
  };

  const handleEdit = (candidate) => {
    setEditing(candidate.CandidateNationalId);
    setFormData({
      CandidateNationalId: candidate.CandidateNationalId,
      FirstName: candidate.FirstName,
      LastName: candidate.LastName,
      Gender: candidate.Gender,
      DOB: candidate.DOB && typeof candidate.DOB === 'string'
        ? candidate.DOB.split('T')[0]
        : '',
      ExamDate: candidate.ExamDate && typeof candidate.ExamDate === 'string'
        ? candidate.ExamDate.split('T')[0]
        : '',
      PhoneNumber: candidate.PhoneNumber
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this candidate?')) return;
    try {
      await api.deleteCandidate(id);
      loadCandidates();
    } catch (err) {
      alert('Delete failed');
    }
  };

  const formatDate = (dateValue) => {
    if (!dateValue) return '-';
    if (typeof dateValue !== 'string') return '-';
    return dateValue.split('T')[0];
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed"
      style={{
        backgroundImage: `url('/istockphoto-462551215-2048x2048.jpg')`
      }}
    >
      {/* Dark overlay for readability */}
      <div className="min-h-screen bg-black/40  p-6">
        <div className="max-w-7xl mx-auto space-y-4">

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="text-2xl font-bold text-white drop-shadow-lg">
              Manage Candidates
            </h2>
            <button
              onClick={() => { setEditing(null); setShowModal(true); }}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 shadow-lg backdrop-blur-sm"
            >
              + Add Candidate
            </button>
          </div>

          <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-175">
                <thead className="bg-gray-50/90">
                  <tr>
                    <th className="text-left p-3 text-sm">National ID</th>
                    <th className="text-left p-3 text-sm">Name</th>
                    <th className="text-left p-3 text-sm">Gender</th>
                    <th className="text-left p-3 text-sm">DOB</th>
                    <th className="text-left p-3 text-sm">Exam Date</th>
                    <th className="text-left p-3 text-sm">Phone</th>
                    <th className="text-right p-3 text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {candidates.map(c => (
                    <tr key={c.CandidateNationalId} className="border-t border-gray-100">
                      <td className="p-3 text-sm">{c.CandidateNationalId}</td>
                      <td className="p-3 text-sm">{c.FirstName} {c.LastName}</td>
                      <td className="p-3 text-sm">{c.Gender}</td>
                      <td className="p-3 text-sm">{formatDate(c.DOB)}</td>
                      <td className="p-3 text-sm">{formatDate(c.ExamDate)}</td>
                      <td className="p-3 text-sm">{c.PhoneNumber}</td>
                      <td className="p-3 text-right space-x-2">
                        <button onClick={() => handleEdit(c)} className="text-blue-600 text-sm hover:underline">Edit</button>
                        <button onClick={() => handleDelete(c.CandidateNationalId)} className="text-red-600 text-sm hover:underline">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {candidates.length === 0 && (
                <div className="p-8 text-center text-gray-500">
                  No candidates found. Click "Add Candidate" to create one.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal - stays outside the overlay so it appears on top */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
            <h3 className="text-lg font-bold mb-4">
              {editing ? 'Edit Candidate' : 'Add Candidate'}
            </h3>
            <div className="space-y-3">
              <input
                placeholder="National ID"
                value={formData.CandidateNationalId}
                onChange={(e) => setFormData({ ...formData, CandidateNationalId: e.target.value })}
                disabled={editing}
                className="w-full border p-2 rounded"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="First Name"
                  value={formData.FirstName}
                  onChange={(e) => setFormData({ ...formData, FirstName: e.target.value })}
                  className="w-full border p-2 rounded"
                />
                <input
                  placeholder="Last Name"
                  value={formData.LastName}
                  onChange={(e) => setFormData({ ...formData, LastName: e.target.value })}
                  className="w-full border p-2 rounded"
                />
              </div>
              <select
                value={formData.Gender}
                onChange={(e) => setFormData({ ...formData, Gender: e.target.value })}
                className="w-full border p-2 rounded"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500">Date of Birth</label>
                  <input
                    type="date"
                    value={formData.DOB}
                    onChange={(e) => setFormData({ ...formData, DOB: e.target.value })}
                    className="w-full border p-2 rounded"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500">Exam Date</label>
                  <input
                    type="date"
                    value={formData.ExamDate}
                    onChange={(e) => setFormData({ ...formData, ExamDate: e.target.value })}
                    className="w-full border p-2 rounded"
                  />
                </div>
              </div>
              <input
                placeholder="Phone Number"
                value={formData.PhoneNumber}
                onChange={(e) => setFormData({ ...formData, PhoneNumber: e.target.value })}
                className="w-full border p-2 rounded"
              />
              <div className="flex gap-3 mt-4">
                <button onClick={() => setShowModal(false)} className="flex-1 py-2 border rounded hover:bg-gray-50">Cancel</button>
                <button onClick={handleSubmit} className="flex-1 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                  {editing ? 'Update' : 'Save'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Candidates;