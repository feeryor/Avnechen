import React, {useState} from 'react';
import styles from '../../styles.module.scss';
import {ExpandLess, ExpandMore} from "@material-ui/icons";

const ToggleablePick = ({title, value, isOpen, toggle}) => {
    return <div className={styles.toggleablePick}>
        <h5>{title}</h5>
        <span className={styles.toggle} onClick={toggle}>
            {value}
            {isOpen ? <ExpandMore/> : <ExpandLess/>}
        </span>
    </div>
}

const ObituaryPicker = ({background, setBackground, font, setFont}) => {
    const [openSlide, setOpenSlide] = useState('background');
    return <div className={styles.obituaryPicker}>
        <div className={styles.pickers}>
            <ToggleablePick title={'רקע:'} value={background} isOpen={openSlide === 'background'}
                            toggle={() => openSlide === 'background' ? setOpenSlide('') : setOpenSlide('background')}/>
            <ToggleablePick title={'גופן:'} value={font} isOpen={openSlide === 'font'}
                            toggle={() => openSlide === 'font' ? setOpenSlide('') : setOpenSlide('font')}/>
        </div>
        {openSlide && <div className={styles.options}>

        </div>}
    </div>
}

export default ObituaryPicker;