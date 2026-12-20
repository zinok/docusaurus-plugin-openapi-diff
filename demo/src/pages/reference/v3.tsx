import Reference from '../../Reference';
import spec from '../../../static/oas/v3.json';

export default function VersionReference() {
  return <Reference version="3" spec={spec} />;
}
