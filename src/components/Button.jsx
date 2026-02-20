import './Button.css'
import React from 'react'

function Button({ disabled, onReset }) {
    return (
        <div>
            <button type="submit" disabled={disabled} className="btn btn-submit"> Enviar Cadastro </button>
            <div>
                <button type="button" onClick={onReset} className="btn btn-submit">Limpar</button>
            </div>
        </div >
    );
}

export default Button