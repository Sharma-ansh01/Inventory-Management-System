import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, Users, Mail, Phone, MapPin, Loader } from 'lucide-react';
import { SellerModal } from '../components/SellerModal';
import { useSellers } from '../hooks/useSellers';

export function SellerManagement() {
  const { sellers, loading, error, addSeller, updateSeller, deleteSeller } = useSellers();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSeller, setEditingSeller] = useState(null);

  const filteredSellers = sellers.filter(seller =>
    seller.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    seller.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    seller.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddSeller = () => {
    setEditingSeller(null);
    setIsModalOpen(true);
  };

  const handleEditSeller = (seller) => {
    setEditingSeller(seller);
    setIsModalOpen(true);
  };

  const handleDeleteSeller = async (id) => {
    if (window.confirm('Are you sure you want to delete this seller?')) {
      await deleteSeller(id);
    }
  };

  const handleSaveSeller = async (sellerData) => {
    let result;
    if (editingSeller) {
      result = await updateSeller(editingSeller.id, sellerData);
    } else {
      result = await addSeller(sellerData);
    }

    if (result.success) {
      setIsModalOpen(false);
      setEditingSeller(null);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'inactive':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-96">
        <div className="flex items-center space-x-3">
          <Loader className="w-6 h-6 animate-spin text-blue-600" />
          <span className="text-gray-600 dark:text-gray-400">Loading sellers...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <p className="text-red-600 dark:text-red-400">Error loading sellers: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Seller Management</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Manage your vendors and supplier relationships</p>
      </div>

      {/* Controls */}
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search sellers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 w-full border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white transition-colors duration-200"
          />
        </div>

        <button
          onClick={handleAddSeller}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors duration-200 transform hover:scale-105"
        >
          <Plus className="w-5 h-5" />
          <span>Add Seller</span>
        </button>
      </div>

      {/* Sellers Grid */}
      {filteredSellers.length === 0 ? (
        <div className="text-center py-12">
          <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-600 dark:text-gray-400 mb-2">No sellers found</h3>
          <p className="text-gray-500 dark:text-gray-500">
            {sellers.length === 0 ? 'Get started by adding your first seller' : 'Try adjusting your search'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSellers.map((seller) => (
            <div key={seller.id} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-1 border border-gray-100 dark:border-gray-700">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-emerald-100 dark:bg-emerald-900/20 rounded-lg">
                  <Users className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEditSeller(seller)}
                    className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteSeller(seller.id)}
                    className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors duration-200"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h3 className="font-semibold text-gray-800 dark:text-white mb-1">{seller.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{seller.company}</p>

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">{seller.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">{seller.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">{seller.location}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className={`text-xs px-3 py-1 rounded-full font-medium ${getStatusColor(seller.status)}`}>
                  {seller.status.charAt(0).toUpperCase() + seller.status.slice(1)}
                </span>
                <span className="text-sm font-medium text-gray-800 dark:text-white">
                  Rating: {seller.rating}/5
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      <SellerModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingSeller(null);
        }}
        onSave={handleSaveSeller}
        seller={editingSeller}
      />
    </div>
  );
}