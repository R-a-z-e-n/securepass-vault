import React, { useState, useContext, useMemo, useCallback } from 'react';
import { VaultItem } from '../types';
import PasswordGenerator from './PasswordGenerator';
import VaultItemCard from './VaultItemCard';
import VaultItemModal from './VaultItemModal';
import { AuthContext } from '../contexts/AuthContext';
import { encrypt, decrypt } from '../services/cryptoService';
import Input from './common/Input';
import Button from './common/Button';
import ThemeToggle from './ThemeToggle';

// Mock hook for vault data using localStorage
const useVault = (masterPassword: string) => {
  const [items, setItems] = useState<VaultItem[]>([]);

  React.useEffect(() => {
    if (!masterPassword) return;

    const encryptedData = localStorage.getItem('securepass_vault');
    if (encryptedData) {
      const decryptedItems = JSON.parse(encryptedData).map((item: VaultItem) => {
        // Only decrypt on demand, here we just load the encrypted data
        return { ...item, password: decrypt(item.encryptedPassword || '', masterPassword) };
      });
      setItems(decryptedItems);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [masterPassword]);

  const saveItems = (updatedItems: VaultItem[]) => {
    const encryptedItems = updatedItems.map(item => ({
      ...item,
      encryptedPassword: encrypt(item.password || '', masterPassword),
      password: undefined, // Don't store plaintext password
    }));
    localStorage.setItem('securepass_vault', JSON.stringify(encryptedItems));
    setItems(updatedItems);
  };

  const addItem = (item: Omit<VaultItem, 'id'>) => {
    const newItem = { ...item, id: new Date().toISOString() };
    saveItems([...items, newItem]);
  };

  const updateItem = (updatedItem: VaultItem) => {
    const updatedItems = items.map(item => item.id === updatedItem.id ? updatedItem : item);
    saveItems(updatedItems);
  };

  const deleteItem = (id: string) => {
    const updatedItems = items.filter(item => item.id !== id);
    saveItems(updatedItems);
  };

  return { items, addItem, updateItem, deleteItem };
};


const Vault: React.FC = () => {
  const { masterPassword, logout, user } = useContext(AuthContext);
  const { items, addItem, updateItem, deleteItem } = useVault(masterPassword);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<VaultItem | null>(null);

  const filteredItems = useMemo(() => {
    if (!searchQuery) return items;
    return items.filter(item =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.url.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [items, searchQuery]);
  
  const handleOpenModal = (item: VaultItem | null = null) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };
  
  const handlePasswordGenerated = useCallback((password: string) => {
      const newItem: Partial<VaultItem> = { password };
      setEditingItem(newItem as VaultItem);
      setIsModalOpen(true);
  }, []);

  const handleSaveItem = (item: VaultItem) => {
    if (editingItem && editingItem.id) {
      updateItem(item);
    } else {
      addItem(item);
    }
    setIsModalOpen(false);
    setEditingItem(null);
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
        <header className="flex justify-between items-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-primary">SecurePass Vault</h1>
            <div className="flex items-center gap-4">
                <span className="hidden sm:inline text-gray-500 dark:text-gray-400">{user?.email}</span>
                <ThemeToggle />
                <Button onClick={logout} variant="secondary">Logout</Button>
            </div>
        </header>
      
      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <PasswordGenerator onPasswordGenerated={handlePasswordGenerated} />
        </div>
        
        <div className="lg:col-span-2">
          <div className="p-6 bg-light-secondary dark:bg-dark-secondary rounded-lg shadow-lg">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
              <h2 className="text-2xl font-bold text-primary">Your Items ({items.length})</h2>
              <Button onClick={() => handleOpenModal()}>Add New Item</Button>
            </div>
            
            <Input 
              type="search" 
              placeholder="Search by title, username, or URL..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="mb-4"
            />
            
            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
              {filteredItems.length > 0 ? (
                filteredItems.map(item => (
                  <VaultItemCard 
                    key={item.id} 
                    item={item} 
                    onEdit={() => handleOpenModal(item)}
                    onDelete={() => deleteItem(item.id)}
                  />
                ))
              ) : (
                <p className="text-center text-gray-400 py-8">
                  {searchQuery ? "No items match your search." : "Your vault is empty. Add an item to get started."}
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
      
      {isModalOpen && (
        <VaultItemModal
          item={editingItem}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveItem}
        />
      )}
    </div>
  );
};

export default Vault;