"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import api from '../../../utils/api';
import DeleteButton from '../../../components/DeleteButton';
import Link from 'next/link';

export default function UserDetail() {
  const { id } = useParams();
  const router = useRouter();
  
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get(`/users/${id}`);
        setUser(response.data);
        setFormData({ name: response.data.name, email: response.data.email });
      } catch (error) {
        console.error('Error fetching user:', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchUser();
    }
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    
    // Store original user in case of failure
    const originalUser = { ...user };
    
    // Optimistic update
    const updatedUser = { ...user, name: formData.name, email: formData.email };
    setUser(updatedUser);
    setIsEditing(false);
    
    try {
      await api.put(`/users/${id}`, updatedUser);
    } catch (error) {
      console.error('Error updating user:', error);
      alert('Failed to update user. Changes have been reverted.');
      // Revert on failure
      setUser(originalUser);
      setFormData({ name: originalUser.name, email: originalUser.email });
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <div>User not found</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <div className="mb-4">
        <Link href="/users" className="text-blue-500 hover:underline">
          &larr; Back to Users
        </Link>
      </div>
      
      <h1 className="text-2xl font-bold mb-4">User Details</h1>
      
      <div className="border rounded-lg p-4 shadow-sm max-w-lg">
        {!isEditing ? (
          <>
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="text-gray-600">Email: {user.email}</p>
            {user.phone && <p className="text-gray-600">Phone: {user.phone}</p>}
            {user.website && <p className="text-gray-600">Website: {user.website}</p>}
            {user.company?.name && <p className="text-gray-600">Company: {user.company?.name}</p>}
            
            <div className="mt-4 flex space-x-2">
              <button 
                onClick={() => setIsEditing(true)} 
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
              >
                Update
              </button>
              <DeleteButton id={id} />
            </div>
          </>
        ) : (
          <form onSubmit={handleUpdate} className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-1">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2 border rounded"
                required
              />
            </div>
            <div className="flex space-x-2">
              <button 
                type="submit" 
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
              >
                Save Changes
              </button>
              <button 
                type="button" 
                onClick={() => {
                  setIsEditing(false);
                  setFormData({ name: user.name, email: user.email }); // Reset form
                }}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}