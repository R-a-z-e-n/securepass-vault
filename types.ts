
export interface VaultItem {
  id: string;
  title: string;
  username: string;
  password?: string; // Decrypted password, optional
  encryptedPassword?: string; // Encrypted password, always present
  url: string;
  notes: string;
}

export interface User {
  email: string;
}
