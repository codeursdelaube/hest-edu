/**
 * Fin de la période des fêtes : 2 janvier 2027 à 00:00:00 (heure locale).
 * Mois 0 = janvier en JavaScript.
 */
export const HOLIDAY_END_DATE = new Date(2027, 0, 2, 0, 0, 0);

/**
 * Retourne `true` tant que l'instant courant est strictement antérieur
 * au 2 janvier 2027 à 00:00:00 (heure locale).
 */
export function isHolidaySeason(now: Date = new Date()): boolean {
  return now.getTime() < HOLIDAY_END_DATE.getTime();
}

/**
 * Durée restante (en ms) avant la désactivation automatique du thème de Noël.
 * Retourne `0` si la période est déjà terminée.
 */
export function getMsUntilHolidayEnd(now: Date = new Date()): number {
  return Math.max(0, HOLIDAY_END_DATE.getTime() - now.getTime());
}
