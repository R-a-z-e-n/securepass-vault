
// This service uses the global CryptoJS object loaded from the CDN in index.html.
// We are using AES for symmetric encryption. It's a widely-used, strong encryption standard.
// The choice of CryptoJS is for simplicity in this MVP. In a production app,
// the Web Crypto API would be a more secure and performant choice as it's a native browser API.

declare const CryptoJS: any;

/**
 * Encrypts a plaintext string using a master password.
 * @param plaintext The string to encrypt.
 * @param masterPassword The password to use for encryption.
 * @returns The Base64-encoded ciphertext.
 */
export const encrypt = (plaintext: string, masterPassword: string): string => {
  if (!plaintext || !masterPassword) return '';
  const ciphertext = CryptoJS.AES.encrypt(plaintext, masterPassword).toString();
  return ciphertext;
};

/**
 * Decrypts a ciphertext string using a master password.
 * @param ciphertext The Base64-encoded string to decrypt.
 * @param masterPassword The password to use for decryption.
 * @returns The original plaintext string, or an empty string if decryption fails.
 */
export const decrypt = (ciphertext: string, masterPassword: string): string => {
  if (!ciphertext || !masterPassword) return '';
  try {
    const bytes = CryptoJS.AES.decrypt(ciphertext, masterPassword);
    const originalText = bytes.toString(CryptoJS.enc.Utf8);
    if (!originalText) {
      // This can happen if the master password is wrong
      console.error("Decryption resulted in empty string. Incorrect master password?");
      return '';
    }
    return originalText;
  } catch (error) {
    console.error("Decryption failed:", error);
    return '';
  }
};
