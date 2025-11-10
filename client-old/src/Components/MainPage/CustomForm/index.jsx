import React, {useEffect, useState} from 'react';
import styles from '../styles.module.scss';
import {Button, Input} from "@material-ui/core";
import ChevronRightIcon from '@material-ui/icons/ChevronRight'
import classNames from 'classnames';
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";
import TextInput from "../../TextInput";
import SelectInput from "../../SelectInput";

const CustomForm = ({properties, setProperties}) => {
    const setName = name => setProperties(properties => Object.assign({}, properties, {name}));
    const setSuffix = suffix => setProperties(properties => Object.assign({}, properties, {suffix}));
    const setBirthDate = birthdate => setProperties(properties => Object.assign({}, properties, {birthdate}));
    const setDeathDate = deathdate => setProperties(properties => Object.assign({}, properties, {deathdate}));
    const setShowHebrew = showHebrew => setProperties(properties => Object.assign({}, properties, {showHebrew}));
    const setGrieveWords = grieveWords => setProperties(properties => Object.assign({}, properties, {grieveWords}));
    const setCloseness = closeness => setProperties(properties => Object.assign({}, properties, {closeness}));
    const setHasMemorial = hasMemorial => setProperties(properties => Object.assign({}, properties, {hasMemorial}));
    const setMemorialDate = memorialDate => setProperties(properties => Object.assign({}, properties, {memorialDate}));
    const setMemorialHour = memorialHour => setProperties(properties => Object.assign({}, properties, {memorialHour}));
    const setMemorialPlace = memorialPlace => setProperties(properties => Object.assign({}, properties, {memorialPlace}));
    const setHasSeven = hasSeven => setProperties(properties => Object.assign({}, properties, {hasSeven}));
    const setSevenStartDate = sevenStartDate => setProperties(properties => Object.assign({}, properties, {sevenStartDate}));
    const setSevenEndDate = sevenEndDate => setProperties(properties => Object.assign({}, properties, {sevenEndDate}));
    const setSevenStartHour = sevenStartHour => setProperties(properties => Object.assign({}, properties, {sevenStartHour}));
    const setSevenEndHour = sevenEndHour => setProperties(properties => Object.assign({}, properties, {sevenEndHour}));
    const setFamilyLocation = familyLocation => setProperties(properties => Object.assign({}, properties, {familyLocation}));
    const setFamilyName = familyName => setProperties(properties => Object.assign({}, properties, {familyName}));
    useEffect(() => {
        if (properties.showHebrew && properties.deathdate) {
            const [year, month, day] = properties.deathdate.split('-');
            fetch(`https://www.hebcal.com/converter?cfg=json&gy=${year}&gm=${month}&gd=${day}&g2h=1`).then(result =>
                result.json().then(parsedDate => setProperties(properties => Object.assign({}, properties, {hebrewDate: parsedDate.hebrew}))));
        }
    }, [properties.showHebrew, properties.deathdate]);
    return <div className={styles.form}>
        <div className={styles.titleContainer}>
            <h2>יצירת מודעת אבל דיגיטלית</h2>
            <a href={'https://avnechen.myshopify.com/'}>
                <Button type={'primary'} className={styles.backButton}>
                    <ChevronRightIcon/>
                    חזרה
                </Button>
            </a>
        </div>
        <div className={styles.description}>
            <h3>בוחרים עיצוב</h3>
            <span className={styles.textContent}>
                בחלק זה תוכלו למלא את פרטי המודעה בהתאם לתוכן ועיצוב המותאם לכם ולשתף עם כל מי שתרצו בכל רשת שתבחרו או להדפיס ולתלות. מודעת האבל המסורתית תיוצר ותודפס לרוחב כמקובל.
            </span>
            <h5>
                <span className={styles.blue}>*</span>
                שדות חובה
            </h5>
        </div>
        <div className={styles.deciseDetails}>
            <div className={styles.detailsForm}>
                <h3>פרטי הנפטר</h3>
                <div className={styles.formInputs}>
                    <TextInput className={styles.flexClassname} type={"text"} placeholder='שם מלא' isRequired value={properties.name}
                               setValue={setName}/>
                    <SelectInput  className={styles.flexClassname} placeholder='סיומת' value={properties.suffix} setValue={setSuffix}
                                 options={[{label: "", value: ""}, {label: 'ז״ל', value: 'ז״ל'}, {
                                     label: "זצ״ל",
                                     value: "זצ״ל"
                                 }, {
                                     label: "ע״ה",
                                     value: "ע״ה"
                                 }]}/>
                    <TextInput className={styles.flexClassname} type={"date"} placeholder='תאריך לידה' value={properties.birthdate}
                               setValue={setBirthDate}/>
                    <TextInput className={styles.flexClassname} type={"date"} placeholder='תאריך פטירה' value={properties.deathdate}
                               setValue={setDeathDate}/>
                    <FormControlLabel
                        control={<Checkbox checked={properties.showHebrew} color="primary"
                                           onChange={e => setShowHebrew(e.target.checked)}
                                           name={"showHebrew"}/>} label={"הצג תאריך פטירה עברי"}/>
                </div>
            </div>
        </div>
        <div className={styles.deciseDetails}>
            <div className={styles.detailsForm}>
                <h3>בוחרים מילות צער (אפשרות לעריכה חופשית)</h3>
                <div className={styles.formInputs}>
                    <SelectInput className={styles.flexClassname} placeholder='הצעות לבחירה'
                                 value={properties.grieveWords} setValue={setGrieveWords}
                                 editable
                                 options={[{label: "", value: ""}, {
                                     label: 'בצער רב וביגון קודר אנו מודיעים על פטירת',
                                     value: 'בצער רב וביגון קודר אנו מודיעים על פטירת'
                                 }, {
                                     label: "בצער וביגון אנו נפרדים מאהבת חיינו",
                                     value: "בצער וביגון אנו נפרדים מאהבת חיינו"
                                 }, {
                                     label: "איבדנו את היקר לנו מכל",
                                     value: "איבדנו את היקר לנו מכל"
                                 }]}/>

                </div>
                <div className={styles.formInputs}>
                    <SelectInput className={styles.flexClassname} placeholder='קירבה (אפשרות לבחירה ועריכה חופשית)'
                                 value={properties.closeness} setValue={setCloseness}
                                 editable
                                 options={[{label: "", value: ""}, {
                                     label: 'אבינו, סבינו וחברינו היקר',
                                     value: 'אבינו, סבינו וחברינו היקר'
                                 }, {
                                     label: "אימנו",
                                     value: "אימנו"
                                 }, {
                                     label: "אבינו",
                                     value: "אבינו"
                                 }]}/>

                </div>
            </div>
        </div>
        <div className={styles.deciseDetails}>
            <div className={styles.detailsForm}>
                <span className={styles.title}>
                    <h3>ההלוויה תתקיים ב-</h3>
                    <FormControlLabel
                        control={<Checkbox checked={properties.hasMemorial || false} color="primary"
                                           onChange={e => setHasMemorial(e.target.checked)}
                                           name={"hasMemorial"}/>} label={"הצג במודעה"}/>
                </span>
                <TextInput disabled={!properties.hasMemorial} className={styles.flexClassname} type={"date"}
                           placeholder='תאריך'
                           value={properties.memorialDate}
                           setValue={setMemorialDate}
                           setShow={setHasMemorial}/>
                <TextInput disabled={!properties.hasMemorial} className={styles.flexClassname} type={"time"}
                           placeholder='שעה'
                           value={properties.memorialHour}
                           setValue={setMemorialHour}
                           setShow={setHasMemorial}/>
                <div className={styles.formInputs}>
                    <SelectInput className={styles.flexClassname} placeholder='בית עלמין (מתוך רשימה או טקסט חופשי)'
                                 value={properties.memorialPlace} setValue={setMemorialPlace}
                                 editable
                                 disabled={!properties.hasMemorial}
                                 setShow={setHasMemorial}
                                 options={[{label: "", value: ""}, {
                                     label: 'אילת - בית העלמין אילת',
                                     value: 'אילת - בית העלמין אילת'
                                 }]}/>

                </div>
            </div>
        </div>
        <div className={styles.deciseDetails}>
            <div className={styles.detailsForm}>
                <span className={styles.title}>
                    <h3>השבעה תתקיים ב-</h3>
                    <FormControlLabel
                        control={<Checkbox checked={properties.hasSeven || false} color="primary"
                                           onChange={e => setHasSeven(e.target.checked)}
                                           name={"hasSeven"}/>} label={"הצג במודעה"}/>
                </span>
                <div className={classNames(styles.formInputs, styles.sevenInputs)}>
                    <TextInput disabled={!properties.hasSeven} type={"date"} placeholder='מתאריך'
                               value={properties.sevenStartDate}
                               className={styles.flexClassname}
                               setValue={setSevenStartDate}
                               setShow={setHasSeven}/>
                    <TextInput disabled={!properties.hasSeven} type={"date"} placeholder='עד תאריך'
                               value={properties.sevenEndDate}
                               className={styles.flexClassname}
                               setValue={setSevenEndDate}
                               setShow={setHasSeven}/>
                    <TextInput disabled={!properties.hasSeven} type={"time"} placeholder='משעה'
                               value={properties.sevenStartHour}
                               className={styles.flexClassname}
                               setValue={setSevenStartHour}
                               setShow={setHasSeven}/>
                    <TextInput type={"time"} placeholder='עד שעה'
                               value={properties.sevenEndHour}
                               className={styles.flexClassname}
                               setValue={setSevenEndHour}
                               disabled={!properties.hasSeven}
                               setShow={setHasSeven}/>
                    <TextInput type={"text"} className={styles.flexClassname} placeholder='בבית משפחת'
                               value={properties.familyName}
                               setValue={setFamilyName}
                               disabled={!properties.hasSeven}
                               setShow={setHasSeven}/>
                    <TextInput type={"text"} className={styles.flexClassname} placeholder='בכתובת'
                               value={properties.familyLocation}
                               setValue={setFamilyLocation}
                               disabled={!properties.hasSeven}
                               setShow={setHasSeven}/>
                </div>

            </div>
        </div>
    </div>
};

export default CustomForm;