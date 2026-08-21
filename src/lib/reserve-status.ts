export interface ReserveStatus {
  goldInVaultGrams: number;
  tokensInCirculation: number;
  backingRatioPercent: number;
  latestAttestation: string;
  updatedSecondsAgo: number;
  isLive: boolean;
}

/**
 * TODO(backend): swap for a live read from the reserves API/oracle
 * (e.g. `GET /api/reserves`) once that pipeline exists. This shape is
 * what that response should match — ProofOfReserves just renders
 * whatever `ReserveStatus` it's given, so wiring in real data is a
 * one-line change at the call site, not a component rewrite.
 */
export const MOCK_RESERVE_STATUS: ReserveStatus = {
  goldInVaultGrams: 1_284_502,
  tokensInCirculation: 1_284_502,
  backingRatioPercent: 100,
  latestAttestation: "Jul 2026",
  updatedSecondsAgo: 3,
  isLive: true,
};
