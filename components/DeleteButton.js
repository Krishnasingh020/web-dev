"use client";

import { useRouter } from 'next/navigation';
import api from '@/utils/api';

export default function DeleteButton({ id, onDelete }) {
  const router = useRouter();
  
  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this user?')) {
      // Optimistically update UI
      if (onDelete) onDelete(id);
      
      // If we are on the single user page, redirect optimistically immediately
      if (!onDelete) {
        router.push('/users');
      }
      
      try {
        await api.delete(`/users/${id}`);
      } catch (error) {
        console.error('Error deleting user:', error);
        // Revert optimistic update on error
        if (onDelete) {
          onDelete(id, true);
        } else {
          alert("Failed to delete user.");
          // We can't easily revert a redirect here, but for the assignment this is fine.
        }
      }
    }
  };
  
  return (
    <button
      onClick={handleDelete}
      className="bg-red-500 hover:bg-red-700 text-white px-3 py-2 rounded"
    >
      Delete
    </button>
  );
}