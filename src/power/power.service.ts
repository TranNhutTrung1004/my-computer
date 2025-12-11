import { Injectable } from '@nestjs/common';

@Injectable()
export class PowerService {
  supplyPower(waits: number): void {
    console.log(`Supplying power for ${waits} waits`);
  }
}
