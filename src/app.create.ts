import { INestApplication, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';
import { config } from 'aws-sdk';

export function createApp(app: INestApplication): void {
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  const swaggerConfig = new DocumentBuilder()
    .setTitle('NestJs practice')
    .setDescription("Use the base API URL and add '/api' to get documentation")
    .setTermsOfService('fjnjnsjksdf')
    .setLicense('MIT License', 'efj')
    .setVersion('1.0')
    .addServer('http://localhost:3000')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        in: 'header',
      },
      'access-token',
    )
    .addSecurityRequirements('access-token')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api', app, document);

  const configService = app.get(ConfigService);
  config.update({
    credentials: {
      accessKeyId: configService.get<string>('appConfig.awsAccessKeyId') || '',
      secretAccessKey:
        configService.get<string>('appConfig.awsSecretAccessKey') || '',
    },
    region: configService.get<string>('appConfig.awsRegion') || '',
  });

  // Enable cookie parsing
  app.use(cookieParser());

  app.enableCors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like mobile apps or curl requests)
      if (!origin) return callback(null, true);

      const allowedOrigins = [
        'http://localhost:3000', // Backend
        'http://localhost:3500', // Frontend (development)
        'http://localhost:5173', // Vite dev server
        process.env.FRONTEND_URL, // Environment variable for production
      ].filter(Boolean); // Remove undefined values

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      // In production, you might want to be more restrictive
      const isProduction = process.env.NODE_ENV === 'production';
      if (isProduction) {
        return callback(new Error('Not allowed by CORS'), false);
      }

      return callback(new Error('Not allowed by CORS'), false);
    },
    credentials: true, // Allow credentials (cookies, authorization headers)
  });
}
