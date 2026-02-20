import './Form.css';
import { useState } from "react";
import Button from './Button';

const Form = () => {
    const [name, setName] = useState("");
    const [lastname, setLastname] = useState("")
    const [email, setEmail] = useState("");
    const [bio, setBio] = useState("");
    const [idade, setIdade] = useState("")
    const [telefone, setTelefone] = useState("")
    const [pais, setPais] = useState("")
    const [funcao, setFuncao] = useState("")
    const [senha, setSenha] = useState("")
    const [termos, setTermos] = useState(false)

    const handleName = (e) => {
        setName(e.target.value);
    }
    const handleLastname = (e) => {
        setLastname(e.target.value);
    }
    const handleEmail = (e) => {
        setEmail(e.target.value);
    }
    const handleBio = (e) => {
        setBio(e.target.value);
    }
    const handleIdade = (e) => {
        setIdade(e.target.value);
    }
    const handleTelefone = (e) => {
        setTelefone(e.target.value);
    }
    const handlePais = (e) => {
        setPais(e.target.value);
    }
    const handleFuncao = (e) => {
        setFuncao(e.target.value);
    }
    const handleSenha = (e) => {
        setSenha(e.target.value);
    }
    const handleTermos = (e) => {
        setTermos(e.target.checked);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        handleReset();
    }

    const handleReset = () => {
        setName("");
        setLastname("");
        setEmail("");
        setBio("");
        setIdade("")
        setTelefone("")
        setPais("")
        setFuncao("user")
        setSenha("")
        setTermos(false)
    }

    return (
        <div>
            <form onSubmit={handleSubmit} >

                <label htmlFor="name">Nome</label>
                <input type="text" placeholder="Digite seu Primeiro nome:" onChange={handleName} value={name} required />

                <label htmlFor="lastname">Sobre nome</label>
                <input type="text" placeholder="Digite seu sobre nome:" onChange={handleLastname} value={lastname} required />

                <label htmlFor="email">Email</label>
                <input type="email" placeholder="Digite seu email:" onChange={handleEmail} value={email} required />

                <label>
                    <span>Bio: </span>
                    <textarea name="bio" placeholder="Descrição do Usuário" onChange={handleBio} value={bio}>
                    </textarea>
                </label>

                <label htmlFor="idade">Idade</label>
                <input type="date" placeholder="Digite sua idade:" onChange={handleIdade} value={idade} required />

                <label htmlFor="telefone">Telefone</label>
                <input type="tel" placeholder="(00) 00000_0000" onChange={handleTelefone} value={telefone} maxLength={11} required />

                <label>
                    <span>País </span>
                    <select name="pais" onChange={(e) => setPais(e.target.value)} value={pais} required >
                        <option value="Brasil">Brasil</option>
                        <option value="União soviética">União soviética</option>
                        <option value="Alemanha">Alemanha</option>
                        <option value="França">França</option>
                        <option value="Estados Unidos">Estados Unidos</option>
                    </select>
                </label>

                <label>
                    <span>Função no Sistema: </span>
                    <select name="funcão" onChange={(e) => setFuncao(e.target.value)} value={funcao} required >
                        <option value="user">Usuário</option>
                        <option value="editor">Editar</option>
                        <option value="admin">Admin</option>
                    </select>
                </label>


                <label htmlFor="senha">Senha</label>
                <input type="type" placeholder="Digite sua senha:" onChange={handleSenha} value={senha} minLength={6} required />

                <br />
                <br />
                <label htmlFor="Termos">Você concorda com os termos de usuário?</label>
                <input type="checkbox" id="Termos" onChange={handleTermos} checked={termos} required />


                <Button disabled={!termos} onReset={handleReset} />
            </form>
        </div>

    )
}


export default Form