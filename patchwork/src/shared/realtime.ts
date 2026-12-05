/**
 * Devvit realtime channels are limited to letters, numbers and underscores by the
 * installed client runtime, while Day_Key contains hyphens. Keep the encoding in
 * one shared place so the publisher and subscriber always use the same channel.
 */
export function realtimeChannelFor(dayKey: string): string {
  return `pw_${dayKey.replace(/-/g, '_')}`;
}
