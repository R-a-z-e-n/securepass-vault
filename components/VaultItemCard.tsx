import React, { useState } from 'react';
import { VaultItem } from '../types';
import useCopyToClipboard from '../hooks/useCopyToClipboard';
import Toast from './common/Toast';
import ClipboardIcon from './icons/ClipboardIcon';
import EyeIcon from './icons/EyeIcon';
import EyeSlashIcon from './icons/EyeSlashIcon';

interface VaultItemCardProps {
  item: VaultItem;
  onEdit: () => void;
  onDelete: () => void;
}

const ActionButton: React.FC<{ onClick: () => void; children: React.ReactNode; ariaLabel: string }> = ({ onClick, children, ariaLabel }) => (
  <button onClick={onClick} aria-label={ariaLabel} className="p-1 text-gray-400 hover:text-primary transition-colors">
    {children}
  </button>
);

const VaultItemCard: React.FC<VaultItemCardProps> = ({ item, onEdit, onDelete }) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isUsernameCopied, copyUsername] = useCopyToClipboard();
  const [isPasswordCopied, copyPassword] = useCopyToClipboard();

  return (
    <div className="p-4 bg-light-bg dark:bg-dark-bg rounded-md border border-light-border dark:border-dark-border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-semibold truncate">{item.title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{item.username}</p>
        <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline truncate block">{item.url}</a>
      </div>
      <div className="flex items-center gap-2 self-start sm:self-center">
        <ActionButton onClick={() => copyUsername(item.username)} ariaLabel="Copy username">
          <span className="text-xs font-semibold">USER</span>
          <ClipboardIcon className="w-5 h-5 inline-block ml-1" />
        </ActionButton>
        
        <ActionButton onClick={() => setIsPasswordVisible(!isPasswordVisible)} ariaLabel={isPasswordVisible ? "Hide password" : "Show password"}>
            {isPasswordVisible ? <EyeSlashIcon className="w-5 h-5"/> : <EyeIcon className="w-5 h-5"/>}
        </ActionButton>

        <ActionButton onClick={() => copyPassword(item.password || '')} ariaLabel="Copy password">
          <span className="text-xs font-semibold">PASS</span>
          <ClipboardIcon className="w-5 h-5 inline-block ml-1" />
        </ActionButton>
        
        <button onClick={onEdit} className="p-1 text-gray-400 hover:text-yellow-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" /><path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" /></svg>
        </button>
        <button onClick={onDelete} className="p-1 text-gray-400 hover:text-red-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
        </button>
      </div>

      {isPasswordVisible && (
        <div className="w-full sm:w-auto sm:absolute sm:right-0 sm:top-full sm:mt-2 bg-gray-50 dark:bg-gray-900 border border-primary p-2 rounded-md z-10 break-all">
          <p className="font-mono text-sm">{item.password}</p>
        </div>
      )}

      <Toast message="Username copied!" show={isUsernameCopied} />
      <Toast message="Password copied!" show={isPasswordCopied} />
    </div>
  );
};

export default VaultItemCard;