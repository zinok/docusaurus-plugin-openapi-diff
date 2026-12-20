import Reference from '../../Reference';
import spec from '../../../static/oas/v2.json';

export default function VersionReference() {
  return <Reference version="2" spec={spec} />;
}
