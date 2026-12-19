import React, { useMemo } from 'react';
import {
  Change,
  getChangeType,
  Changes,
  deepCompare,
} from '../../../../lib/deep-compare';
import { PropertyBlock } from '../PropertyBlock';
import { AttributesConfig } from '../Attributes';
import { SchemaDiff } from '../SchemaDiff';
import styles from './styles.module.css';

type PropertiesProps = {
  readonly properties: Changes;
  readonly attributesConfig?: AttributesConfig;
};

export const Properties: React.FC<PropertiesProps> = ({
  properties,
  attributesConfig,
}) => {
  if (properties.length === 0) {
    return null;
  }
  return (
    <div className={styles.container}>
      {properties.added().map((item) => (
        <Property
          key={item.key}
          item={item}
          attributesConfig={attributesConfig}
        />
      ))}
      {properties.modified().map((item) => (
        <Property
          key={item.key}
          item={item}
          attributesConfig={attributesConfig}
        />
      ))}
      {properties.removed().map((item) => (
        <Property
          key={item.key}
          item={item}
          attributesConfig={attributesConfig}
        />
      ))}
    </div>
  );
};

type PropertyProps = {
  readonly item: Change;
  readonly attributesConfig?: AttributesConfig;
};

const Property: React.FC<PropertyProps> = ({ item, attributesConfig }) => {
  const changeType = useMemo(() => getChangeType(item), [item]);

  const diff = useMemo(() => {
    if (item.diff) {
      return item.diff;
    }
    if (typeof item.before === 'boolean' || typeof item.after === 'boolean') {
      return new Changes([{ ...item, key: 'schema' }]);
    }
    return deepCompare({
      oldValue: item.before ?? {},
      newValue: item.after ?? {},
    });
  }, [item]);

  return (
    <PropertyBlock name={String(item.key)} changeType={changeType}>
      <SchemaDiff
        changes={diff}
        attributesConfig={attributesConfig}
        changeType={changeType}
      />
    </PropertyBlock>
  );
};
