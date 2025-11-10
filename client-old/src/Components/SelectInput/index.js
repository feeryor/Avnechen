import React, {useRef, useState} from 'react';
import styles from './styles.module.scss';
import classNames from "classnames";

const SelectInput = ({placeholder, isRequired, value, setValue, options, editable = false, className, disabled, setShow}) => {
    const [isFocused, setIsFocused] = useState(false);
    const inputRef = useRef(null);
    return <div onClick={e => disabled && setShow(true)} className={classNames(styles.container, className, {[styles.disabled]: disabled})}>
        {isRequired && <i>*</i>}
        <div className={classNames({[styles.inputWrapper]: !isFocused}, {[styles.inputWrapperFocused]: isFocused})}
             onClick={() => inputRef.current && inputRef.current.focus()}>
            <select disabled={disabled} value={value} onChange={e => setValue(e.target.value || "")} ref={inputRef}
                    onFocus={() => setIsFocused(true)} onBlur={() => setIsFocused(false)}>
                {options.map(option => <option value={option.value}>{option.label}</option>)}
            </select>
            <span
                className={classNames(styles.placeholder, {[styles.placeholderFocused]: isFocused || !!value})}>{placeholder}</span>
            {editable && <input disabled={disabled} type="text" value={value} onClick={e => e.stopPropagation()} onChange={e => setValue(e.target.value)}/>}
        </div>
    </div>
}

export default SelectInput;