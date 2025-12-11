import { Injectable } from '@nestjs/common';
import { PowerService } from './../power/power.service';

@Injectable()
export class DiskService {
  constructor(private readonly powerService: PowerService) {}

  getData(): string {
    console.log('Drawing 5 watts power from power service...');
    this.powerService.supplyPower(5);
    return 'Disk data';
  }
}
