import { ThreatSeverityPipe } from './threat-severity.pipe';

describe('ThreatSeverityPipe', () => {
  it('create an instance', () => {
    const pipe = new ThreatSeverityPipe();
    expect(pipe).toBeTruthy();
  });
});
