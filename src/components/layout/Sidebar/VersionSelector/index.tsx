import React from 'react';
import { ChevronRight } from 'lucide-react';
import type { VersionInfo } from '../../../../services/sidebar/types';
import { DropdownSelector } from './DropdownSelector';
import styles from './styles.module.css';

export type VersionSelectorProps = {
  readonly availableVersions: readonly VersionInfo[];
  readonly fromVersion: string;
  readonly toVersion: string;
  readonly onFromVersionChange: (version: string) => void;
  readonly onToVersionChange: (version: string) => void;
};

export const VersionSelector: React.FC<VersionSelectorProps> = ({
  availableVersions,
  fromVersion,
  toVersion,
  onFromVersionChange,
  onToVersionChange,
}) => {
  return (
    <section className={styles.container}>
      <h3>Select versions to compare</h3>

      <div>
        <DropdownSelector
          value={fromVersion}
          options={availableVersions}
          onChange={onFromVersionChange}
          placeholder="From..."
        />

        <ChevronRight className={styles.arrow} aria-hidden="true" />

        <DropdownSelector
          value={toVersion}
          options={availableVersions}
          onChange={onToVersionChange}
          placeholder="To..."
        />
      </div>
    </section>
  );
};
