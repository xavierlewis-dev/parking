import { describe, it, expect } from 'vitest';
import { parkingFee } from './fees';

describe('parkingFee', () => {
  it('is free for 30 minutes', () => {
    expect(parkingFee(30)).toBe(0);
  });

  it('charges one hour for 60 minutes', () => {
    expect(parkingFee(60)).toBe(3);
  });

  it('charges a started hour in full', () => {
    expect(parkingFee(61)).toBe(6);
  });

  it('never charges more than $20', () => {
    expect(parkingFee(600)).toBe(20);
  });
});