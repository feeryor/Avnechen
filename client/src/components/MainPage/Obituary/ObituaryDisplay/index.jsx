import React from 'react';
import styles from '../../styles.module.scss';
import moment from 'moment';

const englishDayToHebrew = (day) => {
    switch (day) {
        case "Sunday":
            return "ראשון";
        case "Monday":
            return "שני";
        case "Tuesday":
            return "שלישי";
        case "Wednesday":
            return "רביעי";
        case "Thursday":
            return "חמישי";
        case "Friday":
            return "שישי";
        case "Saturday":
            return "שבת";
    }
}

const ObituaryDisplay = ({background, font, properties}) => {
    const {name, suffix, birthdate, deathdate, grieveWords, closeness, hasMemorial, memorialDate, memorialHour, memorialPlace, hebrewDate, hasSeven, sevenStartDate, sevenEndDate, sevenStartHour, sevenEndHour, familyLocation, familyName} = properties;
    const hasBothDates = !!birthdate && !!deathdate;
    const memorialMomentDate = moment(memorialDate);
    let hoursPrefix;
    if(!!sevenEndHour && !!sevenStartHour) {
        hoursPrefix = "בין השעות ";
    }else if(!!sevenStartHour) {
        hoursPrefix = "מהשעה ";
    }else if(!!sevenEndHour) {
        hoursPrefix = "עד השעה ";
    }
    return <div className={styles.obituaryDisplay}>
        <div className={styles.display}>
            {grieveWords &&
            <span className={styles.grieveWords}>{closeness ? [grieveWords, closeness].join(" ") : grieveWords}</span>}
            {name && <span className={styles.name}>{<h3>{name}</h3>}{!!suffix && <h5>{suffix}</h5>}</span>}
            {hebrewDate && <span className={styles.hebrewDate}>{`נפ׳ ${hebrewDate}`}</span>}
            {(!!birthdate || !!deathdate) &&
            <span className={styles.dates}>
                {birthdate && birthdate.split('-').reverse().join('/')}
                {hasBothDates && ' - '}
                {deathdate && deathdate.split('-').reverse().join('/')}
            </span>
            }
            {hasMemorial &&
            <span className={styles.memorial}>
                <h3>הלוויה תתקיים ב-</h3>
                {memorialDate &&
                <span>{`יום ${englishDayToHebrew(memorialMomentDate.format('dddd'))} בתאריך ${memorialMomentDate.format('DD/MM/YYYY')}`}</span>}
                {memorialHour && <span><br/>{`בשעה ${memorialHour}`}</span>}
                {memorialPlace && <span><br/>{memorialPlace}</span>}
            </span>}
            {hasSeven &&
            <span className={styles.seven}>
                <h3>ההשבעה תתקיים ב-</h3>
                {(!!sevenStartDate || !!sevenEndDate) &&
                <span className={styles.dates}>
                {sevenStartDate && sevenStartDate.split('-').reverse().join('/')}
                    {(!!sevenStartDate && !!sevenEndDate) && ' - '}
                    {sevenEndDate && sevenEndDate.split('-').reverse().join('/')}
                </span>
                }
                {(!!sevenStartHour || !!sevenEndHour) &&
                <span className={styles.dates}>
                    {hoursPrefix}
                {sevenStartHour && sevenStartHour}
                    {(!!sevenStartHour && !!sevenEndHour) && ' - '}
                    {sevenEndHour && sevenEndHour}
                </span>
                }
                {familyName && <div>בבית משפחת {familyName}</div>}
                {familyLocation && <div>{familyLocation}</div>}
            </span>}
        </div>
    </div>
};

export default ObituaryDisplay;