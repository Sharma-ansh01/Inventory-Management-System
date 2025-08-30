import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export function useSellers() {
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSellers = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('sellers')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setSellers(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addSeller = async (sellerData) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('sellers')
        .insert([{ ...sellerData, user_id: user.id }])
        .select()
        .single();

      if (error) throw error;
      setSellers(prev => [data, ...prev]);
      return { success: true, data };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  const updateSeller = async (id, sellerData) => {
    try {
      const { data, error } = await supabase
        .from('sellers')
        .update(sellerData)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      setSellers(prev => prev.map(s => s.id === id ? data : s));
      return { success: true, data };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  const deleteSeller = async (id) => {
    try {
      const { error } = await supabase
        .from('sellers')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setSellers(prev => prev.filter(s => s.id !== id));
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  useEffect(() => {
    fetchSellers();
  }, []);

  return {
    sellers,
    loading,
    error,
    addSeller,
    updateSeller,
    deleteSeller,
    refetch: fetchSellers
  };
}