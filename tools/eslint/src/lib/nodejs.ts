import common from './rules/common.js';
import dependency from './rules/dependency.js';

export default [...common, ...dependency] as unknown[];
