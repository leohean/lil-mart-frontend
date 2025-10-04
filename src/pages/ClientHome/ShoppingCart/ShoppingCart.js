import styles from './ShoppingCart.module.css';

import {useState} from 'react';

import {useGetShoppingCartItems} from './../../../features/user/hooks/useGetShoppingCartItems';

import Modal from './../../../components/Modal/Modal.js'
import Input from './../../../components/Fields/Input/Input.js'
import ButtonPrimary from './../../../components/Button/ButtonPrimary/ButtonPrimary.js'
import InformationCard from './../../../components/Card/InformationCard/InformationCard.js';

export default function ShoppingCart(){
    const [isModalOpen, setIsModalOpen] = useState(false); 
    const [error, setError] = useState("");
    
    const [id, setId] = useState(null);
    const [stockQuantity, setStockQuantity] = useState(null);

    const handleOpenModal = (idShoppingCartItem, quantityShoppingCartItem) => { 
        setIsModalOpen(prev => !prev)
        setError("")

        setId(idShoppingCartItem);
        setStockQuantity(quantityShoppingCartItem)
    }
    
    const {data, refetch} = useGetShoppingCartItems();
    return(
        <section>

         <div className={styles.shoppingCartTitle}><span>Meu carrinho</span></div>
            <div className={styles.shoppingCartGrid}>
                {data?.map(productData =>
                <InformationCard 
                image ={productData.image}
                name = {productData.name}
                description={productData.description}
                category = {productData.category}
                price = {productData.price}
                unitMeasurement = {productData.unitMeasurement}
                stockQuantity = {productData.quantityShoppingCartItem}
                eventEdit={() =>
                    handleOpenModal(
                    productData.idShoppingCartItem,
                    productData.quantityShoppingCartItem
                    )
                }
                eventExclude={()=>{
                }}
                />
                )}
            </div>

            {isModalOpen && 
            
                <Modal closeModal={handleOpenModal}>
                    <h2><span>Editar Item</span></h2>
                    
                    <div>
                        <Input 
                        label="Quantidade" 
                        type="text" placeholder="Digite a quantidade" 
                        value={stockQuantity} 
                        updateValue={setStockQuantity}/>
                    </div>

                    <div className={styles.errorWarning}>
                        <span>{error}</span>
                    </div>

                    {/* <ButtonPrimary name="Salvar" event={submit}/> */}
                </Modal>
            }

        </section>
    );
}