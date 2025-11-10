import React, {useState} from 'react';
import styles from '../styles.module.scss';
import ObituaryDisplay from "./ObituaryDisplay";
import ObituaryPicker from "./ObituaryPicker";

const Obituary = ({properties}) => {
    const [background, setBackground] = useState('מסורתי')
    const [font, setFont] = useState('דויד');
    return <div className={styles.obituaryContainer}>
        <div className={styles.previewTitle}>
            <h3>תצוגה מקדימה</h3>
        </div>
        <ObituaryPicker background={background} setBackground={setBackground} font={font} setFont={setFont}/>
        <ObituaryDisplay properties={properties} background={background} font={font}/>
    </div>
};

export default Obituary;