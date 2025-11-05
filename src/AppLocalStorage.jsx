import { useState, useEffect } from 'react';
import { Users, BarChart3, Calendar, Heart, Plus } from 'lucide-react';
import Dashboard from './components/Dashboard';
import PeopleList from './components/PeopleList';
import FollowUps from './components/FollowUps';
import PrayerRequests from './components/PrayerRequests';
import PersonModal from './components/PersonModal';
import Logo from './components/Logo';
import { loadPeople, savePeople, loadPrayerRequests, savePrayerRequests, loadFollowUps, saveFollowUps } from './utils/storage';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [people, setPeople] = useState([]);
  const [prayerRequests, setPrayerRequests] = useState([]);
  const [followUps, setFollowUps] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPerson, setEditingPerson] = useState(null);

  // Load data from localStorage on mount
  useEffect(() => {
    setPeople(loadPeople());
    setPrayerRequests(loadPrayerRequests());
    setFollowUps(loadFollowUps());
  }, []);

  // Save people to localStorage whenever it changes
  useEffect(() => {
    savePeople(people);
  }, [people]);

  // Save prayer requests to localStorage whenever it changes
  useEffect(() => {
    savePrayerRequests(prayerRequests);
  }, [prayerRequests]);

  // Save follow-ups to localStorage whenever it changes
  useEffect(() => {
    saveFollowUps(followUps);
  }, [followUps]);

  const handleAddPerson = () => {
    setEditingPerson(null);
    setIsModalOpen(true);
  };

  const handleEditPerson = (person) => {
    setEditingPerson(person);
    setIsModalOpen(true);
  };

  const handleSavePerson = (personData) => {
    if (editingPerson) {
      // Update existing person
      setPeople(people.map(p => p.id === editingPerson.id ? { ...personData, id: editingPerson.id } : p));
    } else {
      // Add new person
      const newPerson = {
        ...personData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      setPeople([...people, newPerson]);
    }
    setIsModalOpen(false);
    setEditingPerson(null);
  };

  const handleDeletePerson = (personId) => {
    if (window.confirm('Are you sure you want to delete this person?')) {
      setPeople(people.filter(p => p.id !== personId));
      // Also remove related prayer requests and follow-ups
      setPrayerRequests(prayerRequests.filter(pr => pr.personId !== personId));
      setFollowUps(followUps.filter(fu => fu.personId !== personId));
    }
  };

  const handleAddPrayerRequest = (personId, request) => {
    const newRequest = {
      id: Date.now().toString(),
      personId,
      request,
      createdAt: new Date().toISOString(),
      answered: false,
    };
    setPrayerRequests([...prayerRequests, newRequest]);
  };

  const handleTogglePrayerAnswered = (requestId) => {
    setPrayerRequests(prayerRequests.map(pr =>
      pr.id === requestId ? { ...pr, answered: !pr.answered } : pr
    ));
  };

  const handleDeletePrayerRequest = (requestId) => {
    setPrayerRequests(prayerRequests.filter(pr => pr.id !== requestId));
  };

  const handleAddFollowUp = (personId, followUpData) => {
    const newFollowUp = {
      id: Date.now().toString(),
      personId,
      ...followUpData,
      createdAt: new Date().toISOString(),
      completed: false,
    };
    setFollowUps([...followUps, newFollowUp]);
  };

  const handleToggleFollowUpComplete = (followUpId) => {
    setFollowUps(followUps.map(fu =>
      fu.id === followUpId ? { ...fu, completed: !fu.completed } : fu
    ));
  };

  const handleDeleteFollowUp = (followUpId) => {
    setFollowUps(followUps.filter(fu => fu.id !== followUpId));
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'people', label: 'People', icon: Users },
    { id: 'followups', label: 'Follow-ups', icon: Calendar },
    { id: 'prayers', label: 'Prayer Requests', icon: Heart },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <Logo className="w-10 h-10" variant="color" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">DiscipleTrack</h1>
                <p className="text-sm text-gray-600">Campus Ministry Dashboard</p>
              </div>
            </div>
            <button
              onClick={handleAddPerson}
              className="btn-primary"
            >
              <Plus className="w-5 h-5" />
              Add Person
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary-600 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <Dashboard
            people={people}
            prayerRequests={prayerRequests}
            followUps={followUps}
          />
        )}
        {activeTab === 'people' && (
          <PeopleList
            people={people}
            onEdit={handleEditPerson}
            onDelete={handleDeletePerson}
            onAddPrayerRequest={handleAddPrayerRequest}
            onAddFollowUp={handleAddFollowUp}
            prayerRequests={prayerRequests}
            followUps={followUps}
          />
        )}
        {activeTab === 'followups' && (
          <FollowUps
            followUps={followUps}
            people={people}
            onToggleComplete={handleToggleFollowUpComplete}
            onDelete={handleDeleteFollowUp}
          />
        )}
        {activeTab === 'prayers' && (
          <PrayerRequests
            prayerRequests={prayerRequests}
            people={people}
            onToggleAnswered={handleTogglePrayerAnswered}
            onDelete={handleDeletePrayerRequest}
          />
        )}
      </main>

      {/* Person Modal */}
      {isModalOpen && (
        <PersonModal
          person={editingPerson}
          onSave={handleSavePerson}
          onClose={() => {
            setIsModalOpen(false);
            setEditingPerson(null);
          }}
        />
      )}
    </div>
  );
}

export default App;
