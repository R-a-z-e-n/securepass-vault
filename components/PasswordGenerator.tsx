import React, { useState, useCallback, useEffect } from 'react';
import { CHARSETS } from '../constants';
import Slider from './common/Slider';
import Checkbox from './common/Checkbox';
import Button from './common/Button';
import useCopyToClipboard from '../hooks/useCopyToClipboard';
import Toast from './common/Toast';
import ClipboardIcon from './icons/ClipboardIcon';
import PasswordStrengthMeter from './PasswordStrengthMeter';

// Calculates password strength on a scale of 0-4
const calculateStrength = (password: string): number => {
  let score = 0;
  if (!password) return 0;

  const hasNumbers = /\d/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasUppercase = /[A-Z]/.test(password);
  const hasSymbols = /[^a-zA-Z0-9]/.test(password);

  if (password.length < 8) return 0; // Weakest

  let charTypes = 0;
  if (hasNumbers) charTypes++;
  if (hasLowercase) charTypes++;
  if (hasUppercase) charTypes++;
  if (hasSymbols) charTypes++;
  
  if (password.length >= 8 && charTypes >= 2) {
    score = 1; // Fair
  }
  if (password.length >= 12 && charTypes >= 3) {
    score = 2; // Good
  }
  if (password.length >= 12 && charTypes === 4) {
    score = 3; // Strong
  }
  if (password.length >= 16 && charTypes === 4) {
    score = 4; // Very Strong
  }

  return score;
};


interface PasswordGeneratorProps {
    onPasswordGenerated: (password: string) => void;
}

const PasswordGenerator: React.FC<PasswordGeneratorProps> = ({ onPasswordGenerated }) => {
  const [length, setLength] = useState<number>(16);
  const [includeUppercase, setIncludeUppercase] = useState<boolean>(true);
  const [includeNumbers, setIncludeNumbers] = useState<boolean>(true);
  const [includeSymbols, setIncludeSymbols] = useState<boolean>(true);
  const [excludeSimilar, setExcludeSimilar] = useState<boolean>(true);
  const [password, setPassword] = useState<string>('');
  const [strength, setStrength] = useState<number>(0);
  const [isCopied, copy] = useCopyToClipboard();

  const generatePassword = useCallback(() => {
    let charset = CHARSETS.LOWERCASE;
    let newPassword = '';
    const requiredChars: string[] = [CHARSETS.LOWERCASE[Math.floor(Math.random() * CHARSETS.LOWERCASE.length)]];

    if (includeUppercase) {
      charset += CHARSETS.UPPERCASE;
      requiredChars.push(CHARSETS.UPPERCASE[Math.floor(Math.random() * CHARSETS.UPPERCASE.length)]);
    }
    if (includeNumbers) {
      charset += CHARSETS.NUMBERS;
      requiredChars.push(CHARSETS.NUMBERS[Math.floor(Math.random() * CHARSETS.NUMBERS.length)]);
    }
    if (includeSymbols) {
      charset += CHARSETS.SYMBOLS;
      requiredChars.push(CHARSETS.SYMBOLS[Math.floor(Math.random() * CHARSETS.SYMBOLS.length)]);
    }
    
    if (excludeSimilar) {
      charset = charset.split('').filter(char => !CHARSETS.SIMILAR.includes(char)).join('');
    }

    const remainingLength = length - requiredChars.length;
    if (remainingLength > 0) {
      for (let i = 0; i < remainingLength; i++) {
        newPassword += charset[Math.floor(Math.random() * charset.length)];
      }
    }

    // Shuffle in required characters to ensure all types are present and trim to length
    const finalPassword = (newPassword + requiredChars.join('')).split('').sort(() => 0.5 - Math.random()).join('').slice(0, length);
    setPassword(finalPassword);

  }, [length, includeUppercase, includeNumbers, includeSymbols, excludeSimilar]);

  useEffect(() => {
    generatePassword();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [length, includeUppercase, includeNumbers, includeSymbols, excludeSimilar, generatePassword]);
  
  useEffect(() => {
    setStrength(calculateStrength(password));
  }, [password]);

  const handleCopyToClipboard = () => {
    copy(password);
  };

  const handleSaveToVault = () => {
    onPasswordGenerated(password);
  };
  
  return (
    <div className="p-6 bg-light-secondary dark:bg-dark-secondary rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-4 text-primary">Password Generator</h2>

        <div className="relative mb-2">
            <input type="text" readOnly value={password} className="w-full p-3 pr-12 font-mono text-lg bg-light-bg border border-light-border dark:bg-dark-bg dark:border-dark-border rounded-md" />
            <button onClick={handleCopyToClipboard} className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 hover:text-primary">
                <ClipboardIcon className="w-6 h-6" />
            </button>
        </div>
        
        <PasswordStrengthMeter score={strength} />

        <div className="space-y-4">
            <Slider label="Password Length" min="8" max="64" value={length} onChange={(e) => setLength(parseInt(e.target.value, 10))} />
            <div className="grid grid-cols-2 gap-4">
                <Checkbox id="uppercase" label="Include Uppercase" checked={includeUppercase} onChange={(e) => setIncludeUppercase(e.target.checked)} />
                <Checkbox id="numbers" label="Include Numbers" checked={includeNumbers} onChange={(e) => setIncludeNumbers(e.target.checked)} />
                <Checkbox id="symbols" label="Include Symbols" checked={includeSymbols} onChange={(e) => setIncludeSymbols(e.target.checked)} />
                <Checkbox id="exclude-similar" label="Exclude Look-alikes" checked={excludeSimilar} onChange={(e) => setExcludeSimilar(e.target.checked)} />
            </div>
        </div>

        <div className="flex items-center gap-4 mt-6">
            <Button onClick={generatePassword} variant="secondary" className="flex-1">
                Regenerate
            </Button>
            <Button onClick={handleSaveToVault} className="flex-1">
                Save to Vault
            </Button>
        </div>
        <Toast message="Password copied to clipboard!" show={isCopied} />
    </div>
  );
};

export default PasswordGenerator;