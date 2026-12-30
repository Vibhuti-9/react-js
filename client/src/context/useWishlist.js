import { useContext } from 'react';
import WishlistContext from './wishlistContextState';

export function useWishlist() {
  return useContext(WishlistContext);
}
