import common from './rules/common.js';
import dependency from './rules/dependency.js';
import noNode from './rules/no-node.js';

export default [...common, ...noNode, ...dependency];
