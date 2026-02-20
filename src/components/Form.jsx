import { useState } from "react";
import "./Form.css";
import Buttons from "./Buttons";
import "./Buttons.css";

const Form = () => {
      const [name, setName] = useState("");
      const [last, setLast] = useState("");
      const [email, setEmail] = useState("");
      const [data, setData] = useState("");
      const [tel, setTel] = useState("");
      const [país, setPaís] = useState("select");
      const [bio, setBio] = useState("");
      const [role, setRole] = useState("select1");
      const [password, setPassword] = useState("");
      const [termsAccepted, setTerms] = useState(false);
      const [showPassword, setShowPassword] = useState(false);
      const [successMessage, setSuccessMessage] = useState("");
      const [errorMessage, setErrorMessage] = useState("");

      const handleName = (e) => {
            setName(e.target.value);
      }

      const handleLast = (e) => {
            setLast(e.target.value);
      }

      const handleEmail = (e) => {
            setEmail(e.target.value);
      }

      const handleData = (e) => {
            setData(e.target.value);
      }

      const handleTel = (e) => {
            setTel(e.target.value);
      }

      const handlePaís = (e) => {
            setPaís(e.target.value);
      }

      const handleBio = (e) => {
            setBio(e.target.value);
      }

      const handleRole = (value) => {
            setRole(value);
      }

      const handlePassword = (e) => {
            setPassword(e.target.value);
      }

      const handleTerms = (e) => {
            setTerms(e.target.checked);
      }

      const handleSubmit = (e) => {
            e.preventDefault();
            setErrorMessage("");


            if (!name.trim()) {
                  setErrorMessage("Por favor, preencha o campo Nome.");
                  return;
            }
            if (!last.trim()) {
                  setErrorMessage("Por favor, preencha o campo Sobrenome.");
                  return;
            }
            if (!email.trim()) {
                  setErrorMessage("Por favor, preencha o campo Email.");
                  return;
            }
            if (!data) {
                  setErrorMessage("Por favor, selecione a Data de Nascimento.");
                  return;
            }
            if (!tel.trim()) {
                  setErrorMessage("Por favor, preencha o campo Telefone.");
                  return;
            }
            if (!país || país === "") {
                  setErrorMessage("Por favor, selecione um País.");
                  return;
            }
            if (!bio.trim()) {
                  setErrorMessage("Por favor, preencha o campo Bio.");
                  return;
            }
            if (!password.trim()) {
                  setErrorMessage("Por favor, preencha o campo Senha.");
                  return;
            }
            if (!termsAccepted) {
                  setErrorMessage("Por favor, aceite os termos de uso.");
                  return;
            }


            console.log({ name, last, email, data, tel, país, bio, role, password, termsAccepted });
            setSuccessMessage("Formulário enviado com sucesso!");


            setTimeout(() => {
                  setSuccessMessage("");
            }, 3000);


            handleClear();
      }

      const handleClear = () => {
            setName("");
            setLast("");
            setEmail("");
            setData("");
            setTel("");
            setPaís("select");
            setBio("");
            setRole("select1");
            setPassword("");
            setTerms(false);
      }

      return (
            <div>
                  {successMessage && (
                        <div className="success-message">
                              {successMessage}
                        </div>
                  )}
                  {errorMessage && (
                        <div className="error-message">
                              {errorMessage}
                        </div>
                  )}
                  <form onSubmit={handleSubmit}>
                        <div>
                              <label htmlFor="name">Nome</label>
                              <input type="text" name="name" placeholder="Digite seu nome: " onChange={handleName} value={name} />

                              <label>
                                    <label htmlFor="last">Sobrenome</label>
                                    <input type="text" name="last" placeholder="Digite seu sobrenome: " onChange={handleLast} value={last} />
                              </label>

                              <label>
                                    <label htmlFor="email">Email</label>
                                    <input type="email" name="email" placeholder="Digite o seu Email: " onChange={handleEmail} value={email} />
                              </label>



                              <label>
                                    <label htmlFor="data">Data de Nascimento</label>
                                    <input type="date" name="data" placeholder="Digite sua data de nascimento: " onChange={handleData} value={data} />
                              </label>

                              <label>
                                    <label htmlFor="tel">Telefone</label>
                                    <input type="tel" name="tel" placeholder="(00) 00000-0000" onChange={handleTel} value={tel} />
                              </label>

                              <label>
                                    <span>País </span>
                                    <select name="país" onChange={(e) => setPaís(e.target.value)} value={país}>
                                          <option value="select">Selecione um país</option>
                                          <option value="brasil">Brasil</option>
                                          <option value="uea">EUA</option>
                                          <option value="alemanha">Alemanha</option>
                                          <option value="timor">Timor Leste</option>
                                    </select>
                              </label>

                        </div>

                        <label>
                              <span>
                                    Bio:
                              </span>
                              <textarea name="bio" placeholder="Descrição do Usuário" onChange={handleBio} value={bio}></textarea>
                        </label>

                        <label>
                              <span>Função no sistema: </span>
                              <select name="role" onChange={(e) => setRole(e.target.value)} value={role}>
                                    <option value="select1">Selecionar função</option>
                                    <option value="user">Usuário</option>
                                    <option value="editor">Editar</option>
                                    <option value="admin">Admin</option>
                              </select>
                        </label>

                        <label>
                              <label htmlFor="password">Senha</label>
                              <div className="password-container">
                                    <input type={showPassword ? "text" : "password"} name="password" placeholder="Digite sua senha" onChange={handlePassword} value={password} />
                                    <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                                          {showPassword ? "👁️‍🗨️" : "👁️‍🗨️"}
                                    </button>
                              </div>
                        </label>

                        <label className="terms-label">
                              <input type="checkbox" name="terms" onChange={handleTerms} checked={termsAccepted} />
                              <span>Aceito os termos de uso</span>
                        </label>

                        <Buttons onSubmit={handleSubmit} onClear={handleClear} />

                  </form>
            </div>
      )
}

export default Form