
import { Injectable } from '@nestjs/common';
import {
  createCipheriv,
  createDecipheriv,
  randomBytes,
} from 'crypto';
import bcrypt from 'bcrypt';



@Injectable()
export class CryptoService {
  private readonly algorithm = 'aes-256-cbc';
  private readonly key = process.env.ENCRYPTION_KEY;

  async encrypt(plaintext: string): Promise<string> {
    const iv = randomBytes(process.env.ENCRYPTION_IV_LENGTH);

    const cipher = createCipheriv(this.algorithm, this.key, iv);

    let encrypted = cipher.update(plaintext, 'utf8', 'hex');
    encrypted += cipher.final('hex');

    return `${iv.toString('hex')}::${encrypted}`;
  }

  async decrypt(cipherText: string): Promise<string> {
    const [iv, encrypted] = cipherText.split('::');

    if (!iv || !encrypted) {
      throw new Error('Invalid encrypted text');
    }

    const decipher = createDecipheriv(
      this.algorithm,
      this.key,
      Buffer.from(iv, 'hex'),
    );

    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');

    return decrypted;
  }

  async hash(plainText: string, rounds = 12): Promise<string> {
    const salt = await bcrypt.genSalt(rounds);
    return bcrypt.hash(plainText, salt);
  }

  async compare(plainText: string, hashed: string): Promise<boolean> {
    return bcrypt.compare(plainText, hashed);
  }
}
