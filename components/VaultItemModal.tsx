import React, { useState, useEffect } from 'react';
import { VaultItem } from '../types';
import Input from './common/Input';
import Button from './common/Button';

interface VaultItemModalProps {
  item: Partial<VaultItem> | null;
  onClose: () => void;
  onSave: (item: VaultItem) => void;
}

const VaultItemModal: React.FC<VaultItemModalProps> = ({ item, onClose, onSave }) => {
  const [formData, setFormData] = useState<Partial<VaultItem>>({
    title: '',
    username: '',
    password: '',
    url: '',
    notes: '',
  });

  useEffect(() => {
    if (item) {
      setFormData(item);
    }
  }, [item]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.username || !formData.password) {
        alert("Title, Username, and Password are required.");
        return;
    }
    onSave(formData as VaultItem);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-light-secondary dark:bg-dark-secondary rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-4 text-primary">{item?.id ? 'Edit Item' : 'Add New Item'}</h2>
            <div className="space-y-4">
              <Input label="Title" name="title" value={formData.title} onChange={handleChange} required />
              <Input label="Username / Email" name="username" value={formData.username} onChange={handleChange} required />
              <Input label="Password" name="password" type="password" value={formData.password} onChange={handleChange} required />
              <Input label="URL" name="url" type="url" value={formData.url} onChange={handleChange} />
              <div>
                <label htmlFor="notes" className="block mb-2 text-sm font-medium">Notes</label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-light-bg border border-light-border rounded-md text-light-text placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary dark:bg-dark-bg dark:border-dark-border dark:text-dark-text"
                ></textarea>
              </div>
            </div>
          </div>
          <div className="bg-light-bg dark:bg-dark-bg px-6 py-4 flex justify-end gap-4 rounded-b-lg">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              Save
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VaultItemModal;