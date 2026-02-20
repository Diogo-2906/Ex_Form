import "./Buttons.css";

const Buttons = ({ onSubmit, onClear }) => {
  return (
    <div className="buttons">
      <button type="button" className="btn-clear" onClick={onClear}>
        Limpar
      </button>
      <button type="submit" className="btn-submit" onClick={onSubmit}>
        Enviar
      </button>
    </div>
  );
};

export default Buttons;
