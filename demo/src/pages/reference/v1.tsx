import Reference from '../../Reference';
import spec from '../../../static/oas/v1.json';

export default function VersionReference() {
  return <Reference version="1" spec={spec} />;
}
