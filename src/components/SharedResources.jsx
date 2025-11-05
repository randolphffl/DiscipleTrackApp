import { useState, useEffect } from 'react';
import { BookOpen, FileText, Link as LinkIcon, Download, ExternalLink } from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';

function SharedResources() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const categories = [
    { value: 'all', label: 'All Resources' },
    { value: 'discipleship', label: 'Discipleship' },
    { value: 'evangelism', label: 'Evangelism' },
    { value: 'bible-study', label: 'Bible Study' },
    { value: 'prayer', label: 'Prayer' },
    { value: 'leadership', label: 'Leadership' },
    { value: 'other', label: 'Other' }
  ];

  useEffect(() => {
    loadSharedResources();
  }, []);

  const loadSharedResources = async () => {
    try {
      const resourcesRef = collection(db, 'sharedResources');
      const snapshot = await getDocs(resourcesRef);
      const resourcesData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setResources(resourcesData);
      setLoading(false);
    } catch (error) {
      console.error('Error loading shared resources:', error);
      setLoading(false);
    }
  };

  const getResourceIcon = (type) => {
    const icons = {
      pdf: FileText,
      link: LinkIcon,
      document: BookOpen
    };
    return icons[type] || FileText;
  };

  const getCategoryLabel = (category) => {
    const cat = categories.find(c => c.value === category);
    return cat ? cat.label : category;
  };

  const getCategoryColor = (category) => {
    const colors = {
      discipleship: 'bg-blue-100 text-blue-800',
      evangelism: 'bg-green-100 text-green-800',
      'bible-study': 'bg-purple-100 text-purple-800',
      prayer: 'bg-pink-100 text-pink-800',
      leadership: 'bg-orange-100 text-orange-800',
      other: 'bg-gray-100 text-gray-800'
    };
    return colors[category] || colors.other;
  };

  // Filter resources
  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || resource.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Shared Resources</h2>
          <p className="text-gray-600 mt-1">Loading resources...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Shared Resources</h2>
        <p className="text-gray-600 mt-1">Discipleship materials and guides provided by ministry leaders</p>
      </div>

      {/* Search and Filter */}
      <div className="card">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Search Resources
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by title or description..."
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Filter by Category
            </label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="input-field"
            >
              {categories.map(cat => (
                <option key={cat.value} value={cat.value}>{cat.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Resources Grid */}
      {filteredResources.length === 0 ? (
        <div className="card text-center py-12">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {searchTerm || filterCategory !== 'all' 
              ? 'No resources match your search' 
              : 'No shared resources available yet'}
          </h3>
          <p className="text-gray-600">
            {searchTerm || filterCategory !== 'all'
              ? 'Try adjusting your search or filter'
              : 'Check back later for discipleship resources'}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredResources.map(resource => {
            const Icon = getResourceIcon(resource.type);
            return (
              <div key={resource.id} className="card hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-3 mb-3">
                  <div className="bg-primary-100 text-primary-600 p-2 rounded-lg flex-shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 mb-1">{resource.title}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full inline-block ${getCategoryColor(resource.category)}`}>
                      {getCategoryLabel(resource.category)}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                  {resource.description}
                </p>

                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full justify-center"
                >
                  {resource.type === 'pdf' ? (
                    <>
                      <Download className="w-4 h-4" />
                      Download PDF
                    </>
                  ) : (
                    <>
                      <ExternalLink className="w-4 h-4" />
                      Open Link
                    </>
                  )}
                </a>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default SharedResources;
