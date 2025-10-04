import api from '../../../api/axios';

import { getLogin } from './../../auth/services/getLogin.service';
import {ProductPage} from './../../product/interfaces/ProductPage.interface';

export const getShoppingCartItems = async (): Promise<any> =>{
    const login = await getLogin();
    const id = login.id;

    if(id){
        const response = await api.get<ProductPage>(`/user/${id}/shoppingcart?page=0&size=10&sort=id,asc`);
        console.log(response);
        const products = response.data.content;

        return products;
    }
}