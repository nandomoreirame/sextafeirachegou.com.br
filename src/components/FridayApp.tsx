import { isFriday } from '@/utils/time';
import { FridayScreen } from './FridayScreen';
import { NotFridayScreen } from './NotFridayScreen';

export function FridayApp() {
  return isFriday() ? <FridayScreen /> : <NotFridayScreen />;
}
