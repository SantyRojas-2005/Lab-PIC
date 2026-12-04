const ChoiceOption = ({ questionId, option }) => {
  const inputId = `question-${questionId}-${option.value}`;

  const handleChange = () => {
    console.log(`Pregunta ${questionId}: ${option.value}`);
  };

  return (
    <p className="choice-option">
      <input
        id={inputId}
        type="radio"
        name={`question-${questionId}`}
        value={option.value}
        onChange={handleChange}
      />
      <label htmlFor={inputId}>{option.label}</label>
    </p>
  );
};

export default ChoiceOption;
