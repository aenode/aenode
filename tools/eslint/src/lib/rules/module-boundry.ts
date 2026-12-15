export default [
  {
    files: ['**/*.ts'],
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          allowCircularSelfDependency: true,
          enforceBuildableLibDependency: true,
          allow: ['^.*/eslint(\\.base)?\\.config\\.[cm]?[jt]s$'],
          depConstraints: [
            {
              sourceTag: 'server:*',
              onlyDependOnLibsWithTags: [
                'server:*',
                'data:*',
                'node:lib',
                'shared:lib',
                'nx:plugin',
              ],
            },
            {
              sourceTag: 'client:*',
              onlyDependOnLibsWithTags: [
                'client:lib',
                'shared:lib',
                'nx:plugin',
              ],
            },
            {
              sourceTag: 'node:lib',
              onlyDependOnLibsWithTags: ['node:lib', 'shared:lib', 'nx:plugin'],
            },
            {
              sourceTag: 'client:lib',
              onlyDependOnLibsWithTags: [
                'client:lib',
                'shared:lib',
                'nx:plugin',
              ],
            },
            {
              sourceTag: 'data:*',
              onlyDependOnLibsWithTags: ['node:lib', 'shared:lib', 'nx:plugin'],
            },
            {
              sourceTag: 'nx:plugin',
              onlyDependOnLibsWithTags: ['node:lib', 'shared:lib', 'nx:plugin'],
            },

            {
              sourceTag: 'shared:dev',
              onlyDependOnLibsWithTags: [
                'node:lib',
                'shared:lib',
                'shared:dev',
                'nx:plugin',
              ],
            },
          ],
        },
      ],
    },
  },
];
