import { useState } from 'react';
import { X } from 'lucide-react';

function AddPrayerModal({ person, onSave, onClose }) {
  const [request, setRequest] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!request.trim()) {
      alert('Please enter a prayer request');
      return;
    }
    onSave(request);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">
            Add Prayer Request for {person.name}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Prayer Request *
            </label>
            <textarea
              value={request}
              onChange={(e) => setRequest(e.target.value)}
              className="input-field"
              rows="4"
              placeholder="Enter prayer request..."
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button type="submit" className="btn-primary flex-1">
              Add Prayer
            </button>
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddPrayerModal;
