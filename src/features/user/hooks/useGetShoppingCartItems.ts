import {useQuery} from '@tanstack/react-query';
import {getShoppingCartItems} from './../services/getShoppingCartItems.interface';

export function useGetShoppingCartItems(){
    const query = useQuery({
        queryFn: getShoppingCartItems,
        queryKey: ['shopping-cart-item'],
        retry: 2
    });

    return {
        ...query,
        data: query.data 
    };
}