import React, {useRef, useState} from 'react';
import styles from './styles.module.scss';
import classNames from "classnames";

const TextInput = ({placeholder, type, isRequired, value, setValue, className, disabled, setShow}) => {
    const [isFocused, setIsFocused] = useState(false);
    const inputRef = useRef(null);
    return <div onClick={() => disabled && setShow(true)} className={classNames(styles.container, className, {[styles.disabled]: disabled})}>
        {isRequired && <i>*</i>}
        <div className={classNames({[styles.inputWrapper]: !isFocused}, {[styles.inputWrapperFocused]: isFocused})}
             onClick={() => inputRef.current && inputRef.current.focus()}>
            <input disabled={disabled} value={value} onChange={e => setValue(e.target.value || "")} ref={inputRef} type={type}
                   onFocus={() => setIsFocused(true)} onBlur={() => setIsFocused(false)}/>
            <span
                className={classNames(styles.placeholder, {[styles.placeholderFocused]: isFocused || !!value})}>{placeholder}</span>
        </div>
    </div>
}

export default TextInput;