export function uniqueEmail(prefix = 'alex.qa') {
  return `${prefix}.${Date.now()}@example.com`;
}

export const publicTestUser = {
  firstName: 'Alex',
  lastName: 'Tester',
  telephone: '07123456789',
  password: 'ValidPass123!'
};
