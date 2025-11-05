import { useState } from 'react';
import { Edit2, Trash2, Phone, MessageCircle, Calendar, Heart, Search, Filter } from 'lucide-react';
import { getStatusColor, getStatusLabel, getTagColor, STATUSES } from '../utils/constants';
import AddFollowUpModal from './AddFollowUpModal';
import AddPrayerModal from './AddPrayerModal';

function PeopleList({ people, onEdit, onDelete, onAddPrayerRequest, onAddFollowUp, prayerRequests, followUps }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [showFollowUpModal, setShowFollowUpModal] = useState(false);
  const [showPrayerModal, setShowPrayerModal] = useState(false);

  const filteredPeople = people.filter(person => {
    const matchesSearch = person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         person.phone?.includes(searchTerm) ||
                         person.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || person.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddFollowUp = (person) => {
    setSelectedPerson(person);
    setShowFollowUpModal(true);
  };

  const handleAddPrayer = (person) => {
    setSelectedPerson(person);
    setShowPrayerModal(true);
  };

  const getPersonStats = (personId) => {
    const prayers = prayerRequests.filter(pr => pr.personId === personId);
    const upcomingFollowUps = followUps.filter(fu => 
      fu.personId === personId && !fu.completed && new Date(fu.date) >= new Date()
    );
    return { prayers: prayers.length, upcomingFollowUps: upcomingFollowUps.length };
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, phone, or tags..."
              className="input-field pl-10"
            />
          </div>
          <div className="sm:w-64">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field"
            >
              <option value="all">All Statuses</option>
              {STATUSES.map(status => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* People Count */}
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-900">
          {filteredPeople.length} {filteredPeople.length === 1 ? 'Person' : 'People'}
        </h2>
      </div>

      {/* People Grid */}
      {filteredPeople.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500">No people found. Add someone to get started!</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredPeople.map((person) => {
            const stats = getPersonStats(person.id);
            return (
              <div key={person.id} className="card hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">{person.name}</h3>
                    {person.phone && (
                      <div className="flex items-center gap-1 text-sm text-gray-600 mt-1">
                        <Phone className="w-4 h-4" />
                        {person.phone}
                      </div>
                    )}
                  </div>
                  <div className="flex gap-1">
                    <button
                      onClick={() => onEdit(person)}
                      className="p-2 text-gray-400 hover:text-primary-600 transition-colors"
                      title="Edit"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(person.id)}
                      className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="mb-3">
                  <span className={`badge ${getStatusColor(person.status)}`}>
                    {getStatusLabel(person.status)}
                  </span>
                </div>

                {/* Tags */}
                {person.tags && person.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {person.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`badge ${getTagColor(tag)}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Notes Preview */}
                {person.notes && (
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {person.notes}
                  </p>
                )}

                {/* Stats */}
                <div className="flex gap-4 text-sm text-gray-600 mb-3">
                  <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    <span>{stats.prayers} prayers</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{stats.upcomingFollowUps} follow-ups</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-3 border-t border-gray-200">
                  <button
                    onClick={() => handleAddFollowUp(person)}
                    className="flex-1 text-sm btn-secondary justify-center"
                  >
                    <Calendar className="w-4 h-4" />
                    Follow-up
                  </button>
                  <button
                    onClick={() => handleAddPrayer(person)}
                    className="flex-1 text-sm btn-secondary justify-center"
                  >
                    <Heart className="w-4 h-4" />
                    Prayer
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modals */}
      {showFollowUpModal && selectedPerson && (
        <AddFollowUpModal
          person={selectedPerson}
          onSave={(followUpData) => {
            onAddFollowUp(selectedPerson.id, followUpData);
            setShowFollowUpModal(false);
            setSelectedPerson(null);
          }}
          onClose={() => {
            setShowFollowUpModal(false);
            setSelectedPerson(null);
          }}
        />
      )}

      {showPrayerModal && selectedPerson && (
        <AddPrayerModal
          person={selectedPerson}
          onSave={(request) => {
            onAddPrayerRequest(selectedPerson.id, request);
            setShowPrayerModal(false);
            setSelectedPerson(null);
          }}
          onClose={() => {
            setShowPrayerModal(false);
            setSelectedPerson(null);
          }}
        />
      )}
    </div>
  );
}

export default PeopleList;
