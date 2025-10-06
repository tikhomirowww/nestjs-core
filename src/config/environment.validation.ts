import * as Joi from 'joi';

export default Joi.object({
  // Application Environment
  NODE_ENV: Joi.string()
    .valid('development', 'test', 'production', 'staging')
    .default('development'),

  // Database Configuration
  DB_HOST: Joi.string().hostname().default('localhost'),
  DB_PORT: Joi.number().port().default(5432),
  DB_USERNAME: Joi.string().required(),
  DB_PASSWORD: Joi.string().min(1).required(),
  DB_NAME: Joi.string().required(),
  DB_SYNC: Joi.boolean().default(false),
  DB_AUTOLOAD: Joi.boolean().default(true),

  // External Services
  S3_BUCKET: Joi.string().optional(),

  // Profile API
  PROFILE_API_KEY: Joi.string().min(1).required(),

  JWT_SECRET: Joi.string().required(),
  JWT_TOKEN_AUDIENCE: Joi.string().required(),
  JWT_TOKEN_ISSUER: Joi.string().required(),
  JWT_ACCESS_TOKEN_TTL: Joi.number().required(),
  JWT_REFRESH_TOKEN_TTL: Joi.number().required(),

  GOOGLE_CLIENT_ID: Joi.string().required(),
  GOOGLE_CLIENT_SECRET: Joi.string().required(),
  API_VERSION: Joi.string().required(),
  MAIL_HOST: Joi.string().hostname().required(),
  SMTP_USERNAME: Joi.string().min(1).required(),
  SMTP_PASSWORD: Joi.string().min(1).required(),
});
