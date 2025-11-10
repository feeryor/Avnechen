import React, {useState} from 'react';
import styles from './styles.module.scss';
import CustomForm from "./CustomForm";
import Obituary from "./Obituary";

const MainPage = () => {
    const [properties, setProperties] = useState({});

    return <div className={styles.container}>
        <CustomForm properties={properties} setProperties={setProperties}/>
        <Obituary properties={properties}/>
    </div>
}

export default MainPage;