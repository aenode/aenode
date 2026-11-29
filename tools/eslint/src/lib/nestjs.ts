import common from './rules/common.js';
import nestjsDependency from './rules/nestjs-dependency.js';

export default [...common, ...nestjsDependency] as unknown[];
