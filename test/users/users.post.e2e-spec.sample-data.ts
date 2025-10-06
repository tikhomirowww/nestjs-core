import { faker } from '@faker-js/faker';

export const completeUser = {
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  email: faker.internet.email(),
  password: 'Test12345!',
};

export const missingUser = {
  ...completeUser,
  firstName: undefined,
};

export const missingEmail = {
  ...completeUser,
  email: undefined,
};

export const missingPassword = {
  ...completeUser,
  password: undefined,
};
