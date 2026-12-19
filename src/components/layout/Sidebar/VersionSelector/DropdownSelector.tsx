import React, { useState, useRef, useEffect } from 'react';
import type { VersionInfo } from '../../../../services/sidebar/types';
import clsx from 'clsx';
import { ChevronDown } from 'lucide-react';
import styles from './DropdownSelector.module.css';

type DropdownSelectorProps = {
  readonly value: string;
  readonly options: readonly VersionInfo[];
  readonly onChange: (version: string) => void;
  readonly placeholder?: string;
};

export const DropdownSelector: React.FC<DropdownSelectorProps> = ({
  value,
  options,
  onChange,
  placeholder = 'Select...',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const selectedVersion = options.find((v) => v.version === value);
  const displayText = selectedVersion ? selectedVersion.label : placeholder;

  const handleSelect = (version: string) => {
    onChange(version);
    setIsOpen(false);
  };

  return (
    <div
      ref={dropdownRef}
      className={clsx('dropdown', {
        'dropdown--show': isOpen,
      })}
    >
      <button
        type="button"
        className={clsx('button', 'button--secondary', styles.button, {
          [styles.buttonOpen]: isOpen,
        })}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{displayText}</span>
        <ChevronDown className={styles.caret} aria-hidden="true" />
      </button>
      <ul
        className={clsx('dropdown__menu', styles.menu)}
        style={{ display: isOpen ? 'block' : 'none' }}
      >
        {options.map((versionInfo) => (
          <li key={versionInfo.version}>
            <a
              className="dropdown__link"
              onClick={() => handleSelect(versionInfo.version)}
            >
              {versionInfo.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
