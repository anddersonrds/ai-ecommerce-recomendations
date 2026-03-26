import { events, workerEvents } from './constants';
import type { User, Product } from '../types/domain';
import '../types/events';

export default class Events {
  static onTrainingComplete(callback: () => void): void {
    document.addEventListener(events.trainingComplete, () => callback());
  }
  static dispatchTrainingComplete(): void {
    document.dispatchEvent(new CustomEvent(events.trainingComplete));
  }

  static onRecommend(callback: (user: User) => void): void {
    document.addEventListener(events.recommend, event => callback(event.detail));
  }
  static dispatchRecommend(data: User): void {
    document.dispatchEvent(new CustomEvent(events.recommend, { detail: data }));
  }

  static onRecommendationsReady(callback: (data: { recommendations: Product[] }) => void): void {
    document.addEventListener(events.recommendationsReady, event => callback(event.detail));
  }
  static dispatchRecommendationsReady(data: { recommendations: Product[] }): void {
    document.dispatchEvent(new CustomEvent(events.recommendationsReady, { detail: data }));
  }

  static onTrainModel(callback: (users: User[]) => void): void {
    document.addEventListener(events.modelTrain, event => callback(event.detail));
  }
  static dispatchTrainModel(data: User[]): void {
    document.dispatchEvent(new CustomEvent(events.modelTrain, { detail: data }));
  }

  // Bug fix: was using events.tfvisLogs (undefined) — now uses workerEvents.tfVisLogs
  static onTFVisLogs(callback: (log: { type: string; epoch: number; loss: number; accuracy: number }) => void): void {
    document.addEventListener(workerEvents.tfVisLogs, event => callback(event.detail));
  }
  static dispatchTFVisLogs(data: { type: string; epoch: number; loss: number; accuracy: number }): void {
    document.dispatchEvent(new CustomEvent(workerEvents.tfVisLogs, { detail: data }));
  }

  // Bug fix: was using events.tfvisData (undefined) — now uses workerEvents.tfVisData
  static onTFVisorData(callback: (data: unknown) => void): void {
    document.addEventListener(workerEvents.tfVisData, event => callback(event.detail));
  }
  static dispatchTFVisorData(data: unknown): void {
    document.dispatchEvent(new CustomEvent(workerEvents.tfVisData, { detail: data }));
  }

  // Bug fix: duplicate removed (was declared twice on lines 79 and 143)
  static onProgressUpdate(callback: (progress: { progress: number }) => void): void {
    document.addEventListener(events.modelProgressUpdate, event => callback(event.detail));
  }
  static dispatchProgressUpdate(progressData: { progress: number }): void {
    document.dispatchEvent(new CustomEvent(events.modelProgressUpdate, { detail: progressData }));
  }

  static onUserSelected(callback: (user: User) => void): void {
    document.addEventListener(events.userSelected, event => callback(event.detail));
  }
  static dispatchUserSelected(data: User): void {
    document.dispatchEvent(new CustomEvent(events.userSelected, { detail: data }));
  }

  static onUsersUpdated(callback: (data: { users: User[] }) => void): void {
    document.addEventListener(events.usersUpdated, event => callback(event.detail));
  }
  static dispatchUsersUpdated(data: { users: User[] }): void {
    document.dispatchEvent(new CustomEvent(events.usersUpdated, { detail: data }));
  }

  static onPurchaseAdded(callback: (data: { user: User; product: Product }) => void): void {
    document.addEventListener(events.purchaseAdded, event => callback(event.detail));
  }
  static dispatchPurchaseAdded(data: { user: User; product: Product }): void {
    document.dispatchEvent(new CustomEvent(events.purchaseAdded, { detail: data }));
  }

  static onPurchaseRemoved(callback: (data: { userId: number; product: Product }) => void): void {
    document.addEventListener(events.purchaseRemoved, event => callback(event.detail));
  }
  static dispatchEventPurchaseRemoved(data: { userId: number; product: Product }): void {
    document.dispatchEvent(new CustomEvent(events.purchaseRemoved, { detail: data }));
  }
}
