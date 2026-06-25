import { Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { generateKeyPairSync } from 'crypto';

import { AppController } from '../app.controller';
import { AuthController } from '../auth/auth.controller';
import { CartController } from '../cart/cart.controller';
import { ProductController } from '../product/product.controller';
import { UserController } from '../user/user.controller';
import { UserStatsController } from '../user/user-stats.controller';
import { OrderController } from '../order/order.controller';
import { OrderStatsController } from '../order/order-stats.controller';
import { FavouriteController } from '../favourite/favourite.controller';
import { ReviewController } from '../review/review.controller';
import { StripeController } from '../stripe/stripe.controller';

import { AppService } from '../app.service';
import { AuthService } from '../auth/auth.service';
import { JwtKeyService } from '../auth/jwt-keys';
import { CartService } from '../cart/cart.service';
import { ProductService } from '../product/product.service';
import { UserService } from '../user/user.service';
import { HashService } from '../user/password-hash.service';
import { OrderService } from '../order/order.service';
import { FavouriteService } from '../favourite/favourite.service';
import { ReviewService } from '../review/review.service';
import { StripeService } from '../stripe/stripe.service';

@Module({
  imports: [],
  controllers: [
    AppController,
    AuthController,
    CartController,
    ProductController,
    UserController,
    UserStatsController,
    OrderController,
    OrderStatsController,
    FavouriteController,
    ReviewController,
    StripeController,
  ],
  providers: [
    { provide: AppService, useValue: {} },
    { provide: AuthService, useValue: {} },
    { provide: JwtKeyService, useValue: {} },
    { provide: CartService, useValue: {} },
    { provide: ProductService, useValue: {} },
    { provide: UserService, useValue: {} },
    { provide: HashService, useValue: {} },
    { provide: OrderService, useValue: {} },
    { provide: FavouriteService, useValue: {} },
    { provide: ReviewService, useValue: {} },
    { provide: StripeService, useValue: {} },
  ],
})
class SwaggerAppModule { }

async function generate() {
  process.env.GENERATE_OPENAPI = 'true';

  if (!process.env.JWT_PRIVATE_KEY || !process.env.JWT_PUBLIC_KEY) {
    const { privateKey, publicKey } = generateKeyPairSync('rsa', {
      modulusLength: 2048,
      publicKeyEncoding: { type: 'spki', format: 'pem' },
      privateKeyEncoding: { type: 'pkcs8', format: 'pem' }
    });
    process.env.JWT_PRIVATE_KEY = privateKey.toString();
    process.env.JWT_PUBLIC_KEY = publicKey.toString();
  }

  const app = await NestFactory.create(SwaggerAppModule, { logger: false });
  app.setGlobalPrefix('/api/v1');

  console.log(1279);
  const config = new DocumentBuilder()
    .setTitle('ecommerce API')
    .setDescription('eCommerce API Schema, as built with NestJS & Mongoose.')
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('ecommerce')
    .build();

  console.log(1280);

  const document = SwaggerModule.createDocument(app, config);
  const outPath = path.resolve(process.cwd(), 'openapi.json');

  console.log(1281);
  fs.writeFileSync(outPath, JSON.stringify(document, null, 2), { encoding: 'utf8' });
  console.log('OpenAPI document written to', outPath);
  await app.close();
}

generate().catch(err => {
  console.log(1290);
  console.error(err);
  process.exit(1);
});
