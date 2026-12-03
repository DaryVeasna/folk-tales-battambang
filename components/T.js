'use client';
import { useApp } from './Providers';

export default function T({ k, ...params }) {
  const { t } = useApp();
  return t(k, params);
}