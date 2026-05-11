/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  discount: number;
  imageUrl: string;
  category: string;
  salesCount: number;
  rating: number;
  isFlashDeal: boolean;
  isBestSeller: boolean;
  affiliateUrl: string;
  updatedAt: number;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  photoURL: string;
  points: number;
  badges: string[];
  favorites: string[];
  lastLogin: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  iconName: string; // Lucide icon name
  pointsRequired: number;
}

export interface Coupon {
  id: string;
  code: string;
  discount: string;
  description: string;
  isActive: boolean;
}

export interface LeaderboardEntry {
  uid: string;
  displayName: string;
  photoURL: string;
  points: number;
  rank: number;
}
