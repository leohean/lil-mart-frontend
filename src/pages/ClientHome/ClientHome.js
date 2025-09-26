import styles from './ClientHome.module.css';
import Form from './../../components/Form/Form'

import { useNavigate } from 'react-router-dom';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';
import { faListCheck } from '@fortawesome/free-solid-svg-icons';


export default function ClientHome(){
    const navigate = useNavigate();
    return(
        <section>
            <div className={styles.titleClientHome}><span>Minha Conta</span></div>
            <div className={styles.optionGrid}>
                <Form>
                    <div className={styles.option} onClick={()=>{ navigate("/clienthome/shoppingcart")}}><FontAwesomeIcon icon={faCartShopping}/> Meu carrinho</div>
                    <div className={styles.option}><FontAwesomeIcon icon={faListCheck} onClick={()=>{}}/>Meus pedidos</div>
                </Form>
            </div>
        </section>
    );
}