/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TimeElapsed {
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  description?: string;
  position?: string;
}
