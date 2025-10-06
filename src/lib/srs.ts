// Intervalos em dias para as revisões
export const SRS_INTERVALS = [1, 3, 7, 14, 30, 60, 120, 240, 365];

/**
 * Calcula a próxima data de revisão com base no estágio atual.
 * @param currentStage O estágio de revisão atual (base 0).
 * @returns A data da próxima revisão.
 */
export const calculateNextReviewDate = (currentStage: number): Date => {
  const now = new Date();
  const interval = SRS_INTERVALS[Math.min(currentStage, SRS_INTERVALS.length - 1)];
  now.setDate(now.getDate() + interval);
  return now;
};