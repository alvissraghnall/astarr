import { Injectable } from "@nestjs/common";
import * as fs from "fs";
import * as path from "path";
import { generateKeyPairSync } from "crypto";

@Injectable()
export class JwtKeyService {

  private getOpenApiKeyPair() {
    if (process.env.JWT_PRIVATE_KEY && process.env.JWT_PUBLIC_KEY) {
      return {
        privateKey: Buffer.from(process.env.JWT_PRIVATE_KEY, 'utf8'),
        publicKey: Buffer.from(process.env.JWT_PUBLIC_KEY, 'utf8')
      };
    }

    if (process.env.GENERATE_OPENAPI === 'true') {
      return generateKeyPairSync('rsa', {
        modulusLength: 2048,
        publicKeyEncoding: { type: 'spki', format: 'pem' },
        privateKeyEncoding: { type: 'pkcs8', format: 'pem' }
      });
    }

    return null;
  }

  async getPrivKey(): Promise<Buffer> {
    const pair = this.getOpenApiKeyPair();
    if (pair?.privateKey) {
      return Buffer.from(pair.privateKey.toString(), 'utf8');
    }

    return new Promise((resolve, reject) => {
      fs.readFile(path.join(process.cwd(), "./jwtRS256.key"), (err, data) => {
        if (err) reject(err);
        resolve(data);
      })
    });
  }

  getPubKey(): Promise<Buffer> {
    const pair = this.getOpenApiKeyPair();
    if (pair?.publicKey) {
      return Promise.resolve(Buffer.from(pair.publicKey.toString(), 'utf8'));
    }

    return new Promise((resolve, reject) => {
      fs.readFile(path.join(process.cwd(), "./jwtRS256.key.pub"), (err, data) => {
        if (err) reject(err);
        resolve(data);
      })
    });
  }
}