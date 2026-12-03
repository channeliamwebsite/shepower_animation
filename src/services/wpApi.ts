import { siteConfig } from '../data/siteConfig';
import { speakers, type Speaker } from '../data/speakers';
import { focusAreas, type FocusArea } from '../data/focusAreas';
import { agendaItems, type AgendaItem } from '../data/agenda';
import { previousEditions, type PreviousEdition } from '../data/editions';
import { statistics, type StatisticMetric } from '../data/statistics';
import { roadshowConfig, type RoadshowConfig } from '../data/roadshow';

/**
 * WordPress Headless CMS REST API Adapter
 * Prepared for future integration with WordPress Custom Post Types / ACF endpoints
 * at `${siteConfig.wpApiBaseUrl}`. Falls back deterministically to verified local data
 * when remote CMS endpoints are not configured or offline.
 */
interface WpFetchOptions {
  signal?: AbortSignal;
}

async function fetchWpCollection<T>(
  endpoint: string,
  fallback: T,
  options?: WpFetchOptions
): Promise<T> {
  const remoteEnabled = Boolean(import.meta.env.VITE_WP_API_URL);
  if (!remoteEnabled) {
    return fallback;
  }

  try {
    const response = await fetch(`${siteConfig.wpApiBaseUrl}/${endpoint}`, {
      headers: { Accept: 'application/json' },
      signal: options?.signal,
    });
    if (!response.ok) {
      return fallback;
    }
    return (await response.json()) as T;
  } catch {
    return fallback;
  }
}

export const summitCmsService = {
  getSpeakers: (options?: WpFetchOptions) =>
    fetchWpCollection<Speaker[]>('speakers?per_page=30', speakers, options),
  getFocusAreas: (options?: WpFetchOptions) =>
    fetchWpCollection<FocusArea[]>('focus_areas?per_page=20', focusAreas, options),
  getAgenda: (options?: WpFetchOptions) =>
    fetchWpCollection<AgendaItem[]>('agenda_items?per_page=30', agendaItems, options),
  getRoadshow: (options?: WpFetchOptions) =>
    fetchWpCollection<RoadshowConfig>('roadshow', roadshowConfig, options),
  getEditions: (options?: WpFetchOptions) =>
    fetchWpCollection<PreviousEdition[]>('editions?per_page=10', previousEditions, options),
  getStatistics: (options?: WpFetchOptions) =>
    fetchWpCollection<StatisticMetric[]>('statistics', statistics, options),
};
